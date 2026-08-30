#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
生成小程序图片资源：
1. images/tab/*.png       底部 tabBar 图标（81x81，透明底）
2. images/food/food-*.png 菜品扁平插画（320x320）
依赖：Pillow（pip install pillow）
"""
import os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TAB_DIR = os.path.join(ROOT, 'images', 'tab')
FOOD_DIR = os.path.join(ROOT, 'images', 'food')
os.makedirs(TAB_DIR, exist_ok=True)
os.makedirs(FOOD_DIR, exist_ok=True)

GRAY = (153, 153, 153, 255)
ORANGE = (255, 106, 0, 255)
STROKE = 6
S = 81

EMOJI_FONT = r"C:\Windows\Fonts\seguiemj.ttf"


# ---------------- tab 图标 ----------------
def new_canvas(size=S):
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    return img, ImageDraw.Draw(img)


def draw_home(color):
    img, d = new_canvas()
    d.polygon([(9, 40), (40, 13), (71, 40)], outline=color, width=STROKE)
    d.rectangle([22, 38, 58, 67], outline=color, width=STROKE)
    d.rectangle([37, 48, 47, 67], outline=color, width=3)
    return img


def draw_cart(color):
    img, d = new_canvas()
    d.line([(11, 17), (33, 17)], fill=color, width=STROKE)
    d.line([(33, 17), (27, 46)], fill=color, width=STROKE)
    d.line([(14, 27), (66, 27)], fill=color, width=STROKE)
    d.line([(14, 27), (21, 55)], fill=color, width=STROKE)
    d.line([(66, 27), (59, 55)], fill=color, width=STROKE)
    d.line([(21, 55), (59, 55)], fill=color, width=STROKE)
    d.ellipse([22, 58, 34, 70], outline=color, width=STROKE)
    d.ellipse([47, 58, 59, 70], outline=color, width=STROKE)
    return img


def draw_order(color):
    img, d = new_canvas()
    d.rounded_rectangle([23, 8, 58, 72], radius=6, outline=color, width=STROKE)
    d.line([(31, 21), (50, 21)], fill=color, width=4)
    d.line([(31, 31), (50, 31)], fill=color, width=4)
    d.line([(31, 41), (43, 41)], fill=color, width=4)
    d.line([(31, 51), (50, 51)], fill=color, width=4)
    d.line([(31, 61), (43, 61)], fill=color, width=4)
    return img


def save_tab_icons():
    shapes = {'home': draw_home, 'cart': draw_cart, 'order': draw_order}
    for name, fn in shapes.items():
        fn(GRAY).save(os.path.join(TAB_DIR, f'{name}.png'))
        fn(ORANGE).save(os.path.join(TAB_DIR, f'{name}-active.png'))
    print('tab icons done:', len(shapes) * 2)


# ---------------- 菜品插画 ----------------
def lighten(rgb, factor=1.18):
    return tuple(min(255, int(c * factor)) for c in rgb)


def food_image(emoji, bg, accent, plate_ring):
    size = 320
    img = Image.new('RGB', (size, size), bg)
    d = ImageDraw.Draw(img)
    # 装饰圆
    d.ellipse([size - 120, -60, size + 60, 120], fill=lighten(bg, 1.04))
    d.ellipse([-50, size - 90, 90, size + 40], fill=lighten(bg, 1.02))
    # 盘子
    d.ellipse([66, 118, 254, 306], fill=(255, 255, 255))
    d.ellipse([66, 118, 254, 306], outline=lighten(accent, 1.25), width=10)
    d.ellipse([96, 148, 224, 276], outline=lighten(accent, 1.6), width=4)
    # 中间 emoji
    font = ImageFont.truetype(EMOJI_FONT, 140)
    bbox = d.textbbox((0, 0), emoji, font=font, embedded_color=True)
    w, h = bbox[2] - bbox[0], bbox[3] - bbox[1]
    d.text((size / 2 - w / 2 - bbox[0], size / 2 - h / 2 - bbox[1]), emoji,
           font=font, embedded_color=True)
    # 轻微阴影
    shadow = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    sd = ImageDraw.Draw(shadow)
    sd.ellipse([100, 300, 220, 316], fill=(0, 0, 0, 36))
    img = Image.alpha_composite(img.convert('RGBA'), shadow)
    return img.convert('RGB')


CAT_STYLE = {
    1: ((255, 243, 228), (255, 106, 0)),   # 招牌热菜
    2: ((240, 247, 236), (127, 184, 75)),  # 家常小炒
    3: ((253, 246, 223), (232, 163, 61)),  # 主食米饭
    4: ((232, 242, 250), (78, 159, 217)),  # 汤羹饮品
}

# (id, 分类, emoji)
DISHES = [
    (1, 1, '\U0001F336\U0000FE0F'),   # 辣椒炒肉
    (2, 1, '\U0001F41F'),             # 红烧鱼块
    (3, 1, '\U0001F372'),             # 麻婆豆腐
    (4, 1, '\U0001F357'),             # 可乐鸡翅
    (5, 1, '\U0001F969'),             # 红烧肉
    (6, 2, '\U0001F373'),             # 番茄炒蛋
    (7, 2, '\U0001F954'),             # 青椒土豆丝
    (8, 2, '\U0001F966'),             # 蒜蓉西兰花
    (9, 2, '\U0001F958'),             # 鱼香肉丝
    (10, 2, '\U0001F95C'),            # 宫保鸡丁
    (11, 3, '\U0001F35A'),            # 蛋炒饭
    (12, 3, '\U0001F364'),            # 扬州炒饭
    (13, 3, '\U0001F35C'),            # 牛肉面
    (14, 3, '\U0001F35B'),            # 香菇滑鸡饭
    (15, 3, '\U0001F35D'),            # 葱油拌面
    (16, 4, '\U0001F963'),            # 紫菜蛋花汤
    (17, 4, '\U0001F345'),            # 番茄蛋花汤
    (18, 4, '\U0001F964'),            # 酸梅汤
    (19, 4, '\U0001F34B'),            # 柠檬蜂蜜水
    (20, 4, '\U0001F33D'),            # 玉米排骨汤
]


def save_food_images():
    for did, cat, emoji in DISHES:
        bg, accent = CAT_STYLE[cat]
        img = food_image(emoji, bg, accent, accent)
        img.save(os.path.join(FOOD_DIR, f'food-{did}.png'))
    print('food images done:', len(DISHES))


if __name__ == '__main__':
    save_tab_icons()
    save_food_images()
