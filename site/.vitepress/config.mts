import { defineConfig } from 'vitepress';

function bi(vi: string, en: string): string {
  return `<span class="nav-bi"><span class="nav-vi">${vi}</span><span class="nav-en">${en}</span></span>`;
}

export default defineConfig({
  lang: 'vi-VN',
  title: 'Head First C# — Hướng dẫn Lập trình Thực tế với C#, XAML và .NET',
  description: 'Sách học lập trình C#, XAML và .NET song ngữ Anh-Việt theo phương pháp Head First.',
  cleanUrls: true,
  lastUpdated: false,

  head: [
    ['link', { rel: 'manifest', href: '/manifest.webmanifest' }],
    ['meta', { name: 'theme-color', content: '#2563eb' }],
    ['meta', { name: 'mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'default' }],
    ['meta', { name: 'apple-mobile-web-app-title', content: 'Head First C#' }],
    ['link', { rel: 'apple-touch-icon', href: '/icons/apple-touch-icon.png' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/icons/icon.svg' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/icons/icon-32.png' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/icons/icon-192.png' }],
    ['link', { rel: 'stylesheet', href: '/book-toc.css' }],
    ['script', { defer: 'true', src: '/book-toc.js' }],
    [
      'script',
      {},
      `(function(){try{var m=localStorage.getItem('bilingual-book-mode');if(m!=='vi'&&m!=='en'&&m!=='both')m='vi';document.documentElement.dataset.bilingualMode=m;document.documentElement.classList.add('bilingual-mode-'+m);}catch(e){document.documentElement.dataset.bilingualMode='vi';document.documentElement.classList.add('bilingual-mode-vi');}window.__pwaDeferredPrompt=null;window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.__pwaDeferredPrompt=e;window.dispatchEvent(new Event('pwa-prompt-ready'));});window.addEventListener('appinstalled',function(){window.__pwaDeferredPrompt=null;window.dispatchEvent(new Event('pwa-app-installed'));});})();`,
    ],
  ],

  markdown: {
    math: true,
  },

  transformHtml(code) {
    return code.replace(
      /<meta name="viewport" content="width=device-width,initial-scale=1">/,
      '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
    );
  },

  themeConfig: {
    siteTitle: bi('Head First C#', 'Head First C#'),

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: 'Tìm kiếm',
            buttonAriaLabel: 'Tìm kiếm nội dung sách',
          },
          modal: {
            noResultsText: 'Không tìm thấy kết quả cho',
            resetButtonTitle: 'Xóa từ khóa',
            footer: {
              selectText: 'Chọn',
              navigateText: 'Di chuyển',
              closeText: 'Đóng',
            },
          },
        },
      },
    },

    outline: false,

    docFooter: {
      prev: bi('Mục trước', 'Previous'),
      next: bi('Mục tiếp theo', 'Next'),
    },

    sidebarMenuLabel: 'Mục lục chương',
    returnToTopLabel: 'Lên đầu trang',
    darkModeSwitchLabel: 'Giao diện',
    lightModeSwitchTitle: 'Chuyển sang giao diện sáng',
    darkModeSwitchTitle: 'Chuyển sang giao diện tối',

    sidebar: {
      '/ch00/': [
        {
          text: bi('Mở đầu · Giới thiệu sách', 'Intro · Introduction'),
          items: [
            { text: bi('Lời khen & Mục lục', 'Advance Praise & Contents'), link: '/ch00/front-matter' },
            { text: bi('Bộ não của bạn với C#', 'Your brain on C#'), link: '/ch00/intro' },
          ],
        },
      ],
      '/ch01/': [
        {
          text: bi('Chương 1 · Bắt đầu xây dựng với C#', 'Chapter 1 · Start building with C#'),
          items: [
            { text: bi('Xây dựng ứng dụng thật ngay', 'Build something cool, fast!'), link: '/ch01/start-building' },
          ],
        },
      ],
      '/ch02/': [
        {
          text: bi('Chương 2 · Tất cả chỉ là mã lệnh', "Chapter 2 · It's All Just Code"),
          items: [
            { text: bi('Bên dưới lớp vỏ', 'Under the hood'), link: '/ch02/its-all-just-code' },
          ],
        },
      ],
      '/ch03/': [
        {
          text: bi('Chương 3 · Đối tượng và Định hướng', 'Chapter 3 · Objects: Get Oriented'),
          items: [
            { text: bi('Làm cho mã có ý nghĩa', 'Making code make sense'), link: '/ch03/objects-get-oriented' },
          ],
        },
      ],
      '/ch04/': [
        {
          text: bi('Chương 4 · Kiểu dữ liệu và Tham chiếu', 'Chapter 4 · Types and References'),
          items: [
            { text: bi('Kiểu dữ liệu và tham chiếu', 'Types and References'), link: '/ch04/types-and-references' },
            { text: bi('C# Lab 1: Một ngày đua ngựa', 'C# Lab 1: A Day at the Races'), link: '/ch04/csharp-lab-1-a-day-at-the-races' },
          ],
        },
      ],
      '/ch05/': [
        {
          text: bi('Chương 5 · Tính đóng gói', 'Chapter 5 · Encapsulation'),
          items: [
            { text: bi('Giữ bí mật ở mức riêng tư', 'Keep your privates... private'), link: '/ch05/encapsulation' },
          ],
        },
      ],
      '/ch06/': [
        {
          text: bi('Chương 6 · Tính kế thừa', 'Chapter 6 · Inheritance'),
          items: [
            { text: bi('Cây phả hệ đối tượng', "Your object's family tree"), link: '/ch06/inheritance' },
          ],
        },
      ],
      '/ch07/': [
        {
          text: bi('Chương 7 · Giao diện và Lớp trừu tượng', 'Chapter 7 · Interfaces and Abstract Classes'),
          items: [
            { text: bi('Hành động nói lên nhiều hơn lời', 'Actions speak louder than words'), link: '/ch07/interfaces-and-abstract-classes' },
          ],
        },
      ],
      '/ch08/': [
        {
          text: bi('Chương 8 · Kiểu liệt kê và Tập hợp', 'Chapter 8 · Enums and Collections'),
          items: [
            { text: bi('Lưu trữ lượng lớn dữ liệu', 'Storing lots of data'), link: '/ch08/enums-and-collections' },
          ],
        },
      ],
      '/ch09/': [
        {
          text: bi('Chương 9 · Đọc và Ghi tệp', 'Chapter 9 · Reading and Writing Files'),
          items: [
            { text: bi('Lưu byte cuối cùng cho tôi!', 'Save the last byte for me!'), link: '/ch09/reading-and-writing-files' },
            { text: bi('C# Lab 2: The Quest', 'C# Lab 2: The Quest'), link: '/ch09/csharp-lab-2-the-quest' },
          ],
        },
      ],
      '/ch10/': [
        {
          text: bi('Chương 10 · Thiết kế ứng dụng XAML', 'Chapter 10 · Designing Windows Store Apps with XAML'),
          items: [
            { text: bi('Đưa ứng dụng lên tầm cao mới', 'Taking your apps to the next level'), link: '/ch10/designing-windows-store-apps-with-xaml' },
          ],
        },
      ],
      '/ch11/': [
        {
          text: bi('Chương 11 · XAML, File I/O và Tuần tự hóa', 'Chapter 11 · XAML, File I/O and Data Contract Serialization'),
          items: [
            { text: bi('async, await và tuần tự hóa hợp đồng dữ liệu', 'async, await, and data contract serialization'), link: '/ch11/xaml-file-io-and-serialization' },
          ],
        },
      ],
      '/ch12/': [
        {
          text: bi('Chương 12 · Xử lý ngoại lệ', 'Chapter 12 · Exception Handling'),
          items: [
            { text: bi('Dập lửa mãi cũng chán', 'Putting out fires gets old'), link: '/ch12/exception-handling' },
          ],
        },
      ],
      '/ch13/': [
        {
          text: bi('Chương 13 · Captain Amazing', 'Chapter 13 · Captain Amazing'),
          items: [
            { text: bi('Sự sụp đổ của đối tượng', 'The Death of the Object'), link: '/ch13/captain-amazing' },
          ],
        },
      ],
      '/ch14/': [
        {
          text: bi('Chương 14 · Truy vấn dữ liệu với LINQ', 'Chapter 14 · Querying Data and Building Apps with LINQ'),
          items: [
            { text: bi('Kiểm soát dữ liệu của bạn', 'Get control of your data'), link: '/ch14/querying-data-with-linq' },
          ],
        },
      ],
      '/ch15/': [
        {
          text: bi('Chương 15 · Sự kiện và Ủy quyền', 'Chapter 15 · Events and Delegates'),
          items: [
            { text: bi('Những gì mã làm khi bạn không chú ý', "What your code does when you're not looking"), link: '/ch15/events-and-delegates' },
          ],
        },
      ],
      '/ch16/': [
        {
          text: bi('Chương 16 · Kiến trúc MVVM', 'Chapter 16 · Architecting Apps with the MVVM Pattern'),
          items: [
            { text: bi('Ứng dụng tuyệt vời từ trong ra ngoài', 'Great apps on the inside and outside'), link: '/ch16/architecting-apps-with-mvvm' },
          ],
        },
      ],
      '/ch17/': [
        {
          text: bi('Chương 17 · Dự án thưởng & Lab 3', 'Chapter 17 · Bonus Project & Lab 3'),
          items: [
            { text: bi('C# Lab 3: Invaders', 'C# Lab 3: Invaders'), link: '/ch17/csharp-lab-3-invaders' },
            { text: bi('Xây dựng ứng dụng Windows Phone', 'Build a Windows Phone app'), link: '/ch17/bonus-windows-phone-app' },
          ],
        },
      ],
      '/ch18/': [
        {
          text: bi('Phụ lục & Chỉ mục', 'Appendix & Index'),
          items: [
            { text: bi('11 điều muốn đưa vào sách', 'Top 11 Leftovers'), link: '/ch18/appendix-leftovers' },
            { text: bi('Chỉ mục', 'Index'), link: '/ch18/book-index' },
          ],
        },
      ],
    },
  },
});
