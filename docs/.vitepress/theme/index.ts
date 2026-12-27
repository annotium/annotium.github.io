import DefaultTheme from 'vitepress/theme'
import { useData } from 'vitepress'
import { h } from 'vue'
import YouTubeVideo from './YouTubeVideo.vue'
import './custom.css'

const heroAlt: Record<string, string> = {
  'en-US':
    'Annotated garage photo showing a Check clearance callout, a highlighted hinge, and a 2.40 m dimension line.',
  'ko-KR':
    '“여유 공간 확인” 말풍선, 강조된 경첩, 2.40 m 치수선이 표시된 주석이 달린 차고 사진입니다.',
  'th-TH':
    'ภาพถ่ายโรงรถที่มีการใส่คำอธิบาย ประกอบด้วยคำบรรยาย “ตรวจสอบระยะห่าง” บานพับที่ไฮไลต์ และเส้นบอกขนาด 2.40 ม.',
  'ja-JP':
    '「クリアランスを確認」の吹き出し、ハイライトされたヒンジ、2.40 m の寸法線が付いた注釈入りのガレージの写真。',
  'ru-RU':
    'Аннотированное фото гаража: выноска «Проверить зазор», выделенная петля и размерная линия 2,40 м.',
  'pt-BR':
    'Foto anotada de uma garagem com um balão “Verificar folga”, uma dobradiça destacada e uma linha de cota de 2,40 m.',
  'es-ES':
    'Foto anotada de un garaje con una llamada «Comprobar holgura», una bisagra resaltada y una línea de cota de 2,40 m.',
  'fr-FR':
    'Photo annotée d’un garage avec une bulle « Vérifier le dégagement », une charnière surlignée et une ligne de cote de 2,40 m.',
  'zh-CN':
    '带标注的车库照片：包含“检查间隙”标注框、高亮的铰链，以及一条 2.40 米的尺寸线。',
}

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('YouTubeVideo', YouTubeVideo)
  },
  Layout: () => {
    const { lang, frontmatter } = useData()
    return h(
      DefaultTheme.Layout,
      null,
      {
        // Pages that reuse the home layout can opt out with `banner: false`.
        'home-hero-before': () =>
          frontmatter.value.banner === false ? null : h('img', {
            class: 'home-hero-banner',
            src: '/images/homepage/annotium-header-v2.webp',
            alt: heroAlt[lang.value] ?? heroAlt['en-US'],
            width: 5244,
            height: 2950,
            fetchpriority: 'high',
          }),
      },
    )
  },
}
