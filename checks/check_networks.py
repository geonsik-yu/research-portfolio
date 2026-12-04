"""Check the archived graph inputs and local page dependencies before publication."""
import json
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote
root = Path(__file__).resolve().parents[1] / 'docs'
expected = {'data_typeA15.json': (359,2539), 'data_typeD15.json': (228,1622), 'data_overall25.json': (4898,32496), 'data_typeE15.json': (170,450)}
for name, counts in expected.items():
    data = json.loads((root/'networks/data'/name).read_text())
    nodes = set(data['nodes'])
    assert (len(data['nodes']),len(data['links'])) == counts, name
    assert len(nodes) == len(data['nodes']), name
    assert all(a in nodes and b in nodes and 0 < value <= 1 for a,b,value in data['links']), name
    # The archived required-course list includes BIZ3189, absent from this graph.
    assert set(data.get('required',[])) - nodes == ({'BIZ3189'} if name == 'data_typeE15.json' else set()), name
    assert all(a in nodes and b in nodes for a,b in data.get('pr_edge',[])), name
class Links(HTMLParser):
    def __init__(self): super().__init__(); self.paths=[]
    def handle_starttag(self,tag,attrs):
        for key,value in attrs:
            if key in ('href','src'): self.paths.append(value)
for page in [root/'index.html',root/'networks/index.html']:
    parser=Links();parser.feed(page.read_text())
    for link in parser.paths:
        url=urlsplit(link)
        if url.scheme or not url.path: continue
        target=page.parent/unquote(url.path)
        assert target.exists(), (page,link)
print('PASS: four datasets, course references, edge weights, and local page dependencies.')
