import sys,collections
from inspect_dat import Dat
d=Dat('work/melee-reference/MnMaAll.usd')
def anim(at,depth=0):
 while at:
  yield at,depth
  if d.u(at):yield from anim(d.u(at),depth+1)
  at=d.u(at+4)
for symbol in ['MenMainBack_Top_animjoint','MenMainPanel_Top_animjoint','MenMainCursor_Top_animjoint']:
 stats=collections.Counter();ends=collections.Counter()
 for p,depth in anim(d.symbols[symbol]):
  a=d.u(p+8)
  if a:
   ends[d.f(a+4)[0]]+=1;f=d.u(a+8)
   while f:stats[d.d[f+12]]+=1;f=d.u(f)
 print(symbol,'joints',len(list(anim(d.symbols[symbol]))),'endFrames',ends,'trackTypes',stats)
