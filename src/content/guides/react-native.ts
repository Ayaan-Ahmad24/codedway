import type { Guide } from './types'

export const reactNative: Guide = {
  slug: 'react-native-or-native-apps',
  title: 'React Native or fully native apps? A plain-English guide for founders',
  excerpt:
    'One shared codebase or two separate apps? What the choice changes for cost, speed and quality, and the few cases where native is clearly worth it.',
  category: 'Technology',
  readingMinutes: 5,
  publishedAt: '2026-12-07',
  author: 'Codedway team',
  hue: 262,
  image: {
    src: '/media/guides/react-native.jpg',
    alt: 'A hand holding a smartphone showing its home screen of apps',
    width: 1920,
    height: 3079,
    credit: 'Photo by Shivanshu Sharma on Pexels',
    creditUrl: 'https://www.pexels.com/photo/person-holding-mobile-phone-15084440/',
    position: '42% 48%',
  },
  takeaways: [
    'React Native lets one team ship iOS and Android from a shared codebase.',
    'Most business apps (bookings, marketplaces, dashboards, field tools) work very well with it.',
    'Go fully native for heavy graphics, advanced camera or audio processing, or deep platform features.',
  ],
  sections: [
    {
      heading: 'The two approaches',
      paragraphs: [
        'Fully native means building two separate apps: Swift for iOS and Kotlin for Android. Each uses its platform directly, and you maintain two codebases.',
        'React Native lets most of the app be written once in TypeScript and run on both platforms, still rendering real native interface components. Tools like Expo make building, testing and releasing simpler.',
      ],
    },
    {
      heading: 'What changes for you',
      paragraphs: ['The practical differences show up in four places.'],
      list: [
        'Cost: one shared codebase usually means less code to write and maintain.',
        'Speed: features land on both platforms at the same time.',
        'Team: one team can own the whole app instead of two separate ones.',
        'Updates: small fixes can often be shipped quickly without waiting on a full store review.',
      ],
    },
    {
      heading: 'When native is worth it',
      paragraphs: [
        'Some products push the phone hard: real-time 3D or games, advanced video or audio processing, heavy background work, or features that depend on the newest platform capabilities on launch day.',
        'In those cases native code gives more control. A middle path is also common: a React Native app with a few native modules for the demanding parts.',
      ],
    },
    {
      heading: 'Quality is about the team, not only the tool',
      paragraphs: [
        'A smooth app comes from careful design, sensible data loading, offline handling and testing on real devices, including older and cheaper phones your customers actually use. Ask any team how they test on low-end Android devices and weak networks.',
      ],
    },
    {
      heading: 'A quick way to decide',
      paragraphs: [
        'Write down the three hardest things the app must do. If none of them involve heavy graphics, specialised hardware or cutting-edge platform features, React Native is very likely the efficient choice. If one does, ask for a short technical spike to test it before committing.',
      ],
    },
  ],
}
