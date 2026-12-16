# opencode-desktop-cert-continue

[![License: WTFPL](https://img.shields.io/badge/license-WTFPL-brightgreen.svg)](LICENSE)
[![OpenCode Desktop](https://img.shields.io/badge/OpenCode%20Desktop-plugin-8b7cf6.svg)](https://opencode.ai/docs/)
[![CI](https://github.com/babico/opencode-desktop-cert-continue/actions/workflows/ci.yml/badge.svg)](https://github.com/babico/opencode-desktop-cert-continue/actions/workflows/ci.yml)

[English](README.md) · **Türkçe**

OpenCode Desktop'un yerleşik tarayıcısındaki sertifika hata kartına, **Reload** düğmesinin yanına satır içi bir **Riski kabul et ve devam et** düğmesi ekleyen GUI plugin'i.

![OpenCode Desktop certificate error card](assets/error-page.png)

### Neden

OpenCode Desktop'un yerleşik tarayıcısı güvenilmeyen sertifikaya sahip HTTPS sitelerini engeller ve yalnızca yeniden yükleme sunar. Bu plugin, sertifika uyarısını kontrol ettikten sonra devam edebilmeniz için açık bir devam düğmesi ekler.

### Özellikler

- Sertifika hata kartında **açık devam düğmesi**; OpenCode'un kendi Reload düğmesinden klonlanır, böylece native görünümle uyumlu kalır.
- **Dar kapsam:** yalnızca HTTPS ana çerçeve navigasyonlarındaki `ERR_CERT_AUTHORITY_INVALID` hataları.
- **Sekme, origin ve sertifika bazında onay:** onay bellekte tutulur; WebContents + origin + SHA-256 sertifika parmak iziyle anahtarlanır.
- **Güven ayarı değişmez:** otomatik güven yok, TLS bypass bayrağı yok, işletim sistemi güven deposunda değişiklik yok.
- **Geçerlilik kontrolü:** süresi dolmuş veya henüz geçerli olmayan sertifikalarda düğme sunulmadan reddedilir.
- **Yerelleştirme:** 54 OpenCode Desktop dili ve bölgesel takma adlar; İngilizce geri dönüş.
- Düğme ipucunda origin ve SHA-256 parmak izi gösterilir.

### Kurulum

Plugin, önceden derlenmiş `gui-experimental.cjs` dosyasını içerir; kullanmak için build gerekmez.

#### 1. npm (önerilen)

npm registry üzerinden kurup global config'e OpenCode'un paket-plugin CLI'ı ile ekle:

```sh
opencode plugin add @babico/opencode-cert-continue
```

GitHub'dan doğrudan npm'in Git paket specifier'ı ile de kurabilirsin:

```sh
opencode plugin add github:babico/opencode-desktop-cert-continue
```

Veya global OpenCode config klasöründe npm ile manuel kur:

```sh
cd ~/.config/opencode
npm install @babico/opencode-cert-continue
```

Ardından `~/.config/opencode/opencode.json(c)` içindeki `plugins` dizisine `"@babico/opencode-cert-continue"` ekle:

```jsonc
{
  "plugins": [
    "@babico/opencode-cert-continue"
  ]
}
```

OpenCode paket plugin'lerini global config üzerinden yönetir; Desktop aynı sunucudan `./gui-experimental` paketini otomatik yükler.

#### 2. Global plugins klasörüne kopyala

```sh
git clone https://github.com/babico/opencode-desktop-cert-continue.git \
  ~/.config/opencode/plugins/opencode-desktop-cert-continue
```

OpenCode Desktop global plugins klasörünü tarar ve plugin'i otomatik yükler.

#### 3. Alternatif: herhangi bir dizinden yükle

```sh
git clone https://github.com/babico/opencode-desktop-cert-continue.git \
  ~/Projects/opencode-desktop-cert-continue
```

`~/.config/opencode/opencode.json` içindeki `plugins` dizisine mutlak yolu ekle:

```jsonc
{
  "plugins": [
    "/home/USER/Projects/opencode-desktop-cert-continue"
  ]
}
```

Config değişikliklerini OpenCode canlı izler; çoğu zaman yeniden başlatmak gerekmez.

#### Gereksinimler

- OpenCode Desktop (GUI plugin desteği)
- Yerel geliştirme ve test TLS sunucusu için Node.js 20+

### Kullanım

1. OpenCode Desktop'un yerleşik tarayıcısında güvenilmeyen sertifikalı bir HTTPS sitesi aç, örneğin `https://self-signed.badssl.com`.
2. Sertifika hata kartında **Reload** yanındaki **Riski kabul et ve devam et** düğmesine tıkla.
3. Açık tıklamadan sonra site yüklenir. Onay yalnızca bellekte, o sekme + origin + sertifika parmak izi için hatırlanır.

### Davranış

- Yalnızca HTTPS ana çerçeve navigasyonlarındaki `ERR_CERT_AUTHORITY_INVALID` ele alınır.
- Onay bellekte tutulur; WebContents + origin + SHA-256 sertifika parmak iziyle anahtarlanır.
- Düğme sunulmadan önce sertifika geçerlilik tarihleri kontrol edilir.
- Otomatik güven, TLS bayrağı veya güven deposu değişikliği yoktur.
- Tek tık bir origin/parmak izi çiftini onaylar; başka bir origin'e geçmek onayı genişletmez.

### Nasıl çalışır

- Ana süreç tarafı Electron'un `certificate-error` olayını dinler, varsayılan hata sayfasını reddeder ve bekleyen origin ile SHA-256 parmak izini renderer'a iletir.
- Renderer tarafı hata kartındaki OpenCode Reload düğmesini örnek alır ve yanına **Riski kabul et ve devam et** düğmesi ekler; OpenCode kartı yeniden render ettikçe ekleme tekrar denenir.
- Düğmeye tıklanınca ana sürece IPC onayı gider; ana süreç yalnızca o anahtar için sonraki yüklemeye izin verir ve URL'yi yeniden yükler.
- Düğme metinleri ve bölgesel dil takma adları `gui-experimental.cjs` içinde `copy` ve `aliases` altındadır.

### Proje yapısı

```text
opencode-desktop-cert-continue/
├── assets/
│   └── error-page.png       # README ekran görüntüsü
├── test/
│   ├── cert.pem             # örnek localhost sertifikası
│   ├── key.pem              # tek kullanımlık örnek anahtar (sadece test)
│   └── server.cjs           # yerel HTTPS test sunucusu
├── gui-experimental.cjs     # derlenmiş Desktop GUI paketi
├── CONTRIBUTING.md
├── LICENSE
└── README.md / README.tr.md
```

### Geliştirme

```sh
node --check gui-experimental.cjs
npm run test:server   # https://127.0.0.1:8443/ yerel HTTPS sunucusu
npm pack --dry-run    # yayınlanacak tarball'ı doğrula
```

- Plugin bilerek tek dosyadır: `gui-experimental.cjs`; build adımı gerekmez.
- `gui-experimental.cjs` dosyasını düzenleyip değişiklikleri test etmek için OpenCode Desktop'ı yenile.
- `test/README.md` yerel TLS test sunucusunu ve örnek sertifikayı anlatır.

### Katkıda bulunma

Issue ve pull request'ler memnuniyetle karşılanır: https://github.com/babico/opencode-desktop-cert-continue/issues

Kurulum, manuel test adımları ve kurallar için [CONTRIBUTING.md](CONTRIBUTING.md) dosyasına bak.

### Lisans

[WTFPL](LICENSE) — *Do What The Fuck You Want To Public License*.
