"""Répétition gratuite : un dessin sur Hugging Face (mêmes modèles que le site, en version gratuite).

Entrée (stdin, JSON) : {"modele": "flux2" | "kontext", "prompt": str, "images": [chemins], "seed": int}
Sortie (stdout) : le chemin de l'image produite. Clé : variable HF_TOKEN.
"""
import json, os, sys, time
from gradio_client import Client, handle_file

d = json.loads(sys.stdin.read())
# La démonstration gratuite de FLUX.2 plante (RuntimeError) au-delà de cinq ou six paragraphes : même consigne, d'un seul bloc.
# La démonstration gratuite ne lit que le début d'une longue consigne : la SCÈNE (à la fin sur le site) passe en tête,
# sinon toutes les pages redessinent la même image.
blocs = [x.strip() for x in d["prompt"].split("\n\n") if x.strip()]
blocs.sort(key=lambda x: 0 if x.startswith("SCENE:") else 1)
d["prompt"] = " ".join(blocs)
def dessiner():
  if d["modele"] == "kontext":
    c = Client("black-forest-labs/FLUX.1-Kontext-Dev", token=os.environ["HF_TOKEN"], verbose=False)
    return c.predict(input_image=handle_file(d["images"][0]), prompt=d["prompt"], seed=d["seed"], randomize_seed=False,
                     guidance_scale=2.5, steps=28, api_name="/infer")
  c = Client("black-forest-labs/FLUX.2-dev", token=os.environ["HF_TOKEN"], verbose=False)
  return c.predict(prompt=d["prompt"], input_images=[{"image": handle_file(p), "caption": None} for p in d["images"][:4]],
                   seed=d["seed"], randomize_seed=False, width=1024, height=1024, num_inference_steps=28, guidance_scale=4,
                   prompt_upsampling=False, api_name="/infer")

# Le service gratuit refuse parfois une demande (machine occupée, quota du jour) : une nouvelle tentative.
for essai in range(2):
  try:
    r = dessiner()
    break
  except Exception as e:
    print("essai", essai + 1, "refusé :", repr(e)[:200], "| images :", len(d["images"]), "| consigne :", len(d["prompt"]), file=sys.stderr)
    open(os.path.join(os.path.dirname(d["images"][0]) if d["images"] else "/tmp", "refus-%d.txt" % len(d["prompt"])), "w").write(d["prompt"])
    if essai == 1:
      raise
    time.sleep(20)
print(r[0]["path"] if isinstance(r[0], dict) else r[0])
