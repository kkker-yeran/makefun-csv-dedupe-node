#!/usr/bin/env node
// CSV dedupe: /input/*.in -> /output/*.out (or CLI in/out paths).
// Header once unchanged; exact duplicate rows removed, first occurrence
// kept in order; whole-line compare; one trailing empty line ignored;
// every output line newline-terminated. Stdlib only, one Set lookup/row.
import {readFileSync,writeFileSync,readdirSync,mkdirSync,realpathSync} from 'node:fs';
import {join,basename} from 'node:path';
import {pathToFileURL} from 'node:url';
export function dedupeCsv(text){
  if(text==='')return '';
  const lines=text.split('\n');
  if(lines[lines.length-1]==='')lines.pop();
  if(!lines.length)return '';
  const seen=new Set(),out=[lines[0]];
  for(let i=1;i<lines.length;i++){
    const line=lines[i];
    const n=seen.size;if(seen.add(line).size>n)out.push(line); // one lookup
  }
  return out.join('\n')+'\n';
}
const processFile=(i,o)=>writeFileSync(o,dedupeCsv(readFileSync(i,'utf8')));
function main(argv){
  if(argv.length>=2)return processFile(argv[0],argv[1]);
  const inDir=process.env.INPUT_DIR??'/input',outDir=process.env.OUTPUT_DIR??'/output';
  mkdirSync(outDir,{recursive:true});
  for(const name of readdirSync(inDir))
    if(name.endsWith('.in'))
      processFile(join(inDir,name),join(outDir,basename(name,'.in')+'.out'));
}
let direct=false;
try{direct=!!process.argv[1]&&import.meta.url===pathToFileURL(realpathSync(process.argv[1])).href;}catch{}
if(direct)main(process.argv.slice(2));
