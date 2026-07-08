export interface Software {
  id: string
  name: string
  vendor: string
  url: string
  description: string
  tags: string[]
}

export const softwareList: Software[] = [
  {
    id: 'tianyin',
    name: '网易天音',
    vendor: '网易',
    url: 'https://tianyin.163.com',
    description: '网易出品的AI音乐创作工具，输入歌词或描述即可快速生成完整歌曲',
    tags: ['AI作曲', '歌词生成', '免费'],
  },
  {
    id: 'haimian',
    name: '海绵音乐',
    vendor: '字节系',
    url: 'https://www.haimian.com',
    description: '极速AI歌曲生成平台，输入灵感即可生成带人声演唱的完整音乐作品',
    tags: ['文生歌曲', '极速生成', '免费'],
  },
  {
    id: 'xstudio',
    name: 'X Studio',
    vendor: '网易云音乐',
    url: 'https://xstudio.music.163.com',
    description: '网易云音乐旗下AI虚拟歌手创作平台，让每个人都能拥有专属AI歌手',
    tags: ['虚拟歌手', 'AI演唱', '免费'],
  },
  {
    id: 'moyin',
    name: '魔音工坊',
    vendor: '科大讯飞',
    url: 'https://www.moyin.com',
    description: 'AI语音合成与变声平台，支持多种音色克隆和语音创作',
    tags: ['语音合成', '变声', 'AI配音'],
  },
  {
    id: 'doubao',
    name: '豆包AI音乐',
    vendor: '字节跳动',
    url: 'https://www.doubao.com/chat/music',
    description: '字节跳动旗下AI助手，支持AI音乐生成、AI写歌等多种创作功能',
    tags: ['AI写歌', '大厂', '免费'],
  },
  {
    id: 'mureka',
    name: 'Mureka',
    vendor: 'Mureka团队',
    url: 'https://mureka.ai',
    description: 'AI音乐生成平台，输入文字即可生成专业品质的音乐作品，支持多种风格',
    tags: ['文生音乐', '多风格', 'AI作曲'],
  },
  {
    id: 'ace-studio',
    name: 'ACE Studio',
    vendor: '时域科技',
    url: 'https://ace-studio.com',
    description: 'AI歌声合成工具，使用AI技术生成逼真的歌声演唱，支持多种音色和语言，专业级音乐创作平台',
    tags: ['AI演唱', '歌声合成', '专业级'],
  },
]
