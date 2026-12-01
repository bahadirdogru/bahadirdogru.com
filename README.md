# bahadirdogru.com

Bahadır Doğru’nun kişisel sitesi. Jekyll ile üretilir, GitHub Pages üzerinden [bahadirdogru.com](https://bahadirdogru.com) adresinde yayımlanır. Hazır tema yoktur; şablonlar `_layouts/` ve `_includes/` altında, stil `assets/css/site.css` içindedir.

- `/` ana sayfa: ana projeler ve açık kaynak depolar
- `/calismalar/` projeler (`_data/sites.yml` + `_portfolio/`)
- `/notlar/` NetOpenX C# örnekleri
- `/arsiv/` 2014–2022 yazıları
- `/hakkinda/` hakkında (TR · EN · DE)

## Alt siteler

Alt alan adları `_data/sites.yml` dosyasındadır; ana sayfadaki ve `/calismalar/` sayfasındaki "Ana projeler" listesi buradan beslenir. Yeni bir alt site eklemek için oraya bir kayıt eklemek yeterli.

| Site | Depo |
| --- | --- |
| bdhtml2pdf.bahadirdogru.com | bahadirdogru/bdhtml2pdf (`docs/`) |
| vikunja.bahadirdogru.com | bahadirdogru/vikunja-enterprise (`docs/`) |
| s3manager.bahadirdogru.com | bahadirdogru/S3MANAGER (`docs/`) |
| netsis.bahadirdogru.com | bahadirdogru/netsis-documentation-examples (`docs/`) |
| tsoft.bahadirdogru.com | bahadirdogru/tsoft-documentation-examples (`docs/`) |
| quark.bahadirdogru.com | bahadirdogru/quark (`docs/`) |
| katip.bahadirdogru.com | bahadirdogru/katip (`docs/`) |

Alt siteler aynı temayı kullanır (her biri kendi vurgu tonuyla, dış bağımlılık olmadan) ve altbilgilerinde birbirine bağlanır. Yeni bir site eklendiğinde her depodaki `_data/family.yml` dosyasına da (netsis ve tsoft’ta `tools/theme/_data/family.yml`) bir kayıt eklenir.

Görünüm [shadcn/ui](https://ui.shadcn.com) tasarım dilini izler (imzanın mavisi vurgu rengi, her projeye ayrı ton, Geist yazı tipi, açık/koyu tema düğmesi). React veya Tailwind kullanılmaz; bileşen stilleri `assets/css/site.css` içinde düz CSS’tir. Renk değişkeni adları shadcn ile aynıdır. Yazı tipleri `assets/fonts/` altında, SIL OFL lisanslıdır.

## Yerelde çalıştırma

```bash
bundle install
bundle exec jekyll serve
```
