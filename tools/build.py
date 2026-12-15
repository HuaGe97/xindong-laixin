"""Build the offline game and the Markdown workbook from the same 27 lessons."""
import base64, json, os, sys
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
root = Path(__file__).resolve().parents[1]
os.chdir(root)
def read(name):
    return Path(name).read_text(encoding='utf-8').strip()
def dump(data):
    return json.dumps(data, ensure_ascii=False, separators=(',',':')).replace('</','<\\/')
def pad(x):
    return f'{x:02d}'
course_file = '心动来信·脱单交友课.md'
sections = [
('心态篇','给自己留一点空间','这一篇从等待一条消息开始。练习把自己知道的事、猜测的事和能做的事分开，给喜欢和失望都留一点地方。',1,5),
('思维方法篇','两个人的节奏','同一句话，放在不同阶段会有不同含义。这一篇练习在猜不准的时候开口确认，表达自己的期待，也听清对方的答案。',6,19),
('技巧篇','把喜欢说得自然','把前两篇的判断用进一次偶遇、一场普通聊天和一次邀约。试着改写每个示例，让它听起来像你自己。',20,27)]
topics = read('content/topics.txt').splitlines()
assert len(topics)==27
lessons = []
for name in sorted(Path('content').glob('[0-9][0-9]-*.json')):
    lessons.extend(json.loads(read(name)))
assert [x['id'] for x in lessons] == list(range(1,28))
for i,x in enumerate(lessons):
    for key,n in [('body',2),('steps',3),('example',4),('options',3),('quiz',4)]:
        assert len(x[key])==n,(i,key)
    assert all(len(a)==3 for a in x['options'])
    assert x['place'] in ['海边','书店','咖啡馆','车站','夜市']
    assert x['speaker'] in ['你','林夏']
    assert all(x.get(k) for k in 'title key exercise scene intro line'.split())
    x['topic']=topics[i]
    x['part']=0 if i<5 else 1 if i<19 else 2
for kind in ['replies','facts','puzzles']:
    tasks=json.loads(read('content/'+kind+'.json'))
    assert len(tasks)==9
    for id_,data in tasks.items():
        x=lessons[int(id_)-1]
        assert 'kind' not in x
        x.update(kind=kind,task=data)
assert all(x['kind'] for x in lessons)
def lesson(x):
    n=pad(x['id'])
    a,b,c,d=x['example']
    one,two,three=x['steps']
    q,yes,no,why=x['quiz']
    right='B' if x['id']%5 in (0,1,4) else 'A'
    if right=='B': yes,no=no,yes
    return f"""<a id="l{n}"></a>

### 第 {n} 课　{x['title']}

> **记住这一点**　{x['key']}

{x['body'][0]}

{x['body'][1]}

#### 可以怎么做

1. {one}
2. {two}
3. {three}

#### 生活里的例子

{a}

- **容易卡住的做法**　{b}
- **换个方式试试**　{c}

{d}

#### 自己练一遍

{x['exercise']}

#### 换个场景

{q}

- A　{yes}
- B　{no}

<details>
<summary>展开参考答案与理由</summary>

**{right}**　{why}

</details>

[返回课程目录](#index)

---"""
def make_markdown():
    parts = [read('content/start.md'),'<a id="index"></a>\n\n## 课程目录\n\n按原大纲排列。每一行都对应游戏里的一封信，点击课名可直接跳转。']
    for j,(t,m,desc,s,e) in enumerate(sections):
        parts.append(f'### {t}　{m}\n\n| 编号 | 大纲主题 | 课名 | 游戏片段 |\n| --- | --- | --- | --- |\n'+'\n'.join(
           f'| {pad(x["id"])} | {x["topic"]} | [{x["title"]}](#l{pad(x["id"])}) | {x["scene"]} |' for x in lessons[s-1:e]))
    parts.append('第 11 课把大纲中的“核心区区别”理解为好感、暧昧与确定关系之间的区别。第 19 课重在挑选素材，第 27 课练习在具体场合表达。\n\n[查看一周练习与复盘表](#week)')
    for j,(t,m,desc,s,e) in enumerate(sections):
        parts.append(f'## {t}　{m}\n\n{desc}')
        parts.extend(lesson(x) for x in lessons[s-1:e])
    parts.append(read('content/end.md'))
    md='\n\n'.join(parts)+'\n'
    Path(course_file).write_text(md,encoding='utf-8')
    print(course_file, len(md),'characters')
    return md
md=make_markdown()
if '--course' in sys.argv: sys.exit()
def asset(name):
    return 'data:image/jpeg;base64,'+base64.b64encode(Path('assets',name+'.jpg').read_bytes()).decode('ascii')
images={name:asset(name) for name in ['cover','shore','book','cafe','station','night','finale']}
html=read('src/template.html')
for key,val in dict(css=read('src/main.css'),title=read('src/lettering.svg'),data=dump(lessons),sections=dump(sections),images=dump(images),course=dump(md),js=read('src/game.js').replace('// STAMPS',read('src/stamps.js'))).items():
    assert ('@@'+key+'@@') in html
    html=html.replace('@@'+key+'@@',val)
assert '@@' not in html
Path('index.html').write_text(html,encoding='utf-8')
print('index.html',len(html))
if '--release' in sys.argv:
    with ZipFile('心动来信·课程与游戏.zip','w',compression=ZIP_DEFLATED) as z:
        z.write('index.html','心动来信·双击开始.html')
        z.write(course_file)
        z.write('README.md','阅读说明.md')
