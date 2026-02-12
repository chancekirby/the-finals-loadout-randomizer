import os
import json

assets_dir = './assets'
loudouts = {}

for class_name in os.listdir(assets_dir):
    
    class_dir = os.path.join(assets_dir, class_name)
    if not os.path.isdir(class_name):
        continue
    loudouts[class_name] = {}

    for category in os.listdir(class_dir):
        category_dir = os.path.join(class_dir, category)
        files = [f for f in os.listdir(category_dir) if f.endswith('.png')]
        loudouts[class_name][category] = files
    
    with open('manifest.json', 'w') as f:
        json.dump(loudouts, f, indent=2)