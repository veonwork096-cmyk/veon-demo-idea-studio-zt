# Make the Russian/Ukrainian (standard) Cyrillic forms the default in Sofia Sans subsets:
# Sofia Sans ships Bulgarian forms by default and switches to standard forms only via locl RUS.
import sys
from fontTools.ttLib import TTFont
src, dst = sys.argv[1], sys.argv[2]
f = TTFont(src)
gsub = f["GSUB"].table
feat_idx = set()
for sr in gsub.ScriptList.ScriptRecord:
    if sr.ScriptTag != "cyrl":
        continue
    for ls in sr.Script.LangSysRecord:
        if ls.LangSysTag.strip() == "RUS":
            feat_idx.update(ls.LangSys.FeatureIndex)
subst = {}
for i in feat_idx:
    fr = gsub.FeatureList.FeatureRecord[i]
    if fr.FeatureTag != "locl":
        continue
    for li in fr.Feature.LookupListIndex:
        lk = gsub.LookupList.Lookup[li]
        for st in lk.SubTable:
            if lk.LookupType == 7:
                st = st.ExtSubTable
            if hasattr(st, "mapping"):
                subst.update(st.mapping)
n = 0
for t in f["cmap"].tables:
    for cp, g in list(t.cmap.items()):
        if g in subst:
            t.cmap[cp] = subst[g]; n += 1
f.flavor = "woff2"
f.save(dst)
print(src.split("/")[-1], "remapped", n, "substitutions", len(subst))
