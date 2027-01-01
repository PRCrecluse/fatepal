#!/usr/bin/env node
// SPDX-License-Identifier: MIT
import { printSolar } from './solar-commands.mjs'
printSolar(process.argv.slice(2))
