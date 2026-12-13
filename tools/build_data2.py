# Builds kira-app/data2.js: 语文 1–3 年级, 美国英语 G1–3, 人教版数学 1–3, Singapore Math 1–3.
import json,os
H=os.path.dirname(os.path.abspath(__file__));C=os.path.join(H,'..','content')
K='/home/user/kenneth-app/data/lessons.js';s=open(K).read();KD=json.loads(s[s.index('=')+1:].strip().rstrip(';'))
def kz(bid):
    b=next(x for x in KD['zh'] if x['id']==bid)
    return [{'id':'k'+L['id'],'name':L['name'],'chars':L['chars'],'phrases':L.get('phrases',[]),**({'text':L['text']} if L.get('text') else {}),'story':(L.get('stories') or [{}])[0]} for L in b['lessons']]
def cz(f,pre):
    return [dict(L,id=f'{pre}{i+1}') for i,L in enumerate(json.load(open(os.path.join(C,f))))]
ZH=[('zh1a','一年级上册',kz('bb1a')),('zh1b','一年级下册',kz('bb1b')),('zh2a','二年级上册',cz('zh_2a.json','z2a')),('zh2b','二年级下册',cz('zh_2b.json','z2b')),('zh3a','三年级上册',cz('zh_3a.json','z3a')),('zh3b','三年级下册',cz('zh_3b.json','z3b'))]
US=[(f'us{g}',f'Grade {g}',[dict(L,id=f'us{g}-{i+1}') for i,L in enumerate(json.load(open(os.path.join(C,f'us_g{g}.json'))))]) for g in (1,2,3)]
def M(pre,lang,books):
    out=[]
    for bid,name,ls in books:
        out.append({'id':pre+bid,'name':name,'lessons':[dict({'id':f'{pre}{bid}{i+1}','name':n,'kind':k,**({'lang':'en'} if lang=='en' else {})},**p) for i,(n,k,p) in enumerate(ls)]})
    return out
MA=M('ma','zh',[
 ('1a','一年级上册',[('比大小','compare',{'max':10}),('数一数','count',{'lo':1,'hi':10}),('认识图形（立体）','shape',{'set':'solid'}),('5 以内加法','add',{'max':5}),('5 以内减法','sub',{'max':5}),('10 以内加法','add',{'max':10}),('10 以内减法','sub',{'max':10}),('11–20 各数的认识','teen',{}),('认识钟表','clock',{}),('20 以内进位加法','add20',{})]),
 ('1b','一年级下册',[('认识图形（平面）','shape',{}),('20 以内退位减法','sub20',{}),('100 以内数的认识','hundred',{}),('认识人民币','money',{}),('100 以内加法','add100',{}),('100 以内减法','sub100',{}),('找规律','pattern',{})]),
 ('2a','二年级上册',[('长度单位','len',{}),('两位数加法（进位）','add2',{}),('两位数减法（退位）','sub2',{}),('角的初步认识','angle',{}),('表内乘法（2–6）','mul',{'lo':2,'hi':6}),('表内乘法（7–9）','mul',{'lo':7,'hi':9}),('认识时间','time5',{}),('搭配','combo',{})]),
 ('2b','二年级下册',[('数据收集整理','stat',{}),('表内除法（2–6）','div',{'lo':2,'hi':6}),('表内除法（7–9）','div',{'lo':7,'hi':9}),('混合运算','mix',{}),('有余数的除法','rem',{}),('万以内数的认识','big',{}),('克和千克','mass',{})]),
 ('3a','三年级上册',[('时、分、秒','hms',{}),('万以内加法','add3',{}),('万以内减法','sub3',{}),('倍的认识','times',{}),('多位数乘一位数','mul1',{'big':1}),('长方形和正方形的周长','perim',{}),('分数的初步认识','frac',{})]),
 ('3b','三年级下册',[('位置与方向','dir',{}),('除数是一位数的除法','div1',{'big':1}),('两位数乘两位数','mul2',{}),('面积','area',{}),('年、月、日','ymd',{}),('小数的初步认识','dec',{})])])
SG=M('sg','en',[
 ('1a','1A',[('Numbers to 10','count',{'lo':1,'hi':10}),('Number Bonds','bond',{'max':10}),('Addition within 10','add',{'max':10}),('Subtraction within 10','sub',{'max':10}),('Shapes','shape',{}),('Ordinal Numbers','ord',{}),('Numbers to 20','teen',{})]),
 ('1b','1B',[('Number Bonds to 20','bond',{'max':20}),('Addition within 20','add20',{}),('Subtraction within 20','sub20',{}),('Mental Calculation','mental',{}),('Numbers to 100','hundred',{}),('Money','money_en',{}),('Telling Time','time_en',{'half':1}),('Picture Graphs','graph_en',{}),('Word Problems','bar',{'ops':['pw','left'],'max':20})]),
 ('2a','2A',[('Addition with Regrouping','add2',{}),('Subtraction with Regrouping','sub2',{}),('Multiplication (2, 3, 4, 5, 10)','mul',{'lo':2,'hi':5}),('Division (2, 3, 4, 5)','div',{'lo':2,'hi':5}),('Bar Models','bar',{'ops':['pw','more','less','left'],'max':100}),('Length and Mass','measure_en',{})]),
 ('2b','2B',[('Money','money_en',{}),('Fractions','frac',{}),('Time','time_en',{}),('Picture Graphs','graph_en',{}),('Patterns','pattern',{}),('Word Problems (× and ÷)','bar',{'ops':['mult','div'],'hi':5})]),
 ('3a','3A',[('Numbers to 10 000','big',{}),('Addition (3-digit)','add3',{}),('Subtraction (3-digit)','sub3',{}),('Multiplication (6, 7, 8, 9)','mul',{'lo':6,'hi':9}),('Division (6, 7, 8, 9)','div',{'lo':6,'hi':9}),('Bar Models','bar',{'ops':['more','less','times','mult','div'],'hi':9}),('Mental Calculation','mental',{})]),
 ('3b','3B',[('Multiplying by 1 Digit','mul1',{'big':1}),('Dividing by 1 Digit','div1',{}),('Measurement','measure_en',{}),('Time','time_en',{}),('Equivalent Fractions','equiv',{}),('Angles','angle',{}),('Area','area',{}),('Perimeter','perim',{})])])
D={'zh':[{'id':i,'name':n,'lessons':l} for i,n,l in ZH],'us':[{'id':i,'name':n,'lessons':l} for i,n,l in US],'ma':MA,'sg':SG}
open(os.path.join(H,'..','data2.js'),'w').write('window.MORE='+json.dumps(D,ensure_ascii=False)+';\n')
print({k:[(b['name'],len(b['lessons'])) for b in v] for k,v in D.items()})
