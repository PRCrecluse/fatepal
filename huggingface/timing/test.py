#!/usr/bin/env python3
# SPDX-License-Identifier: MIT
"""Check all four offline loader configurations, examples, negative controls and optional local stdio."""
import argparse
import copy
import io
import json
import os
import re
import subprocess
from collections import Counter
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile

import build

v = build.v
require = v.require


def loaders(folder, files, cache):
    os.environ.update(HF_HOME=str(cache), HF_DATASETS_OFFLINE='1', HF_HUB_OFFLINE='1',
                      HF_HUB_DISABLE_TELEMETRY='1', HF_HUB_DISABLE_IMPLICIT_TOKEN='1',
                      HF_DATASETS_DISABLE_PROGRESS_BARS='1')
    from datasets import load_dataset
    from huggingface_hub import DatasetCard
    meta = DatasetCard.load(folder/'README.md').data.to_dict()
    require(meta['license']=='cc-by-4.0' and set(meta['language']) == {'en','zh'}, 'card metadata')
    require([r['config_name'] for r in meta['configs']]==list(v.TABLES), 'configuration order')
    require([c.get('default',False) for c in meta['configs']]==[True,False,False,False], 'default configuration')
    for config in meta['configs']:
        name = config['config_name']
        require(config['data_files']==[{'split':'test','path':name+'.parquet'}], name + ' split')
        table = load_dataset(str(folder), name, split='test', cache_dir=str(cache/'datasets'))
        require(len(table)==v.COUNTS[name], name + ' rows')
        mirror = io.BytesIO(files[name+'.jsonl'])
        for start in range(0,len(table),256):
            batch = table[start:start+256]
            for row in zip(*batch.values()):
                require(dict(zip(batch,row)) == json.loads(mirror.readline()), name + ' datasets')
        require(not mirror.read(1), name + ' loader EOF')
    card = files['README.md'].decode()
    guide = files['FIELDS.md'].decode()
    require('table = load_dataset(str(Path.cwd()), "birth_seconds", split="test")' in card, 'absolute local path in example')
    for schema in build.schemas().values():
        require(all('`'+k+'`' in guide for k in schema.names),'documented fields')
    for text in (card,guide):
        require('@@' not in text, 'no unresolved markers')
        for target in re.findall(r'\]\(([^)]+)\)', text):
            require(target in files or target.startswith(('#','https://github.com/PRCrecluse/fatepal/tree/',
                                                           'https://creativecommons.org/licenses/by/4.0/')), 'links')
    parts = [card.split('## '+h+'\n',1)[1] for h in ('简体中文','繁體中文')]
    parts = [card.split('## 简体中文\n',1)[0]] + [s.split('\n## ',1)[0] for s in parts]
    for literal in ['FPX-103-A','FPX-002-A','FPX-049','FPX-053','FPX-001-A','20,160','6,720','40,320',
                    '10,042','5,062','4,980','30,278','0.126027°','20:08:10','19:08:11','16:22','04:00 UTC']:
        require(all(literal in s for s in parts), 'three summaries '+literal)
    meta = json.loads(files['provenance.json'])
    preview = build.card(None,meta['timing_commit'])
    bound = build.card('Example-Organisation',meta['timing_commit'])
    prompt = b'The local example works without a Hub account.'
    deployed = b'The repository ID for Hub access is `Example-Organisation/fatepal-timing`.'
    require(preview.count(prompt)==1 and preview.replace(prompt,deployed)==bound,'namespace substitution')


def selected(files):
    wanted = {'FPX-001-A','FPX-002-A','FPX-025-B','FPX-049-A','FPX-049-B','FPX-053-A','FPX-053-B','FPX-103-A'}
    groups = {k:{} for k in wanted}
    for name in v.TABLES:
        for rows in v.groups(files,name,False):
            key = rows[0]['endpoint_id']
            if key in groups:
                groups[key][name]=rows[0] if name=='endpoints' else rows
    return groups


def card_examples(g):
    require([(r['second'],r['interval_seconds'],r['onset']) for r in g['FPX-002-A']['birth_seconds'][10:12]]
            == [(10,401670,'2001-09-15 20:08:10'),(11,401669,'2001-09-15 19:08:11')], 'backward step')
    e = g['FPX-103-A']['endpoints']
    require((e['first_onset'],e['year_cycle_index'],e['cycle_index'],e['active_cycle'],e['cycle_table'][1]['pair'])
            == ('2015-09-05 16:22:00',2,1,'甲申','乙酉'), 'anniversary')
    r = g['FPX-002-A']['ziwei_layers'][18]
    require((r['layer'],r['star'],r['natal_mark'],r['mark'])==('monthly','武曲','權','科'), 'monthly carrier')
    r = g['FPX-001-A']['transit_aspects'][2]
    require((r['transit'],r['natal'],r['aspect'],r['motion'],r['phase'],round(r['deviation_deg'],6)) ==
            ('Saturn','Pluto','sextile','retrograde','applying',0.126027), 'retrograde example')
    for key in v.MISSING:
        require(all(r['reason']=='PILLAR_TERM_BOUNDARY_MISMATCH' for r in g[key]['birth_seconds']),key)


def negative(files,g,ref):
    tests=[]
    def rejects(label,fun,*args):
        try:
            fun(*args)
        except ValueError:
            tests.append(label)
            return
        raise AssertionError('Accepted '+label)
    rejects('checksum', v.verify, {**files,'README.md':files['README.md']+b'\n'})
    rejects('source drift', v.source_check, None, {})
    rejects('namespace', build.card, 'invalid/name', None)
    altered = {**files, 'endpoints.jsonl':files['endpoints.jsonl'].replace(b'"FPX-001-A"',b'"FPX-001-B"',1)}
    altered['SHA256SUMS']=v.manifest(altered)
    rejects('forged endpoint',v.verify,altered)

    def corrupt(label,endpoint,table,index,values):
        x = copy.deepcopy(g[endpoint])
        (x[table] if table=='endpoints' else x[table][index]).update(values)
        if table in ('endpoints','birth_seconds'):
            rejects(label,v.birth_check,x['endpoints'],x['birth_seconds'],Counter())
        else:
            check = v.ziwei_check if table=='ziwei_layers' else v.transit_check
            rejects(label,check,x['endpoints'],x[table],ref,Counter())
    corrupt('solar clock shifted','FPX-025-B','birth_seconds',1,dict(pillar_clock='2024-02-29T00:31:27'))
    corrupt('wrong fold occurrence','FPX-049-B','endpoints',0,dict(fold_occurrence=1))
    corrupt('fallback promoted','FPX-049-A','birth_seconds',0,dict(onset='2023-01-01 00:00:00'))
    corrupt('seconds rounded','FPX-002-A','birth_seconds',11,dict(remainder_seconds=0))
    corrupt('year substituted','FPX-103-A','endpoints',0,dict(cycle_index=2,active_cycle='乙酉'))
    corrupt('birth overwritten','FPX-002-A','ziwei_layers',18,dict(natal_mark='科'))
    corrupt('wrong stem table','FPX-002-A','ziwei_layers',18,dict(rule_ref='/heavenlyStems/jiaHeavenly/mutagen/0'))
    corrupt('no leap shift','FPX-002-A','ziwei_layers',18,dict(seat_index=8,seat_ref='/palaces/8'))
    corrupt('rounded angle','FPX-001-A','transit_aspects',2,dict(natal_deg=301.2068))
    corrupt('inverted motion','FPX-001-A','transit_aspects',2,dict(phase='separating'))
    corrupt('out-of-orb phase','FPX-001-A','transit_aspects',119,dict(phase='applying'))
    return len(tests)


def mcp(root,g):
    """Use a separate native interface to check eight requests. Only the public synthetic fixtures enter it."""
    def birth(key,second=None):
        e=g[key]['endpoints']
        t=e['birth_time'] if second is None else e['birth_time']+f':{second:02d}'
        return dict(date=e['birth_date'],time=t,offset=e['offset_min']/60,
                    **{k:e[k] for k in ('gender','longitude','latitude','solar','midnight')},
                    **({'timeZone':e['zone']} if e['zone'] else {}))
    q=dict(date='2025-08-09',time='12:00:00')
    calls=[
        ('local_bazi_seconds',dict(birth=birth('FPX-002-A',10))),
        ('local_bazi_seconds',dict(birth=birth('FPX-002-A',11))),
        ('local_bazi_seconds',dict(birth=birth('FPX-025-B'))),
        ('local_bazi_seconds',dict(birth=birth('FPX-049-A',0))),
        ('local_bazi_seconds',dict(birth=birth('FPX-049-B',0))),
        ('local_luck_cycle',dict(input=birth('FPX-103-A'),query={**q,'termOffset':8},includeTable=True)),
        ('local_ziwei_timing',dict(input=birth('FPX-002-A'),date=q['date'])),
        ('local_transit_aspects',dict(input=birth('FPX-001-A'),target={**q,'offset':8,'orb':6},start=2,size=1)),
    ]
    packets = [dict(id=1,method='initialize',params=dict(protocolVersion='2025-11-25',capabilities={},
                   clientInfo=dict(name='fatepal-timing-test',version='1.0.0'))),
               dict(method='notifications/initialized',params={})]
    for i,(name,arguments) in enumerate(calls,2):
        packets.append(dict(id=i,method='tools/call',params=dict(name=name,arguments={**arguments,'includeClocks':True})))
    cmd,_=build.node_cmd(root)
    wire=b''.join(build.encode(dict(jsonrpc='2.0',**x))+b'\n' for x in packets)
    raw=subprocess.check_output([*cmd,'src/local-mcp.mjs','--allow-local-inputs','--allow-timing'],
                                input=wire,cwd=root,env=build.ENV,timeout=60)
    replies=[json.loads(line) for line in raw.splitlines()]
    require([x['id'] for x in replies]==list(range(1,10)), 'stdio replies')
    data=[x['result']['structuredContent']['study'] for x in replies[1:]]
    for i,sec in enumerate([10,11]):
        d=data[i]['precision']['engineDaYun']
        r=g['FPX-002-A']['birth_seconds'][sec]
        require((d['startDate'],d['timing']['intervalSeconds'])==(r['onset'],r['interval_seconds']), 'MCP second')
    require(data[2]['precision']['counts']['distinctOnsets']==g['FPX-025-B']['endpoints']['distinct_onsets'], 'MCP minute')
    for k,d in zip(('FPX-049-A','FPX-049-B'),data[3:5]):
        q=d['precision']
        require(q['engineDaYun'] is None and q['sample']['reason']==g[k]['endpoints']['cycle_reason'] and
                q['sample']['utc']==g[k]['endpoints']['birth_utc'], 'MCP unavailable')
    c=data[5]['bazi']
    require((c['yearCycleIndex'],c['segments'][0]['cycleIndex'],c['segments'][0]['ganZhi'])==(2,1,'甲申'),'MCP cycle')
    t=data[6]['ziwei']['layers']['monthly']['changes'][2]
    r=g['FPX-002-A']['ziwei_layers'][18]
    require([t['starRef'],t['ruleRef']]==[r['star_ref'],r['rule_ref']], 'MCP layer')
    t=data[7]['western']['rows'][0]
    r=g['FPX-001-A']['transit_aspects'][2]
    require([t['refs'],t['deviationDeg'],t['phase']]==[r['refs'],r['deviation_deg'],r['phase']], 'MCP transit')
    return len(calls)


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--root',type=Path,default=build.HERE.parents[1])
    p.add_argument('--output',type=Path,default=Path('dist/timing-hub'))
    p.add_argument('--mcp',action='store_true',help='Also replay eight calls on the trusted local source entry')
    a=p.parse_args()
    root=a.root.resolve()
    folder=a.output.resolve()/build.NAME
    files={n:v.local(folder,n) for n in v.FILES|{'SHA256SUMS'}}
    stats=v.verify(files,root,parquet=True)
    with ZipFile(a.output/build.ARCHIVE) as archive:
        require(archive.namelist()==sorted(build.NAME+'/'+n for n in files),'ZIP paths')
        require(all(archive.read(build.NAME+'/'+n)==b for n,b in files.items()),'ZIP bytes')
    with TemporaryDirectory() as temp:
        loaders(folder,files,Path(temp))
    g=selected(files)
    card_examples(g)
    rejects=negative(files,g,json.loads(files['provenance.json'])['reference'])
    calls=mcp(root,g) if a.mcp else 0
    print(json.dumps(dict(rows=v.COUNTS, checks=stats, negative=rejects, mcp=calls, zip=True, loaders=True),indent=2))


if __name__ == '__main__':
    main()

