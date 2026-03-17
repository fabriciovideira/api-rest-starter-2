#!/usr/bin/env node

require('dotenv').config()

const { Command } = require('commander')
const { execSync } = require('child_process')

const exec = (cmd) => execSync(cmd, { stdio: 'inherit' })

const version = process.env.npm_package_version || process.env.VERSION
const image = process.env.API_IMAGE

if (!version) {
  throw new Error('[docker] VERSION ou npm_package_version não definido')
}

if (!image) {
  throw new Error('[docker] API_IMAGE não definido no .env')
}

const latestTag = `${image}:latest`
const versionTag = `${image}:${version}`

const program = new Command()

program.name('docker')
program.showHelpAfterError()
program.version(version, '-v, --version')

program.command('build').action(() => {
  exec(`docker build -t ${latestTag} .`)
  exec(`docker tag ${latestTag} ${versionTag}`)
})

program.command('push').action(() => {
  exec(`docker push ${latestTag}`)
  exec(`docker push ${versionTag}`)
})

program.parse(process.argv)
