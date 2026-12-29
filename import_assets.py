import json,urllib.request as http
sources={'smitnk/Character-creator':'37848f48bba668cc269976fa1da7d7bfae2ddb7e','trebeljahr/quaternius-showcase':'e47a86cdc6a7c57ea8c8e515602953da2e24c50e'}
def tree(repo):
 return [item['path'] for item in json.load(http.urlopen(f'https://api.github.com/repos/{repo}/git/trees/{sources[repo]}?recursive=1'))['tree']]
for r in sources:
 for p in tree(r):
  if r.startswith('smit') and (p.lower().endswith(('.glb','.md','.txt')) or 'license' in p.lower()) or p.startswith('public/glb/') and p.endswith('.glb') and any(k in p for k in ('men_pack','animals_pack','fish_pack','dinosaurs_pack','knight_pack')): print(p)
import sys
sys.exit('Inventory only')
