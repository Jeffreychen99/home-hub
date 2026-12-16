import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
export const guideNames=['DESIGN.md','STYLE.md','COMPONENTS.md','IMPLEMENTATION.md','UI-WORKFLOW.md','FEATURE-SCREENS.md','PERSISTENT-APP.md','PERFORMANCE.md','LETTERING-AUDIT.md','MELEE-SOURCE-AUDIT.md'];
export async function readGuides(directory){
 const guides=await Promise.all(guideNames.map(async name=>({name,markdown:await readFile(new URL(name,directory),'utf8')})));
 const revision=createHash('sha256').update(JSON.stringify(guides)).digest('hex');
 return {revision,guides};
}
