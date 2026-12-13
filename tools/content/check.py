# Validates content files. Usage: python3 check.py zh_2a.json   or   python3 check.py us_g1.json
import json,sys,re,glob,os
H=os.path.dirname(os.path.abspath(__file__))
f=sys.argv[1];p=f if os.path.isabs(f) else os.path.join(H,f)
D=json.load(open(p));errs=[]
assert isinstance(D,list) and D,'top level must be a non-empty list'
if os.path.basename(p).startswith('zh_'):
    have=set()
    for b in glob.glob('/home/user/kenneth-app/strokes/b*.js'):
        have.update(re.findall(r'"(.)":\{"strokes"',open(b).read()))
    for i,L in enumerate(D):
        for k in ('name','chars','phrases','story'):
            if k not in L:errs.append(f'lesson {i}: missing {k}')
        if errs:continue
        ch=L['chars']
        if not (5<=len(ch)<=16):errs.append(f"{L['name']}: {len(ch)} chars (want 5-16)")
        if len(set(ch))!=len(ch):errs.append(f"{L['name']}: duplicate chars")
        for c in ch:
            if c not in have:errs.append(f"{L['name']}: no stroke data for {c}")
            if not any(c in w and 2<=len(w)<=4 for w in L['phrases']):errs.append(f"{L['name']}: no 2-4 char phrase contains {c}")
        st=L['story']
        if not(isinstance(st,dict) and st.get('t') and st.get('b')):errs.append(f"{L['name']}: story needs t and b")
        elif not(40<=len(st['b'])<=200):errs.append(f"{L['name']}: story length {len(st['b'])} (want 40-200)")
        if 'text' in L and not isinstance(L['text'],str):errs.append(f"{L['name']}: text must be a string")
else:
    seen=set()
    for i,L in enumerate(D):
        for k in ('title','words','story'):
            if k not in L:errs.append(f'lesson {i}: missing {k}')
        if errs:continue
        if len(L['words'])!=10:errs.append(f"{L['title']}: {len(L['words'])} words (want 10)")
        for w in L['words']:
            for k in ('w','pos','zh','s'):
                if not w.get(k):errs.append(f"{L['title']}: word {w} missing {k}")
            if not w.get('s'):continue
            if w['pos'] not in ('n.','v.','adj.','adv.','prep.','pron.','conj.','num.','interj.','phr.'):errs.append(f"{w['w']}: bad pos {w['pos']}")
            m=re.findall(r'\[([^\]]+)\]',w['s'])
            if len(m)!=1:errs.append(f"{w['w']}: sentence must mark exactly one [form]")
            elif not m[0].lower().startswith(w['w'].lower()[:max(3,len(w['w'])-3)]):errs.append(f"{w['w']}: marked form [{m[0]}] doesn't match the word")
            if w['w'].lower() in seen:errs.append(f"{w['w']}: duplicate word across lessons")
            seen.add(w['w'].lower())
        st=L['story']
        if not(st.get('en') and st.get('zh')):errs.append(f"{L['title']}: story needs en and zh")
        else:
            marked={x.lower() for x in re.findall(r'\[([^\]]+)\]',st['en'])}
            for w in L['words']:
                if not any(x.startswith(w['w'].lower()[:max(3,len(w['w'])-3)]) for x in marked):errs.append(f"{L['title']}: story doesn't mark [{w['w']}]")
print(f'{len(D)} lessons');print('\n'.join(errs) if errs else 'OK')
