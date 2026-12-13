from PIL import Image, ImageDraw

def make_icon(size, path):
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    bg = (15, 118, 110, 255)
    d.rounded_rectangle([0, 0, size - 1, size - 1], radius=int(size * 0.22), fill=bg)

    s = size / 512.0
    white = (255, 255, 255, 255)

    # handle
    d.line([(150 * s, 205 * s), (225 * s, 205 * s), (265 * s, 265 * s)],
           fill=white, width=int(26 * s), joint="curve")
    # basket
    d.polygon([(250 * s, 255 * s), (430 * s, 255 * s),
               (385 * s, 390 * s), (185 * s, 390 * s)], fill=white)
    # basket line detail
    d.line([(320 * s, 255 * s), (300 * s, 390 * s)], fill=bg, width=int(14 * s))
    # wheels
    for cx in (245, 370):
        d.ellipse([(cx - 34 * s, 380 * s), (cx + 34 * s, 448 * s)], fill=white)
        d.ellipse([(cx - 12 * s, 408 * s), (cx + 12 * s, 436 * s)], fill=bg)

    img.save(path)

make_icon(512, "/home/dd/liste-courses/icons/icon-512.png")
make_icon(192, "/home/dd/liste-courses/icons/icon-192.png")
make_icon(180, "/home/dd/liste-courses/icons/apple-touch-icon.png")
print("icons generated")