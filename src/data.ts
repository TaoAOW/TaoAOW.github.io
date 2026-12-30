import crystal from './assets/crystal.png'
import factory from './assets/factory.png'

export const profile = {
  github: 'https://github.com/TaoAOW',
}

export const projects = {
  jingbao: {
    name: '晶胞',
    tags: ['Rust', 'Bevy', 'Python'],
    image: crystal,
    alt: '地下瀑布之间，蓝色晶簇照亮了洞穴',
    url: 'https://github.com/TaoAOW/jingbao',
    summary: '一个像素元胞沙盒。让水流动、让沙堆积，再用自己编排的法术改变地形。',
  },
  shapez: {
    name: '异形工厂',
    tags: ['HarmonyOS', 'ArkTS', 'JavaScript'],
    image: factory,
    alt: '夕阳下的工厂，机械臂把彩色几何体放上传送带',
    url: 'https://github.com/TaoAOW/jingbao/tree/main/shapez-harmony',
    summary: '给开源游戏 shapez.io 做的非官方鸿蒙触控版。用手指铺传送带，搭起第一条生产线。',
  },
}
