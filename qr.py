import qrcode

url = "https://rodrigoethical.github.io/pueblostoromonas/"

qr = qrcode.make(url)

qr.save("pueblostoromonas_qr.png")

print("QR creado correctamente")