---
title: "Chapter 1: Start building with C#"
description: "Chương 1: Bắt đầu xây dựng với C#"
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Mở đầu: Bộ não của bạn với C#</span><span class=\"nav-en\">Intro: Your brain on C#</span></span>"
  link: "/ch00/intro"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 2: Tất cả chỉ là mã lệnh</span><span class=\"nav-en\">Chapter 2: It&#x27;s all just code</span></span>"
  link: "/ch02/its-all-just-code"
---

<h1><span class="hh-en">Chapter 1: Start building with C#</span> <span class="hh-vi">Chương 1: Bắt đầu xây dựng với C#</span></h1>

<h2><span class="hh-en">start building with c# 1</span> <span class="hh-vi">bắt đầu xây dựng với c# 1</span></h2>

<h2><span class="hh-en">Build something cool, fast!</span> <span class="hh-vi">Xây dựng ứng dụng tuyệt vời, thật nhanh!</span></h2>

<figure id="fig-01-001" data-figs="1.1">
  <img src="/figs-vi/ch01/fig-01-001.jpg" alt="Fig. 1.1" />
  <figcaption><strong>Fig. 1.1</strong> Figure from Chapter 1: Start building with C# — Build something cool, fast!<br><strong>Hình 1.1</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Xây dựng ứng dụng tuyệt vời, thật nhanh!</figcaption>
</figure>

<h2><span class="hh-en">Want to build great apps really fast?</span> <span class="hh-vi">Muốn xây dựng ứng dụng tuyệt vời thật nhanh?</span></h2>

<Parallel>
<template #en>

With C#, you've got a great programming language and a valuable tool at your fingertips. With the Visual Studio IDE, you'll never have to spend hours writing obscure code to get a button working again. Even better, you'll be able to build really cool software, rather than remembering which bit of code was for the name of a button, and which one was for its label. Sound appealing? Turn the page, and let's get programming.

</template>
<template #vi>

Với C#, bạn có trong tay một ngôn ngữ lập trình tuyệt vời và một công cụ đầy giá trị. Với Visual Studio IDE, bạn sẽ không bao giờ phải mất hàng giờ viết những đoạn code khó hiểu chỉ để một nút bấm hoạt động lại. Tốt hơn nữa, bạn sẽ có thể xây dựng phần mềm thực sự thú vị, thay vì phải nhớ đoạn code nào là tên nút, đoạn nào là nhãn của nó. Nghe hấp dẫn chứ? Lật trang và bắt đầu lập trình thôi.

</template>
</Parallel>

<h2><span class="hh-en">Why you should learn C#</span> <span class="hh-vi">Vì sao bạn nên học C#</span></h2>

<Parallel>
<template #en>

C# and the Visual Studio IDE make it easy for you to get to the business of writing code, and writing it fast. When you're working with C#, the IDE is your best friend and constant companion.

</template>
<template #vi>

C# và Visual Studio IDE giúp bạn đi thẳng vào công việc viết code, và viết thật nhanh. Khi làm việc với C#, IDE là người bạn thân và người bạn đồng hành không rời bước của bạn.

</template>
</Parallel>

<h2><span class="hh-en">Here's what the IDE automates for you…</span> <span class="hh-vi">Đây là những gì IDE tự động làm cho bạn…</span></h2>

<h2><span class="hh-en">The IDE-or Visual Studio Integrated</span> <span class="hh-vi">IDE — hay Visual Studio Integrated</span></h2>

<Parallel>
<template #en>

Development Environment-is an important part of working in C#. It's a program that helps you edit your code, manage your files, and submit your apps to the Windows Store.

</template>
<template #vi>

Development Environment — Môi trường phát triển tích hợp — là một phần quan trọng khi làm việc với C#. Đó là một chương trình giúp bạn soạn thảo code, quản lý tệp và gửi ứng dụng lên Windows Store.

</template>
</Parallel>

<figure id="fig-01-002" data-figs="1.2">
  <img src="/figs-vi/ch01/fig-01-002.jpg" alt="Fig. 1.2" />
  <figcaption><strong>Fig. 1.2</strong> Figure from Chapter 1: Start building with C# — The IDE-or Visual Studio Integrated<br><strong>Hình 1.2</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — IDE — hay Visual Studio Integrated</figcaption>
</figure>

<h2><span class="hh-en">C# and the Visual Studio IDE make lots of things easy</span> <span class="hh-vi">C# và Visual Studio IDE giúp mọi thứ dễ dàng hơn</span></h2>

<Parallel>
<template #en>

When you use C# and Visual Studio, you get all of these great features, without having to do any extra work. Together, they let you:

- 2

Build an application, FAST. Creating programs in C# is a snap. The language is flexible and easy to learn, and the Visual Studio IDE does a lot of work for you automatically. You can leave mundane coding tasks to the IDE and focus on what your code should accomplish.

- Design a great-looking user interface. The Visual Designer in the Visual Studio IDE is one of the easiest-to-use design tools out there. It does so much for you that you'll find that creating user interfaces for your programs is one of the most satisfying parts of developing a C# application. You can build full-featured professional programs without having to spend hours writing a graphical user interface entirely from scratch.

</template>
<template #vi>

Khi dùng C# và Visual Studio, bạn nhận được tất cả những tính năng tuyệt vời này mà không cần làm thêm việc gì. Cùng nhau, chúng cho phép bạn:

- 2

Xây dựng ứng dụng, NHANH. Tạo chương trình bằng C# rất dễ dàng. Ngôn ngữ này linh hoạt và dễ học, còn Visual Studio IDE tự động làm rất nhiều việc cho bạn. Bạn có thể giao những tác vụ lập trình tẻ nhạt cho IDE và tập trung vào việc code của bạn cần đạt được điều gì.

- Thiết kế giao diện người dùng đẹp mắt. Visual Designer trong Visual Studio IDE là một trong những công cụ thiết kế dễ dùng nhất hiện có. Nó làm được nhiều đến mức bạn sẽ thấy việc tạo giao diện cho chương trình là một trong những phần thú vị nhất khi phát triển ứng dụng C#. Bạn có thể xây dựng những chương trình chuyên nghiệp đầy đủ tính năng mà không phải mất hàng giờ tự dựng giao diện đồ họa từ đầu.

</template>
</Parallel>

<Parallel>
<template #en>

- Build visually stunning programs. When you combine C# with XAML, the visual markup language for designing user interfaces, you're using one of the most effective tools around for creating visual programs... and you'll use it to build software that looks as great as it acts. 3
- Focus on solving your REAL problems. The IDE does a lot for you, but you are still in control of what you build with C#. The IDE lets you just focus on your program, your work (or fun!), and your users. It handles all the grunt work for you: 4
- ≥ ≥ Keeping track of all your projects
- ≥ ≥ Making it easy to edit your project's code
- ≥ ≥ Keeping track of your project's graphics, audio, icons, and other resources
- ≥ ≥ Helping you manage and interact with your data

All this means you'll have all the time you would've spent doing this routine programming to put into building and sharing killer apps.

</template>
<template #vi>

- Xây dựng chương trình đẹp mắt về thị giác. Khi kết hợp C# với XAML — ngôn ngữ đánh dấu dùng để thiết kế giao diện người dùng — bạn đang dùng một trong những công cụ hiệu quả nhất để tạo phần mềm trực quan... và bạn sẽ dùng nó để xây dựng phần mềm vừa đẹp vừa mượt. 3
- Tập trung giải quyết vấn đề THẬT SỰ. IDE làm rất nhiều cho bạn, nhưng bạn vẫn là người làm chủ những gì mình xây dựng bằng C#. IDE giúp bạn chỉ cần tập trung vào chương trình, công việc (hoặc niềm vui!), và người dùng. Nó lo hết phần việc lặp nhọc nhằn:
- ≥ ≥ Theo dõi tất cả dự án của bạn
- ≥ ≥ Giúp dễ dàng chỉnh sửa code của dự án
- ≥ ≥ Theo dõi đồ họa, âm thanh, biểu tượng và các tài nguyên khác
- ≥ ≥ Giúp bạn quản lý và tương tác với dữ liệu

Tất cả điều đó nghĩa là bạn sẽ có toàn bộ thời gian lẽ ra phải dành cho những việc lập trình lặp lại để xây dựng và chia sẻ những ứng dụng "đỉnh chóp".

</template>
</Parallel>

<figure id="fig-01-003" data-figs="1.3">
  <img src="/figs-vi/ch01/fig-01-003.jpg" alt="Fig. 1.3" />
  <figcaption><strong>Fig. 1.3</strong> Figure from Chapter 1: Start building with C# — C# and the Visual Studio IDE make lots of things easy<br><strong>Hình 1.3</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — C# và Visual Studio IDE giúp mọi thứ dễ dàng hơn</figcaption>
</figure>

<figure id="fig-01-004" data-figs="1.4">
  <img src="/figs-vi/ch01/fig-01-004.jpg" alt="Fig. 1.4" />
  <figcaption><strong>Fig. 1.4</strong> Figure from Chapter 1: Start building with C# — C# and the Visual Studio IDE make lots of things easy<br><strong>Hình 1.4</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — C# và Visual Studio IDE giúp mọi thứ dễ dàng hơn</figcaption>
</figure>

<h2><span class="hh-en">What you do in Visual Studio…</span> <span class="hh-vi">Những gì bạn làm trong Visual Studio…</span></h2>

<Parallel>
<template #en>

If you don't see this option, you might be running Visual Studio 2012 for Windows Desktop. You'll need to exit that IDE and launch Visual Studio Express 2012 for Windows 8.

Go ahead and start up Visual Studio for Windows 8, if you haven't already. Skip over the start page and select New Project from the File menu. There are several project types to choose from. Expand Visual C# and Windows Store, and select Blank App (XAML). The IDE will create a folder called Visual Studio 2012 in your Documents folder, and put your applications in a Projects folder under it (you can use the Location box to change this).

</template>
<template #vi>

Nếu không thấy tùy chọn này, có thể bạn đang chạy Visual Studio 2012 for Windows Desktop. Bạn cần thoát IDE đó và khởi chạy Visual Studio Express 2012 for Windows 8.

Hãy khởi động Visual Studio for Windows 8 nếu bạn chưa làm. Bỏ qua trang bắt đầu và chọn New Project từ menu File. Có một số loại dự án để chọn. Mở rộng Visual C# và Windows Store, rồi chọn Blank App (XAML). IDE sẽ tạo một thư mục tên Visual Studio 2012 trong thư mục Documents và đặt ứng dụng của bạn vào thư mục Projects bên trong (bạn có thể đổi qua ô Location).

</template>
</Parallel>

<figure id="fig-01-005" data-figs="1.5">
  <img src="/figs-vi/ch01/fig-01-005.jpg" alt="Fig. 1.5" />
  <figcaption><strong>Fig. 1.5</strong> Figure from Chapter 1: Start building with C# — What you do in Visual Studio…<br><strong>Hình 1.5</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Những gì bạn làm trong Visual Studio…</figcaption>
</figure>

<h2><span class="hh-en">What Visual Studio does for you…</span> <span class="hh-vi">Những gì Visual Studio làm cho bạn…</span></h2>

<Parallel>
<template #en>

As soon as you save the project, the IDE creates a bunch of files, including MainPage.xaml, MainPage.Xaml.cs, and App.xaml.cs, when you create a new project. It adds these to the Solution Explorer window, and by default, puts those files in the Projects\App1\App1 folder.

This file contains the XAML code that defines the user interface of the main page.

</template>
<template #vi>

Ngay sau khi bạn lưu dự án, IDE tạo ra một loạt tệp, gồm MainPage.xaml, MainPage.Xaml.cs và App.xaml.cs, khi bạn tạo dự án mới. IDE thêm chúng vào cửa sổ Solution Explorer và theo mặc định đặt các tệp này trong thư mục Projects\App1\App1.

Tệp này chứa mã XAML định nghĩa giao diện người dùng của trang chính.

</template>
</Parallel>

<figure id="fig-01-006" data-figs="1.6">
  <img src="/figs-vi/ch01/fig-01-006.jpg" alt="Fig. 1.6" />
  <figcaption><strong>Fig. 1.6</strong> Figure from Chapter 1: Start building with C# — What Visual Studio does for you…<br><strong>Hình 1.6</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Những gì Visual Studio làm cho bạn…</figcaption>
</figure>

<Parallel>
<template #en>

The C# code that controls the main page's behavior lives here.

MainPage.Xaml.cs

Visual Studio creates all three of these files automatically. It creates several other files as well! You can see them in the Solution Explorer window.

</template>
<template #vi>

Mã C# điều khiển hành vi của trang chính nằm ở đây.

MainPage.Xaml.cs

Visual Studio tự động tạo cả ba tệp này. Nó còn tạo thêm một vài tệp khác nữa! Bạn có thể thấy chúng trong cửa sổ Solution Explorer.

</template>
</Parallel>

<figure id="fig-01-007" data-figs="1.7">
  <img src="/figs-vi/ch01/fig-01-007.jpg" alt="Fig. 1.7" />
  <figcaption><strong>Fig. 1.7</strong> Figure from Chapter 1: Start building with C# — What Visual Studio does for you…<br><strong>Hình 1.7</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Những gì Visual Studio làm cho bạn…</figcaption>
</figure>

<figure id="fig-01-008" data-figs="1.8">
  <img src="/figs-vi/ch01/fig-01-008.jpg" alt="Fig. 1.8" />
  <figcaption><strong>Fig. 1.8</strong> Figure from Chapter 1: Start building with C# — What Visual Studio does for you…<br><strong>Hình 1.8</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Những gì Visual Studio làm cho bạn…</figcaption>
</figure>

<Parallel>
<template #en>

Things may look a bit different in your IDE.

This is what the New Project window looks like in Visual Studio for Windows 8 Express Edition. If you're using the Professional or Team Foundation edition, it might be a bit different. But don't worry, everything still works exactly the same.

Make sure that you save your project as soon as you create it by selecting Save All from the File menu-that'll save all of the project files out to the folder. If you select Save, it just saves the one you're working on.

This file contains the C# code that's run when the app is launched or resumed.

App.xaml.cs

</template>
<template #vi>

Giao diện trong IDE của bạn có thể hơi khác một chút.

Đây là giao diện cửa sổ New Project trong Visual Studio for Windows 8 Express Edition. Nếu bạn dùng phiên bản Professional hoặc Team Foundation, giao diện có thể khác đi đôi chút. Nhưng đừng lo, mọi thứ vẫn hoạt động y hệt.

Hãy chắc chắn lưu dự án ngay sau khi tạo bằng cách chọn Save All từ menu File — thao tác đó sẽ lưu toàn bộ tệp dự án vào thư mục. Nếu chọn Save, bạn chỉ lưu đúng tệp đang làm việc.

Tệp này chứa mã C# được chạy khi ứng dụng khởi động hoặc tiếp tục.

App.xaml.cs

</template>
</Parallel>

<figure id="fig-01-009" data-figs="1.9">
  <img src="/figs-vi/ch01/fig-01-009.jpg" alt="Fig. 1.9" />
  <figcaption><strong>Fig. 1.9</strong> Figure from Chapter 1: Start building with C# — What Visual Studio does for you…<br><strong>Hình 1.9</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Những gì Visual Studio làm cho bạn…</figcaption>
</figure>

<Parallel>
<template #en>

v Just a couple more steps and your screen will match the picture below. First, make sure you open the Toolbox and Error List windows by choosing them from the View menu. Next, select the Light color theme from the Options menu. You should be able to figure out the purpose of many of these windows and files based on what you already know. Then, in each of the blanks, try to fill in an annotation saying what that part of the IDE does. We've done one to get you started. See if you can guess what all of these things are for.

</template>
<template #vi>

v Chỉ thêm vài bước nữa là màn hình của bạn sẽ giống hình dưới đây. Trước hết, hãy mở cửa sổ Toolbox và Error List từ menu View. Tiếp theo, chọn chủ đề màu Light từ menu Options. Dựa vào những gì đã biết, bạn có thể đoán được mục đích của nhiều cửa sổ và tệp này. Rồi, trong mỗi ô trống, hãy thử điền chú thích nói về chức năng của phần đó trong IDE. Chúng tôi đã làm một cái để bạn bắt đầu. Xem bạn có đoán được hết chúng dùng để làm gì không.

</template>
</Parallel>

<figure id="fig-01-010" data-figs="1.10">
  <img src="/figs-vi/ch01/fig-01-010.jpg" alt="Fig. 1.10" />
  <figcaption><strong>Fig. 1.10</strong> Figure from Chapter 1: Start building with C# — What Visual Studio does for you…<br><strong>Hình 1.10</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Những gì Visual Studio làm cho bạn…</figcaption>
</figure>

<figure id="fig-01-011" data-figs="1.11">
  <img src="/figs-vi/ch01/fig-01-011.jpg" alt="Fig. 1.11" />
  <figcaption><strong>Fig. 1.11</strong> Figure from Chapter 1: Start building with C# — What Visual Studio does for you…<br><strong>Hình 1.11</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Những gì Visual Studio làm cho bạn…</figcaption>
</figure>

<h2><span class="hh-en">Q: So if the IDE writes all this code for me, is learning C# just a matter of learning how to use the IDE?</span> <span class="hh-vi">Hỏi: Vậy nếu IDE viết sẵn nhiều code đến thế cho mình, học C# có chỉ đơn giản là học cách dùng IDE không?</span></h2>

<Parallel>
<template #en>

A: No. The IDE is great at automatically generating some code for you, but it can only do so much. There are some things it's really good at, like setting up good starting points for you, and automatically changing properties of controls on your forms. But the hard part of programming-figuring out what your program needs to do and making it do it-is something that no IDE can do for you. Even though the Visual Studio IDE is one of the most advanced development environments out there, it can only go so far. It's you-not the IDE-who writes the code that actually does the work.

</template>
<template #vi>

Đ: Không. IDE rất giỏi trong việc tự động sinh một số code cho bạn, nhưng nó chỉ làm được đến thế. Có những việc nó làm rất tốt, như thiết lập điểm khởi đầu hợp lý và tự động thay đổi thuộc tính của điều khiển trên biểu mẫu. Nhưng phần khó nhất của lập trình — tìm ra chương trình cần làm gì và khiến nó làm được việc đó — thì không IDE nào làm thay bạn được. Dù Visual Studio là một trong những môi trường phát triển tiên tiến nhất hiện nay, nó vẫn chỉ có thể hỗ trợ đến một mức nhất định. Chính bạn — chứ không phải IDE — là người viết ra đoạn code thực sự làm nên công việc.

</template>
</Parallel>

<h2><span class="hh-en">Q: What if the IDE creates code I don't want in my project?</span> <span class="hh-vi">Hỏi: Điều gì xảy ra nếu IDE tạo ra code mình không muốn trong dự án?</span></h2>

<Parallel>
<template #en>

A: You can change it. The IDE is set up to create code based on the way the element you dragged or added is most commonly used. But sometimes that's not exactly what you wanted. Everything the IDE does for you-every line of code it creates, every file it adds-can be changed, either manually by editing the files directly or through an easyto-use interface in the IDE.

Q: Is it OK that I downloaded and installed Visual Studio Express? Or do I need to use one of the versions of Visual Studio that isn't free in order to do everything in this book?

A: There's nothing in this book that you can't do with the free version of Visual Studio (which you can download from Microsoft's website). The main differences between Express and the other editions aren't going to get in the way of writing C# and creating fully functional, complete applications.

</template>
<template #vi>

Đ: Bạn có thể thay đổi nó. IDE được thiết lập để tạo code dựa trên cách phần tử bạn kéo hoặc thêm thường được dùng nhất. Nhưng đôi khi đó không hẳn là điều bạn muốn. Mọi thứ IDE làm cho bạn — mỗi dòng code nó tạo, mỗi tệp nó thêm — đều có thể thay đổi, hoặc bằng cách sửa trực tiếp tệp, hoặc qua một giao diện dễ dùng ngay trong IDE.

Hỏi: Tải và cài Visual Studio Express có ổn không? Hay mình cần một phiên bản Visual Studio không miễn phí để làm hết mọi thứ trong sách?

Đ: Không có gì trong cuốn sách này mà bạn không làm được với phiên bản Visual Studio miễn phí (có thể tải từ trang web của Microsoft). Những khác biệt chính giữa Express và các phiên bản khác không cản trở bạn viết C# và tạo ra những ứng dụng hoàn chỉnh, đầy đủ chức năng.

</template>
</Parallel>

<Parallel>
<template #en>

Q: You said something about combining C# and XAML. What is XAML, and how does it combine with C#?

A: XAML (the X is pronounced like Z, and it rhymes with "camel") is a markup language that you'll use to build your user interfaces for your full-page Windows Store apps. XAML is based on XML (which you'll also learn about later in the book), so if you've ever worked with HTML you have a head start. Here's an example of a XAML tag to draw a gray ellipse:

&lt;!-- formula-not-decoded --&gt; You can tell that that's a tag because it starts with a &lt; followed by a word ("Ellipse"), which makes it a start tag. This particular Ellipse tag has three properties: one to set its fill color to gray, and two to set its height and width. This tag ends with /&gt;, but some XAML tags can contain other tags. We can turn this tag into a container tag by replacing /&gt; with a &gt;, adding other tags (which can also contain additional tags), and closing it with an end tag that looks like this: &lt;/Ellipse&gt;. You'll learn a lot more about how XAML works and the different XAML tags throughout the book.

</template>
<template #vi>

Hỏi: Bạn có nhắc đến việc kết hợp C# và XAML. XAML là gì và nó kết hợp với C# ra sao?

Đ: XAML (chữ X đọc như Z, vần với "camel") là ngôn ngữ đánh dấu mà bạn dùng để xây dựng giao diện người dùng cho các ứng dụng Windows Store toàn trang. XAML dựa trên XML (bạn sẽ học thêm về XML sau trong sách), nên nếu từng làm việc với HTML thì bạn đã có lợi thế. Đây là ví dụ về một thẻ XAML để vẽ một hình elip màu xám:

&lt;!-- formula-not-decoded --&gt; Bạn có thể nhận ra đó là một thẻ vì nó bắt đầu bằng &lt; rồi đến một từ ("Ellipse"), tạo thành thẻ mở. Thẻ Ellipse này có ba thuộc tính: một để đặt màu tô là xám, hai để đặt chiều cao và chiều rộng. Thẻ này kết thúc bằng /&gt;, nhưng một số thẻ XAML có thể chứa thẻ khác. Ta có thể biến nó thành thẻ chứa bằng cách thay /&gt; bằng &gt;, thêm các thẻ khác (các thẻ này cũng có thể chứa thẻ con), rồi đóng bằng thẻ kết thúc dạng &lt;/Ellipse&gt;. Bạn sẽ tìm hiểu thêm rất nhiều về cách XAML hoạt động và các thẻ XAML khác nhau trong suốt cuốn sách.

</template>
</Parallel>

<Parallel>
<template #en>

Q: I'm looking at the IDE right now, but my screen doesn't look like yours! It's missing some of the windows, and others are in the wrong place. What gives?

A: If you click on the Reset Window Layout command under the Window menu, the IDE will restore the default window layout for you. Then you can use the View→Other Windows menu to make your screen look just like the ones in this chapter.

Visual Studio will generate code you can use as a starting point for your applications.

Making sure the app does what it's supposed to do is entirely up to you.

</template>
<template #vi>

Hỏi: Mình đang nhìn vào IDE, nhưng màn hình không giống của bạn! Thiếu vài cửa sổ, số khác lại ở sai vị trí. Chuyện gì vậy?

Đ: Nếu bạn nhấn lệnh Reset Window Layout trong menu Window, IDE sẽ khôi phục bố cục cửa sổ mặc định. Sau đó bạn dùng menu View→Other Windows để làm màn hình giống hệt các hình trong chương này.

Visual Studio sẽ sinh code để bạn dùng làm điểm khởi đầu cho ứng dụng.

Việc đảm bảo ứng dụng làm đúng những gì nó cần làm hoàn toàn nằm ở bạn.

</template>
</Parallel>

<figure id="fig-01-012" data-figs="1.12">
  <img src="/figs-vi/ch01/fig-01-012.jpg" alt="Fig. 1.12" />
  <figcaption><strong>Fig. 1.12</strong> Figure from Chapter 1: Start building with C# — Q: What if the IDE creates code I don't want in my project?<br><strong>Hình 1.12</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Hỏi: Điều gì xảy ra nếu IDE tạo ra code mình không muốn trong dự án?</figcaption>
</figure>

<h2><span class="hh-en">Aliens attack!</span> <span class="hh-vi">Người ngoài hành tinh tấn công!</span></h2>

<Parallel>
<template #en>

Well, there's a surprise: vicious aliens have launched a full-scale attack on planet Earth, abducting humans for their nefarious and unspeakable gastronomical experiments. Didn't see that coming!

</template>
<template #vi>

Và đây là một bất ngờ: những kẻ ngoài hành tinh hung dữ đã phát động cuộc tấn công toàn diện vào Trái Đất, bắt cóc con người để tiến hành những thí nghiệm ẩm thực tội ác và không thể tưởng tượng nổi. Chẳng ai đoán trước được chuyện này!

</template>
</Parallel>

<figure id="fig-01-013" data-figs="1.13">
  <img src="/figs-vi/ch01/fig-01-013.jpg" alt="Fig. 1.13" />
  <figcaption><strong>Fig. 1.13</strong> Figure from Chapter 1: Start building with C# — Aliens attack!<br><strong>Hình 1.13</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Người ngoài hành tinh tấn công!</figcaption>
</figure>

<h2><span class="hh-en">Only you can help save the Earth</span> <span class="hh-vi">Chỉ có bạn có thể cứu Trái Đất</span></h2>

<Parallel>
<template #en>

The last hopes of humanity rest on your shoulders! The people of planet Earth need you to build an awesome C# app to coordinate their escape from the alien menace. Are you up to the challenge?

</template>
<template #vi>

Hy vọng cuối cùng của nhân loại nằm trên vai bạn! Người dân Trái Đất cần bạn xây dựng một ứng dụng C# tuyệt vời để điều phối cuộc thoát khỏi mối họa ngoài hành tinh. Bạn có đủ sức nhận thử thách này không?

</template>
</Parallel>

<figure id="fig-01-014" data-figs="1.14">
  <img src="/figs-vi/ch01/fig-01-014.jpg" alt="Fig. 1.14" />
  <figcaption><strong>Fig. 1.14</strong> Figure from Chapter 1: Start building with C# — Only you can help save the Earth<br><strong>Hình 1.14</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Chỉ có bạn có thể cứu Trái Đất</figcaption>
</figure>

<figure id="fig-01-015" data-figs="1.15">
  <img src="/figs-vi/ch01/fig-01-015.jpg" alt="Fig. 1.15" />
  <figcaption><strong>Fig. 1.15</strong> Figure from Chapter 1: Start building with C# — Only you can help save the Earth<br><strong>Hình 1.15</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Chỉ có bạn có thể cứu Trái Đất</figcaption>
</figure>

<Parallel>
<template #en>

Our greatest human scientific minds have invented protective interdimensional diamond-shaped portals to protect the human race.

It's up to YOU to SAVE THE HUMANS by guiding them safely to their target portals.

</template>
<template #vi>

Những bộ óc khoa học vĩ đại nhất của nhân loại đã chế tạo ra các cổng bảo vệ hình thoi xuyên chiều bằng kim cương để bảo vệ giống nòi. / Trách nhiệm CỨU CON NGƯỜI thuộc về BẠN, bằng cách dẫn họ an toàn tới đúng cổng đích.

</template>
</Parallel>

<figure id="fig-01-016" data-figs="1.16">
  <img src="/figs-vi/ch01/fig-01-016.jpg" alt="Fig. 1.16" />
  <figcaption><strong>Fig. 1.16</strong> Figure from Chapter 1: Start building with C# — Only you can help save the Earth<br><strong>Hình 1.16</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Chỉ có bạn có thể cứu Trái Đất</figcaption>
</figure>

<figure id="fig-01-017" data-figs="1.17">
  <img src="/figs-vi/ch01/fig-01-017.jpg" alt="Fig. 1.17" />
  <figcaption><strong>Fig. 1.17</strong> Figure from Chapter 1: Start building with C# — Only you can help save the Earth<br><strong>Hình 1.17</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Chỉ có bạn có thể cứu Trái Đất</figcaption>
</figure>

<Parallel>
<template #en>

You'll be building an app with two different kinds of code. First you'll design the user interface using XAML (Extensible Application Markup Language), a really flexible design language. Then you'll add C# code to make the game actually work. You'll learn a lot more about XAML throughout the second half of the book.

You'll write C# code that manipulates the controls and makes the game work.

It's not unusual for computers in an office to be running an operating system as old as Windows 2003. With this PDF, you can still do the projects in the book.

</template>
<template #vi>

Bạn sẽ xây dựng một ứng dụng gồm hai loại code. Trước hết bạn thiết kế giao diện người dùng bằng XAML (Extensible Application Markup Language), một ngôn ngữ thiết kế rất linh hoạt. Sau đó bạn thêm mã C# để trò chơi thực sự vận hành. Bạn sẽ tìm hiểu thêm rất nhiều về XAML trong nửa sau của cuốn sách.

Bạn sẽ viết mã C# để thao tác các điều khiển và làm trò chơi hoạt động.

Không có gì lạ khi máy tính văn phòng vẫn chạy hệ điều hành cũ như Windows 2003. Với tệp PDF này, bạn vẫn có thể làm các dự án trong sách.

</template>
</Parallel>

<figure id="fig-01-018" data-figs="1.18">
  <img src="/figs-vi/ch01/fig-01-018.jpg" alt="Fig. 1.18" />
  <figcaption><strong>Fig. 1.18</strong> Figure from Chapter 1: Start building with C# — Only you can help save the Earth<br><strong>Hình 1.18</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Chỉ có bạn có thể cứu Trái Đất</figcaption>
</figure>

<h2><span class="hh-en">No Windows 8? No problem.</span> <span class="hh-vi">Không có Windows 8? Chẳng vấn đề gì.</span></h2>

<Parallel>
<template #en>

The first two chapters and the last half of this book have many projects that are built with Visual Studio 2012 for Windows 8, but many readers aren't running Windows 8 yet. Luckily, most of the Windows Store apps in this book can also be built using Windows Presentation Foundation (WPF), which is compatible with earlier operating systems. You can download a free PDF with details and instructions from http://www.headfirstlabs.com/ hfcsharp...flip to leftover #11 in the appendix for more information.

</template>
<template #vi>

Hai chương đầu và nửa sau của cuốn sách có nhiều dự án được xây bằng Visual Studio 2012 for Windows 8, nhưng nhiều độc giả vẫn chưa dùng Windows 8. May mắn là hầu hết ứng dụng Windows Store trong sách cũng có thể xây bằng Windows Presentation Foundation (WPF), tương thích với các hệ điều hành cũ hơn. Bạn có thể tải PDF miễn phí kèm chi tiết và hướng dẫn tại http://www.headfirstlabs.com/ hfcsharp... xem thêm leftover #11 trong phụ lục.

</template>
</Parallel>

<figure id="fig-01-019" data-figs="1.19">
  <img src="/figs-vi/ch01/fig-01-019.jpg" alt="Fig. 1.19" />
  <figcaption><strong>Fig. 1.19</strong> Figure from Chapter 1: Start building with C# — No Windows 8? No problem.<br><strong>Hình 1.19</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Không có Windows 8? Chẳng vấn đề gì.</figcaption>
</figure>

<h2><span class="hh-en">Start with a blank application</span> <span class="hh-vi">Bắt đầu với một ứng dụng trống</span></h2>

<Parallel>
<template #en>

Every great app starts with a new project. Choose New Project from the File menu. Make sure you have Visual C#→Window Store selected and choose Blank App (XAML) as the project type. Type Save the Humans as the project name.

</template>
<template #vi>

Mọi ứng dụng tuyệt vời đều bắt đầu từ một dự án mới. Chọn New Project từ menu File. Đảm bảo bạn đã chọn Visual C#→Window Store và chọn Blank App (XAML) làm loại dự án. Gõ Save the Humans làm tên dự án.

</template>
</Parallel>

<Parallel>
<template #en>

If your code filenames don't end in ".cs" you may have accidentally created a JavaScript, Visual Basic, or Visual C++ program. You can fix this by closing the solution and starting over. If you want to keep the project name "Save the Humans," then you'll need to delete the previous project folder.

Your starting point is the Designer window. Double-click on MainPage.xaml in the Solution Explorer to bring it up. Find the zoom drop-down in the lower-left corner of the designer and

- choose "Fit all" to zoom it out. 1

</template>
<template #vi>

Nếu tên tệp code của bạn không kết thúc bằng ".cs", có thể bạn đã lỡ tạo chương trình JavaScript, Visual Basic hoặc Visual C++. Bạn có thể sửa bằng cách đóng solution và làm lại. Nếu muốn giữ tên dự án "Save the Humans," bạn cần xóa thư mục dự án cũ đi.

Điểm bắt đầu của bạn là cửa sổ Designer. Nhấp đúp vào MainPage.xaml trong Solution Explorer để mở nó. Tìm danh sách thả xuống phóng to ở góc dưới bên trái của designer và

- chọn "Fit all" để thu nhỏ vừa khung. 1

</template>
</Parallel>

<figure id="fig-01-020" data-figs="1.20">
  <img src="/figs-vi/ch01/fig-01-020.jpg" alt="Fig. 1.20" />
  <figcaption><strong>Fig. 1.20</strong> Figure from Chapter 1: Start building with C# — Start with a blank application<br><strong>Hình 1.20</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Bắt đầu với một ứng dụng trống</figcaption>
</figure>

<figure id="fig-01-021" data-figs="1.21">
  <img src="/figs-vi/ch01/fig-01-021.jpg" alt="Fig. 1.21" />
  <figcaption><strong>Fig. 1.21</strong> Figure from Chapter 1: Start building with C# — Start with a blank application<br><strong>Hình 1.21</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Bắt đầu với một ứng dụng trống</figcaption>
</figure>

<Parallel>
<template #en>

The bottom half of the Designer window shows you the XAML code. It turns out your "blank" page isn't blank at all-it contains a XAML grid. The grid works a lot like a table in an HTML page or Word document. We'll use it to lay out our pages in a way that lets them grow or shrink to different screen sizes and shapes.

You can see the XAML code for the blank grid that the IDE generated for you. Keep your eyes on it-we'll add some columns and rows in a minute.

This part of the project has steps numbered 1 to 5 .

</template>
<template #vi>

Nửa dưới của cửa sổ Designer hiển thị mã XAML. Hóa ra trang "trống" của bạn chẳng trống chút nào — nó chứa một lưới XAML. Lưới hoạt động khá giống bảng trong trang HTML hay tài liệu Word. Chúng ta sẽ dùng nó để bố cục các trang sao cho có thể phóng to hoặc thu nhỏ theo các kích thước và hình dạng màn hình khác nhau.

Bạn có thể thấy mã XAML của lưới trống mà IDE đã sinh cho mình. Cứ để mắt đến nó — một lát nữa ta sẽ thêm vài cột và hàng.

Phần này của dự án có các bước đánh số từ 1 đến 5.

</template>
</Parallel>

<figure id="fig-01-022" data-figs="1.22">
  <img src="/figs-vi/ch01/fig-01-022.jpg" alt="Fig. 1.22" />
  <figcaption><strong>Fig. 1.22</strong> Figure from Chapter 1: Start building with C# — Start with a blank application<br><strong>Hình 1.22</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Bắt đầu với một ứng dụng trống</figcaption>
</figure>

<h2><span class="hh-en">Looking to learn WPF? Look no further!</span> <span class="hh-vi">Muốn học WPF? Không cần tìm xa hơn!</span></h2>

<Parallel>
<template #en>

Most of the Windows Store apps in this book can be built with WPF (Windows Presentation Foundation), which is compatible with Windows 7 and earlier operating systems. Download the free WPF guide to Head First C# PDF from our website: http://headfirstlabs.com/hfcsharp (see leftover #11 in the appendix for more details)

Flip the page to keep going!

</template>
<template #vi>

Hầu hết ứng dụng Windows Store trong cuốn sách có thể xây bằng WPF (Windows Presentation Foundation), tương thích với Windows 7 và các hệ điều hành cũ hơn. Tải hướng dẫn PDF miễn phí về WPF cho Head First C# từ website: http://headfirstlabs.com/hfcsharp (xem leftover #11 trong phụ lục để biết chi tiết)

Lật trang để tiếp tục nhé!

</template>
</Parallel>

<figure id="fig-01-023" data-figs="1.23">
  <img src="/figs-vi/ch01/fig-01-023.jpg" alt="Fig. 1.23" />
  <figcaption><strong>Fig. 1.23</strong> Figure from Chapter 1: Start building with C# — Looking to learn WPF? Look no further!<br><strong>Hình 1.23</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Muốn học WPF? Không cần tìm xa hơn!</figcaption>
</figure>

<Parallel>
<template #en>

- Your page is going to need a title, right? And it'll need margins, too. You can do this all by hand with XAML, but there's an easier way to get your app to look like a normal Windows Store app.

Go to the Solution Explorer window and find . Rightclick on it and choose Delete to delete the MainPage.xaml page:

</template>
<template #vi>

- Trang của bạn cần một tiêu đề, đúng không? Và cũng cần lề nữa. Bạn có thể làm tất cả bằng tay với XAML, nhưng có cách dễ hơn để ứng dụng trông giống một ứng dụng Windows Store bình thường.

Vào cửa sổ Solution Explorer và tìm . Nhấp chuột phải rồi chọn Delete để xóa trang MainPage.xaml:

</template>
</Parallel>

<figure id="fig-01-024" data-figs="1.24">
  <img src="/figs-vi/ch01/fig-01-024.jpg" alt="Fig. 1.24" />
  <figcaption><strong>Fig. 1.24</strong> Figure from Chapter 1: Start building with C# — Looking to learn WPF? Look no further!<br><strong>Hình 1.24</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Muốn học WPF? Không cần tìm xa hơn!</figcaption>
</figure>

<Parallel>
<template #en>

- 3

Over the next few pages you'll explore a lot of different features in the Visual Studio IDE, because we'll be using the IDE as a powerful tool for learning and teaching. You'll use the IDE throughout the book to explore C#. That's a really effective way to get it into your brain!

When you start a Windows Store app, you'll often replace the main page with one of the templates that Visual Studio provides.

If you chose a different name when you created your project, you'll see that name instead of "Save the Humans" in the Solution Explorer.

Now you'll need to replace the main page. Go back to the Solution Explorer and right-click on (it should be the second item in the Solution Explorer) to select the project. Then choose Add→New Item... from the menu:

</template>
<template #vi>

- 3

Trong những trang tới, bạn sẽ khám phá rất nhiều tính năng của Visual Studio IDE, vì chúng ta dùng IDE như một công cụ mạnh mẽ để học và dạy. Bạn sẽ dùng IDE xuyên suốt cuốn sách để khám phá C#. Đó là cách rất hiệu quả để đưa kiến thức vào não bạn!

Khi bắt đầu một ứng dụng Windows Store, bạn thường sẽ thay trang chính bằng một trong các mẫu mà Visual Studio cung cấp.

Nếu bạn đặt tên khác lúc tạo dự án, bạn sẽ thấy tên đó thay vì "Save the Humans" trong Solution Explorer.

Giờ bạn cần thay trang chính. Trở lại Solution Explorer, nhấp chuột phải vào (phải là mục thứ hai trong Solution Explorer) để chọn dự án. Rồi chọn Add→New Item... từ menu:

</template>
</Parallel>

<figure id="fig-01-025" data-figs="1.25">
  <img src="/figs-vi/ch01/fig-01-025.jpg" alt="Fig. 1.25" />
  <figcaption><strong>Fig. 1.25</strong> Figure from Chapter 1: Start building with C# — Looking to learn WPF? Look no further!<br><strong>Hình 1.25</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Muốn học WPF? Không cần tìm xa hơn!</figcaption>
</figure>

<Parallel>
<template #en>

The IDE will pop up the Add New Item window for your project. Choose Basic Page and give it the name MainPage.xaml. Then click the Add button to add the replacement page to your project.

</template>
<template #vi>

IDE sẽ bật lên cửa sổ Add New Item cho dự án của bạn. Chọn Basic Page và đặt tên là MainPage.xaml. Sau đó nhấn nút Add để thêm trang thay thế vào dự án.

</template>
</Parallel>

<figure id="fig-01-026" data-figs="1.26">
  <img src="/figs-vi/ch01/fig-01-026.jpg" alt="Fig. 1.26" />
  <figcaption><strong>Fig. 1.26</strong> Figure from Chapter 1: Start building with C# — Looking to learn WPF? Look no further!<br><strong>Hình 1.26</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Muốn học WPF? Không cần tìm xa hơn!</figcaption>
</figure>

<Parallel>
<template #en>

When you replace MainPage.xaml with the new Basic Page item, the IDE needs to add additional files. Rebuilding the solution brings everything up to date so it can display the page in the designer.

The IDE will prompt you to add missing files-choose Yes to add them. Wait for the designer to finish loading. It might display either or . Choose Rebuild Solution from the Build menu to bring the IDE's Designer window up to date. Now you're ready to roll!

Let's explore your newly added MainPage.xaml file. Scroll through the XAML pane in the designer window until you find this XAML code. This is the grid you'll use as the basis for your program:

</template>
<template #vi>

Khi bạn thay MainPage.xaml bằng mục Basic Page mới, IDE cần thêm các tệp bổ trợ. Việc xây dựng lại solution sẽ cập nhật mọi thứ để IDE có thể hiển thị trang trong designer.

IDE sẽ nhắc bạn thêm các tệp bị thiếu — chọn Yes để thêm. Đợi designer tải xong. Nó có thể hiện hoặc . Chọn Rebuild Solution từ menu Build để cập nhật cửa sổ Designer của IDE. Giờ bạn đã sẵn sàng!

Cùng khám phá tệp MainPage.xaml vừa thêm. Cuộn trong ngăn XAML của cửa sổ designer cho tới khi thấy đoạn XAML này. Đây là lưới bạn sẽ dùng làm nền tảng cho chương trình:

</template>
</Parallel>

<figure id="fig-01-027" data-figs="1.27">
  <img src="/figs-vi/ch01/fig-01-027.jpg" alt="Fig. 1.27" />
  <figcaption><strong>Fig. 1.27</strong> Figure from Chapter 1: Start building with C# — Looking to learn WPF? Look no further!<br><strong>Hình 1.27</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Muốn học WPF? Không cần tìm xa hơn!</figcaption>
</figure>

<Parallel>
<template #en>

Your page should be displayed in the designer. If it isn't, double-click on MainPage.xaml in the Solution Explorer.

If you don't see the numbers 140 and 1* along the border of your page, click outside the page.

Your app will be a grid with two rows and three columns (plus the header row that came with the blank page template), with one big cell in the middle that will contain the play area. Start defining rows by hovering over the border until a line and triangle appear:

</template>
<template #vi>

Trang của bạn sẽ hiển thị trong designer. Nếu không, nhấp đúp vào MainPage.xaml trong Solution Explorer.

Nếu không thấy các số 140 và 1* dọc viền trang, hãy nhấp ra ngoài trang.

Ứng dụng của bạn sẽ là một lưới gồm hai hàng và ba cột (cộng thêm hàng tiêu đề vốn có của mẫu trang trống), với một ô lớn ở giữa để chứa khu vực chơi. Bắt đầu định nghĩa các hàng bằng cách rê chuột lên viền cho tới khi xuất hiện một đường và một tam giác:

</template>
</Parallel>

<figure id="fig-01-028" data-figs="1.28">
  <img src="/figs-vi/ch01/fig-01-028.jpg" alt="Fig. 1.28" />
  <figcaption><strong>Fig. 1.28</strong> Figure from Chapter 1: Start building with C# — Looking to learn WPF? Look no further!<br><strong>Hình 1.28</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Muốn học WPF? Không cần tìm xa hơn!</figcaption>
</figure>

<figure id="fig-01-029" data-figs="1.29">
  <img src="/figs-vi/ch01/fig-01-029.jpg" alt="Fig. 1.29" />
  <figcaption><strong>Fig. 1.29</strong> Figure from Chapter 1: Start building with C# — Looking to learn WPF? Look no further!<br><strong>Hình 1.29</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Muốn học WPF? Không cần tìm xa hơn!</figcaption>
</figure>

<Parallel>
<template #en>

Laying out the page using a grid's columns and rows allows your app to automatically adjust to the display.

After the row is added, the line will change to blue and you'll see the row height in the border. The height of the center row will change from 1* to a larger number followed by a star.

Windows Store apps need to look right on any screen, from tablets to laptops to giant monitors, in portrait or landscape.

</template>
<template #vi>

Bố cục trang bằng hàng và cột của lưới giúp ứng dụng tự điều chỉnh theo màn hình.

Sau khi thêm hàng, đường sẽ chuyển sang màu xanh và bạn sẽ thấy chiều cao hàng trên viền. Chiều cao của hàng giữa sẽ đổi từ 1* sang một số lớn hơn kèm dấu sao.

Ứng dụng Windows Store cần hiển thị đúng trên mọi màn hình, từ máy tính bảng, laptop đến màn hình khổng lồ, ở cả chế độ dọc lẫn ngang.

</template>
</Parallel>

<figure id="fig-01-030" data-figs="1.30">
  <img src="/figs-vi/ch01/fig-01-030.jpg" alt="Fig. 1.30" />
  <figcaption><strong>Fig. 1.30</strong> Figure from Chapter 1: Start building with C# — Looking to learn WPF? Look no further!<br><strong>Hình 1.30</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Muốn học WPF? Không cần tìm xa hơn!</figcaption>
</figure>

<Parallel>
<template #en>

Q:But it looks like I already have many rows and and columns in the grid. What are those gray lines?

A: The gray lines were just Visual Studio giving you a grid of guidelines to help you lay your controls out evenly on the page. You can turn them on and off with the button. None of the lines you see in the designer show up when you run the app outside of Visual Studio. But when you clicked and created a new row, you actually altered the XAML, which will change the way the app behaves when it's compiled and executed.

Q: Wait a minute. I wanted to learn about C#. Why am I spending all this time learning about XAML?

A: Because Windows Store apps built in C# almost always start with a user interface that's designed in XAML. That's also why Visual Studio has such a good XAML editor-to give you the tools you need to build stunning user interfaces. Throughout this book, you'll learn how to build two other types of programs with C#, desktop applications and console applications, neither of which use XAML. Seeing all three of these will give you a deeper understanding of programming with C#.

</template>
<template #vi>

Hỏi: Nhưng trông như lưới của mình đã có sẵn nhiều hàng và cột rồi. Mấy đường xám đó là gì?

Đ: Mấy đường xám chỉ là Visual Studio tạo lưới đường ngắm để giúp bạn xếp điều khiển đều đặn trên trang. Bạn có thể bật/tắt chúng bằng nút . Không đường nào bạn thấy trong designer xuất hiện khi chạy ứng dụng ngoài Visual Studio. Nhưng khi bạn nhấp và tạo một hàng mới, bạn thực sự đã thay đổi XAML, và điều đó sẽ làm thay đổi cách ứng dụng hoạt động khi biên dịch và thực thi.

Hỏi: Khoan đã. Mình muốn học C#, sao lại dành cả thời gian học XAML thế?

Đ: Vì các ứng dụng Windows Store xây bằng C# gần như luôn bắt đầu bằng giao diện người dùng thiết kế trong XAML. Đó cũng là lý do Visual Studio có một trình soạn XAML rất tốt — để cung cấp cho bạn công cụ cần thiết xây giao diện đẹp mắt. Xuyên suốt cuốn sách, bạn sẽ học cách xây thêm hai loại chương trình khác bằng C#: ứng dụng desktop và ứng dụng console, cả hai đều không dùng XAML. Xem cả ba loại chương trình này sẽ giúp bạn hiểu sâu sắc hơn về lập trình C#.

</template>
</Parallel>

<Parallel>
<template #en>

- Do the same thing along the top border of the page-except this time create two columns, a small one on the lefthand side and another small one on the righthand side. Don't worry about the row heights or column widths-they'll vary depending on where you click. We'll fix them in a minute. 5

</template>
<template #vi>

- Làm tương tự dọc viền trên của trang — nhưng lần này tạo hai cột, một cột nhỏ bên trái và một cột nhỏ bên phải. Đừng bận tâm đến chiều cao hàng hay độ rộng cột — chúng sẽ thay đổi tùy chỗ bạn nhấp. Chúng ta sẽ chỉnh lại sau một lát. 5

</template>
</Parallel>

<figure id="fig-01-031" data-figs="1.31">
  <img src="/figs-vi/ch01/fig-01-031.jpg" alt="Fig. 1.31" />
  <figcaption><strong>Fig. 1.31</strong> Figure from Chapter 1: Start building with C# — Looking to learn WPF? Look no further!<br><strong>Hình 1.31</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Muốn học WPF? Không cần tìm xa hơn!</figcaption>
</figure>

<Parallel>
<template #en>

When you're done, look in the XAML window and go back to the same grid from the previous page. Now the column widths and row heights match the numbers on the top and side of your page.

</template>
<template #vi>

Khi xong, hãy nhìn vào cửa sổ XAML và quay lại đúng lưới ở trang trước. Giờ độ rộng cột và chiều cao hàng đã khớp với các con số ở cạnh trên và cạnh bên của trang.

</template>
</Parallel>

<figure id="fig-01-032" data-figs="1.32">
  <img src="/figs-vi/ch01/fig-01-032.jpg" alt="Fig. 1.32" />
  <figcaption><strong>Fig. 1.32</strong> Figure from Chapter 1: Start building with C# — Looking to learn WPF? Look no further!<br><strong>Hình 1.32</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Muốn học WPF? Không cần tìm xa hơn!</figcaption>
</figure>

<h2><span class="hh-en">Your grid rows and columns are now added!</span> <span class="hh-vi">Các hàng và cột của lưới đã được thêm xong!</span></h2>

<Parallel>
<template #en>

XAML grids are container controls, which means they hold other controls. Grids consist of rows and columns that define cells, and each cell can hold other XAML controls that show buttons, text, and shapes. A grid is a great way to lay out a page, because you can set its rows and columns to resize themselves based on the size of the screen.

</template>
<template #vi>

Lưới XAML là điều khiển chứa (container), nghĩa là nó chứa các điều khiển khác. Lưới gồm các hàng và cột tạo thành các ô, mỗi ô có thể chứa điều khiển XAML khác hiển thị nút bấm, văn bản và hình khối. Lưới là cách tuyệt vời để bố cục trang, vì bạn có thể đặt hàng và cột tự thay đổi kích thước theo kích thước màn hình.

</template>
</Parallel>

<figure id="fig-01-033" data-figs="1.33">
  <img src="/figs-vi/ch01/fig-01-033.jpg" alt="Fig. 1.33" />
  <figcaption><strong>Fig. 1.33</strong> Figure from Chapter 1: Start building with C# — Your grid rows and columns are now added!<br><strong>Hình 1.33</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Các hàng và cột của lưới đã được thêm xong!</figcaption>
</figure>

<h2><span class="hh-en">Set up the grid for your page</span> <span class="hh-vi">Thiết lập lưới cho trang của bạn</span></h2>

<Parallel>
<template #en>

Your app needs to be able to work on a wide range of devices, and using a grid is a great way to do that. You can set the rows and columns of a grid to a specific pixel height. But you can also use the Star setting, which keeps them the same size proportionally-to each other and also to the page-no matter how big the display or what its orientation is.

- Set the width of the left column. 1

</template>
<template #vi>

Ứng dụng của bạn cần chạy được trên nhiều thiết bị, và dùng lưới là cách rất hiệu quả. Bạn có thể đặt hàng và cột của lưới ở một số pixel cụ thể. Nhưng bạn cũng có thể dùng thiết lập Star, giúp chúng giữ tỷ lệ kích thước với nhau và với cả trang — bất kể màn hình to nhỏ hay xoay ngang dọc.

- Đặt độ rộng cho cột bên trái. 1

</template>
</Parallel>

<Parallel>
<template #en>

Hover over the number above the first column until a dropdown menu appears. Choose Pixel to change the star to a lock, then click on the number to change it to 160. Your column's number should now look like this:

</template>
<template #vi>

Rê chuột lên con số phía trên cột đầu tiên cho tới khi xuất hiện menu thả xuống. Chọn Pixel để đổi dấu sao thành biểu tượng khóa, rồi nhấp vào con số để đổi thành 160. Con số của cột giờ trông như thế này:

</template>
</Parallel>

<h2><span class="hh-en">Repeat for the right column and the bottom row. 2</span> <span class="hh-vi">Lặp lại với cột bên phải và hàng dưới cùng. 2</span></h2>

<Parallel>
<template #en>

Make the right column and the bottom row 160 by choosing Pixel and typing 160 into the box.

Set your columns or rows to Pixel to give them a fixed width or height. The Star setting lets a row or column grow or shrink proportionally to the rest of the grid. Use this setting in the designer to alter the Width or Height property in the XAML. If you remove the Width or Height property, it's the same as setting the property to 1*.

</template>
<template #vi>

Đặt cột bên phải và hàng dưới cùng thành 160 bằng cách chọn Pixel và gõ 160 vào ô.

Chọn Pixel cho cột hoặc hàng để cấp cho nó độ rộng/chiều cao cố định. Thiết lập Star cho phép hàng hoặc cột phóng to/thu nhỏ theo tỷ lệ với phần còn lại của lưới. Dùng thiết lập này trong designer để thay đổi thuộc tính Width hoặc Height trong XAML. Nếu xóa thuộc tính Width hoặc Height, cũng giống như đặt thuộc tính đó thành 1*.

</template>
</Parallel>

<figure id="fig-01-034" data-figs="1.34">
  <img src="/figs-vi/ch01/fig-01-034.jpg" alt="Fig. 1.34" />
  <figcaption><strong>Fig. 1.34</strong> Figure from Chapter 1: Start building with C# — Repeat for the right column and the bottom row. 2<br><strong>Hình 1.34</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Lặp lại với cột bên phải và hàng dưới cùng. 2</figcaption>
</figure>

<figure id="fig-01-035" data-figs="1.35">
  <img src="/figs-vi/ch01/fig-01-035.jpg" alt="Fig. 1.35" />
  <figcaption><strong>Fig. 1.35</strong> Figure from Chapter 1: Start building with C# — Repeat for the right column and the bottom row. 2<br><strong>Hình 1.35</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Lặp lại với cột bên phải và hàng dưới cùng. 2</figcaption>
</figure>

<Parallel>
<template #en>

It's OK if you're not a pro at app design...yet.

We'll talk a lot more about what goes into designing a good app later on. For now, we'll walk you through building this game. By the end of the book, you'll understand exactly what all of these things do!

</template>
<template #vi>

Không sao nếu bạn chưa phải chuyên gia thiết kế ứng dụng... vào lúc này.

Chúng ta sẽ nói thêm rất nhiều về thiết kế ứng dụng tốt về sau. Còn trước mắt, chúng tôi sẽ dẫn bạn từng bước xây dựng trò chơi này. Đến cuối cuốn sách, bạn sẽ hiểu rõ từng thứ này làm gì!

</template>
</Parallel>

<figure id="fig-01-036" data-figs="1.36">
  <img src="/figs-vi/ch01/fig-01-036.jpg" alt="Fig. 1.36" />
  <figcaption><strong>Fig. 1.36</strong> Figure from Chapter 1: Start building with C# — Repeat for the right column and the bottom row. 2<br><strong>Hình 1.36</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Lặp lại với cột bên phải và hàng dưới cùng. 2</figcaption>
</figure>

<h2><span class="hh-en">Look at your XAML code! 4</span> <span class="hh-vi">Nhìn vào mã XAML của bạn! 4</span></h2>

<Parallel>
<template #en>

Click on the grid to make sure it's selected, then look in the XAML window to see the code that you built.

</template>
<template #vi>

Nhấp vào lưới để chắc chắn nó đang được chọn, rồi nhìn vào cửa sổ XAML để thấy đoạn code bạn vừa tạo.

</template>
</Parallel>

<figure id="fig-01-037" data-figs="1.37">
  <img src="/figs-vi/ch01/fig-01-037.jpg" alt="Fig. 1.37" />
  <figcaption><strong>Fig. 1.37</strong> Figure from Chapter 1: Start building with C# — Look at your XAML code! 4<br><strong>Hình 1.37</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Nhìn vào mã XAML của bạn! 4</figcaption>
</figure>

<h2><span class="hh-en">Add controls to your grid</span> <span class="hh-vi">Thêm điều khiển vào lưới</span></h2>

<Parallel>
<template #en>

Ever notice how apps are full of buttons, text, pictures, progress bars, sliders, drop-downs, and menus? Those are called controls, and it's time to add some of them to your app-inside the cells defined by your grid's rows and columns.

</template>
<template #vi>

Bạn có nhận ra ứng dụng luôn đầy nút bấm, văn bản, hình ảnh, thanh tiến trình, thanh trượt, danh sách thả xuống và menu không? Chúng gọi là điều khiển (control), và giờ là lúc thêm một số điều khiển vào ứng dụng — bên trong các ô do hàng và cột của lưới xác định.

</template>
</Parallel>

<figure id="fig-01-038" data-figs="1.38">
  <img src="/figs-vi/ch01/fig-01-038.jpg" alt="Fig. 1.38" />
  <figcaption><strong>Fig. 1.38</strong> Figure from Chapter 1: Start building with C# — Add controls to your grid<br><strong>Hình 1.38</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Thêm điều khiển vào lưới</figcaption>
</figure>

<Parallel>
<template #en>

Then look at the bottom of the Designer window and have a look at the XAML tag that the IDE generated for you. You'll see something like this-your margin numbers will be different depending on where in the cell you dragged it, and the properties might be in a different order.

If you don't see the toolbox in the IDE, you can open it using the View menu. Use the pushpin to keep it from collapsing.

These are properties. Each property has a name, followed by

</template>
<template #vi>

Rồi nhìn xuống dưới cửa sổ Designer và xem thẻ XAML mà IDE vừa sinh cho bạn. Bạn sẽ thấy đại loại thế này — các con số margin sẽ khác tùy chỗ bạn kéo vào trong ô, và thứ tự thuộc tính có thể khác.

Nếu không thấy Toolbox trong IDE, bạn có thể mở qua menu View. Dùng nút ghim để nó không bị thu gọn.

Đây là các thuộc tính. Mỗi thuộc tính có một tên, theo sau là

</template>
</Parallel>

<figure id="fig-01-039" data-figs="1.39">
  <img src="/figs-vi/ch01/fig-01-039.jpg" alt="Fig. 1.39" />
  <figcaption><strong>Fig. 1.39</strong> Figure from Chapter 1: Start building with C# — Add controls to your grid<br><strong>Hình 1.39</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Thêm điều khiển vào lưới</figcaption>
</figure>

```
The XAML for the button starts here, with the opening tag. an equals sign, followed by its value.
```

<Parallel>
<template #en>

- Drag a into the lower-right cell of the grid. Your XAML will look something like this. See if you can figure out how it determines which row and column the controls are placed in. 2

</template>
<template #vi>

- Kéo một vào ô dưới bên phải của lưới. XAML của bạn sẽ đại loại thế này. Xem bạn có đoán được nó xác định điều khiển được đặt ở hàng và cột nào không. 2

</template>
</Parallel>

<figure id="fig-01-040" data-figs="1.40">
  <img src="/figs-vi/ch01/fig-01-040.jpg" alt="Fig. 1.40" />
  <figcaption><strong>Fig. 1.40</strong> Figure from Chapter 1: Start building with C# — Add controls to your grid<br><strong>Hình 1.40</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Thêm điều khiển vào lưới</figcaption>
</figure>

<Parallel>
<template #en>

We added line breaks to make the XAML easier to read. You can add line breaks too. Give it a try!

- Next, expand the section of the toolbox. Drag a into the bottom-center cell, a into the bottom-right cell (make sure it's below the TextBlock you already put in that cell), and a into the center cell. Your page should now have controls on it (don't worry if they're placed differently than the picture below; we'll fix that in a minute): 3
- You've got the Canvas control currently selected, since you just added it. (If not, use the pointer to select it again.) Look in the XAML window: ... 4

</template>
<template #vi>

Chúng tôi thêm xuống dòng để XAML dễ đọc hơn. Bạn cũng có thể thêm xuống dòng. Thử ngay!

- Tiếp theo, mở rộng phần của toolbox. Kéo một vào ô dưới giữa, một vào ô dưới bên phải (chắc chắn đặt nó bên dưới TextBlock bạn đã đặt trong ô đó), và một vào ô giữa. Giờ trang của bạn đã có điều khiển (đừng lo nếu vị trí hơi khác hình dưới; chúng ta sẽ chỉnh sau): 3
- Điều khiển Canvas đang được chọn vì bạn vừa thêm nó. (Nếu không, dùng con trỏ chọn lại.) Nhìn vào cửa sổ XAML: ... 4

</template>
</Parallel>

<figure id="fig-01-041" data-figs="1.41">
  <img src="/figs-vi/ch01/fig-01-041.jpg" alt="Fig. 1.41" />
  <figcaption><strong>Fig. 1.41</strong> Figure from Chapter 1: Start building with C# — Add controls to your grid<br><strong>Hình 1.41</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Thêm điều khiển vào lưới</figcaption>
</figure>

<figure id="fig-01-042" data-figs="1.42">
  <img src="/figs-vi/ch01/fig-01-042.jpg" alt="Fig. 1.42" />
  <figcaption><strong>Fig. 1.42</strong> Figure from Chapter 1: Start building with C# — Add controls to your grid<br><strong>Hình 1.42</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Thêm điều khiển vào lưới</figcaption>
</figure>

<Parallel>
<template #en>

It's showing you the XAML tag for the Canvas control. It starts with &lt;Canvas and ends with /&gt;, and between them it has properties like Grid.Column="1" (to put the Canvas in the center column) and Grid.Row="1" (to put it in the center row). Try clicking in both the grid and the XAML window to select different controls.

</template>
<template #vi>

Nó đang hiển thị thẻ XAML của điều khiển Canvas. Thẻ bắt đầu bằng &lt;Canvas và kết thúc bằng /&gt;, ở giữa có các thuộc tính như Grid.Column="1" (đặt Canvas vào cột giữa) và Grid.Row="1" (đặt vào hàng giữa). Thử nhấp luân phiên vào lưới và cửa sổ XAML để chọn các điều khiển khác nhau.

</template>
</Parallel>

<figure id="fig-01-043" data-figs="1.43">
  <img src="/figs-vi/ch01/fig-01-043.jpg" alt="Fig. 1.43" />
  <figcaption><strong>Fig. 1.43</strong> Figure from Chapter 1: Start building with C# — Add controls to your grid<br><strong>Hình 1.43</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Thêm điều khiển vào lưới</figcaption>
</figure>

<Parallel>
<template #en>

Try clicking this button. It brings up the Document Outline window. Can you figure out how to use it? You'll learn more about it in a few pages.

When you drag a control out of the toolbox and onto your page, the IDE automatically generates XAML to put it where you dragged it.

</template>
<template #vi>

Thử nhấp nút này. Nó mở cửa sổ Document Outline. Bạn có đoán được cách dùng nó không? Vài trang nữa bạn sẽ tìm hiểu thêm.

Khi bạn kéo điều khiển từ toolbox thả lên trang, IDE tự động sinh XAML để đặt nó đúng chỗ bạn thả.

</template>
</Parallel>

<h2><span class="hh-en">Use properties to change how the controls look</span> <span class="hh-vi">Dùng thuộc tính để thay đổi giao diện điều khiển</span></h2>

<figure id="fig-01-044" data-figs="1.44">
  <img src="/figs-vi/ch01/fig-01-044.jpg" alt="Fig. 1.44" />
  <figcaption><strong>Fig. 1.44</strong> Figure from Chapter 1: Start building with C# — Use properties to change how the controls look<br><strong>Hình 1.44</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Dùng thuộc tính để thay đổi giao diện điều khiển</figcaption>
</figure>

<figure id="fig-01-045" data-figs="1.45">
  <img src="/figs-vi/ch01/fig-01-045.jpg" alt="Fig. 1.45" />
  <figcaption><strong>Fig. 1.45</strong> Figure from Chapter 1: Start building with C# — Use properties to change how the controls look<br><strong>Hình 1.45</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Dùng thuộc tính để thay đổi giao diện điều khiển</figcaption>
</figure>

<h2><span class="hh-en">Change the page header text. 3</span> <span class="hh-vi">Thay đổi văn bản tiêu đề trang. 3</span></h2>

<Parallel>
<template #en>

Right-click on the page header ("My Application") and choose View Source to jump to the XAML for the text block. Scroll in the XAML window until you find the Text property:

Wait a minute! That's not text that says "My Application"-what's going on here?

The Blank Page template uses a static resource called AppName for the name that it displays at the top of the page. Scroll to the top of the XAML code until you find a &lt;Page.Resources&gt; section that has this XAML code in it:

Replace "My Application" with the name of your application:

Now you should see the correct text at the top of the page:

Don't worry about that back button. You'll learn all about how to use it in Chapter 14. You'll also learn about static resources.

</template>
<template #vi>

Nhấp chuột phải vào tiêu đề trang ("My Application") và chọn View Source để nhảy tới phần XAML của khối văn bản. Cuộn trong cửa sổ XAML cho tới khi tìm thấy thuộc tính Text:

Khoan đã! Đó không phải văn bản ghi "My Application" — chuyện gì đang xảy ra thế?

Mẫu Blank Page dùng một tài nguyên tĩnh tên AppName cho tên hiển thị ở đầu trang. Cuộn lên đầu mã XAML cho tới khi tìm thấy phần &lt;Page.Resources&gt; chứa đoạn XAML này:

Thay "My Application" bằng tên ứng dụng của bạn:

Giờ đầu trang sẽ hiển thị đúng văn bản rồi:

Đừng bận tâm nút quay lại đó. Bạn sẽ học mọi thứ về nó ở Chương 14. Bạn cũng sẽ học về tài nguyên tĩnh.

</template>
</Parallel>

<Parallel>
<template #en>

- Update the TextBlock to change its text and its style. Use the Edit Text right-mouse menu option to change the TextBlock so it says Avoid These (hit Escape to finish editing the text). Then right-click on it, choose the menu item, and then choose the submenu and select SubheaderTextStyle to make its text bigger. 4
- Use a StackPanel to group the TextBlock and ContentControl. 5

Make sure that the TextBlock is near the top of the cell, and the ContentControl is near the bottom. Click and drag to select both the TextBlock and ContentControl, and then right-click. Choose from the pop-up menu, then choose . This adds a new control to your form: a StackPanel control. You can select the StackPanel by clicking between the two controls.

</template>
<template #vi>

- Cập nhật TextBlock để đổi văn bản và kiểu. Dùng tùy chọn Edit Text trong menu chuột phải để đổi TextBlock thành Avoid These (nhấn Escape để kết thúc sửa chữ). Rồi nhấp chuột phải, chọn mục menu, chọn menu con và chọn SubheaderTextStyle để chữ to hơn. 4
- Dùng StackPanel để nhóm TextBlock và ContentControl. 5

Đảm bảo TextBlock nằm gần đỉnh ô còn ContentControl nằm gần đáy. Nhấp và kéo để chọn cả TextBlock lẫn ContentControl, rồi nhấp chuột phải. Chọn từ menu bật lên, rồi chọn . Thao tác này thêm một điều khiển mới vào biểu mẫu: điều khiển StackPanel. Bạn có thể chọn StackPanel bằng cách nhấp vào giữa hai điều khiển.

</template>
</Parallel>

<Parallel>
<template #en>

The StackPanel is a lot like the Grid and Canvas: its job is to hold other controls (it's called a "container"), so it's not visible on the form. But since you dragged the TextBlock to the top of the cell and the ContentControl to the bottom, the IDE created the StackPanel so it fills up most of the cell. Click in the middle of the StackPanel to select it, then right-click and choose and to quickly reset its properties, which will set its vertical and horizontal alignment to Stretch. Finally, rightclick on the TextBox and ContentControl to reset their layouts as well. While you have the ContentControl selected, set its vertical and horizontal alignments to Center.

Your TextBlock and ContentControl are in the lower-right cell of the grid.

</template>
<template #vi>

StackPanel cũng giống Grid và Canvas: nhiệm vụ của nó là chứa điều khiển khác (gọi là "container"), nên nó không hiển thị trên biểu mẫu. Nhưng vì bạn kéo TextBlock lên đỉnh ô và ContentControl xuống đáy, IDE đã tạo StackPanel lấp gần hết ô. Nhấp giữa StackPanel để chọn, rồi nhấp chuột phải và chọn và để đặt lại nhanh thuộc tính, giúp căn chỉnh dọc và ngang thành Stretch. Cuối cùng, nhấp chuột phải vào TextBox và ContentControl để đặt lại bố cục của chúng. Khi ContentControl đang được chọn, đặt căn chỉnh dọc và ngang thành Center.

TextBlock và ContentControl của bạn nằm trong ô dưới bên phải của lưới.

</template>
</Parallel>

<figure id="fig-01-046" data-figs="1.46">
  <img src="/figs-vi/ch01/fig-01-046.jpg" alt="Fig. 1.46" />
  <figcaption><strong>Fig. 1.46</strong> Figure from Chapter 1: Start building with C# — Change the page header text. 3<br><strong>Hình 1.46</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Thay đổi văn bản tiêu đề trang. 3</figcaption>
</figure>

<h2><span class="hh-en">Controls make the game work</span> <span class="hh-vi">Điều khiển làm trò chơi vận hành</span></h2>

<Parallel>
<template #en>

Controls aren't just for decorative touches like titles and captions. They're central to the way your game works. Let's add the controls that players will interact with when they play your game. Here's what you'll build next:

</template>
<template #vi>

Điều khiển không chỉ để trang trí như tiêu đề hay chú thích. Chúng là trung tâm của cách trò chơi vận hành. Hãy thêm những điều khiển mà người chơi sẽ tương tác khi chơi. Đây là những gì bạn sẽ xây tiếp theo:

</template>
</Parallel>

<figure id="fig-01-047" data-figs="1.47">
  <img src="/figs-vi/ch01/fig-01-047.jpg" alt="Fig. 1.47" />
  <figcaption><strong>Fig. 1.47</strong> Figure from Chapter 1: Start building with C# — Controls make the game work<br><strong>Hình 1.47</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Điều khiển làm trò chơi vận hành</figcaption>
</figure>

<Parallel>
<template #en>

- Update the ProgressBar. Right-click on the ProgressBar in the bottom-center cell of the grid, choose the Reset Layout menu option, and then choose All to reset all of the properties to their default values. Use the Height box in the Layout section of the Properties window to set the Height to 20. The IDE stripped all of the layout-related properties from the XAML, and then added the new Height: 1
- Turn the Canvas control into the gameplay area. 2

Remember that Canvas control that you dragged into the center square? It's hard to see it right now because a Canvas control is invisible when you first drag it out of the toolbox, but there's an easy way to find it. Click the very small button above the XAML window to bring up the Document Outline. Click on to

- select the Canvas control.

Make sure the Canvas control is selected, then use the Name box in the Properties window to set the name to playArea.

</template>
<template #vi>

- Cập nhật ProgressBar. Nhấp chuột phải vào ProgressBar trong ô dưới giữa của lưới, chọn Reset Layout rồi chọn All để đặt lại mọi thuộc tính về mặc định. Dùng ô Height trong phần Layout của cửa sổ Properties để đặt Height thành 20. IDE đã lược bỏ mọi thuộc tính liên quan đến bố cục khỏi XAML, rồi thêm Height mới: 1
- Biến điều khiển Canvas thành khu vực chơi. 2

Nhớ điều khiển Canvas bạn kéo vào ô giữa chứ? Giờ nó khó thấy vì Canvas vô hình ngay khi vừa kéo từ toolbox, nhưng có cách dễ tìm. Nhấp nút rất nhỏ phía trên cửa sổ XAML để mở Document Outline. Nhấp vào để
- chọn điều khiển Canvas.

Đảm bảo Canvas đang được chọn, rồi dùng ô Name trong cửa sổ Properties đặt tên là playArea.

</template>
</Parallel>

<figure id="fig-01-048" data-figs="1.48">
  <img src="/figs-vi/ch01/fig-01-048.jpg" alt="Fig. 1.48" />
  <figcaption><strong>Fig. 1.48</strong> Figure from Chapter 1: Start building with C# — Controls make the game work<br><strong>Hình 1.48</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Điều khiển làm trò chơi vận hành</figcaption>
</figure>

<Parallel>
<template #en>

Once you change the name, it'll show up as playArea instead of [Canvas] in the Document Outline window.

You can also get to the Document Outline by choosing the View→Other Windows menu.

</template>
<template #vi>

Sau khi đổi tên, nó sẽ hiện là playArea thay vì [Canvas] trong cửa sổ Document Outline.

Bạn cũng có thể mở Document Outline qua menu View→Other Windows.

</template>
</Parallel>

<figure id="fig-01-049" data-figs="1.49">
  <img src="/figs-vi/ch01/fig-01-049.jpg" alt="Fig. 1.49" />
  <figcaption><strong>Fig. 1.49</strong> Figure from Chapter 1: Start building with C# — Controls make the game work<br><strong>Hình 1.49</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Điều khiển làm trò chơi vận hành</figcaption>
</figure>

<Parallel>
<template #en>

After you've named the Canvas control, you can close the Document Outline window. Then use the and buttons in the Properties window to set its vertical and horizontal alignments to Stretch, reset the margins, and click both buttons to set the Width and Height to Auto. Then set its Column to 0, and its ColumnSpan (next to Column) to 3.

Finally, open the Brush section of the Properties window and use the button to give it a gradient. Choose the starting and ending colors for the gradient by clicking each of the tabs at the bottom of the color editor and then clicking on a color.

</template>
<template #vi>

Sau khi đặt tên cho Canvas, bạn có thể đóng cửa sổ Document Outline. Rồi dùng các nút và trong cửa sổ Properties để đặt căn chỉnh dọc và ngang thành Stretch, đặt lại margin, và nhấp cả hai nút để đặt Width và Height thành Auto. Sau đó đặt Column thành 0 và ColumnSpan (ngay cạnh Column) thành 3.

Cuối cùng, mở phần Brush của cửa sổ Properties và dùng nút để tạo gradient. Chọn màu bắt đầu và kết thúc bằng cách nhấp từng tab ở đáy trình chỉnh màu rồi nhấp vào một màu.

</template>
</Parallel>

<h2><span class="hh-en">Create the enemy template. 3</span> <span class="hh-vi">Tạo mẫu cho kẻ thù. 3</span></h2>

<Parallel>
<template #en>

Your game will have a lot of enemies bouncing around the screen, and you're going to want them to all look the same. Luckily, XAML gives us templates, which are an easy way to make a bunch of controls look alike.

Next, right-click on the ContentControl in the Document Outline window. Choose Edit Template, then choose Create Empty... from the menu. Name it EnemyTemplate. The IDE will add the template to the XAML.

You're "flying blind" for this next bit-the designer won't display anything for the template until you add a control and set its height and width so it shows up. Don't worry; you can always undo and try again if something goes wrong.

</template>
<template #vi>

Trò chơi của bạn sẽ có rất nhiều kẻ thù nảy loạn xạ trên màn hình, và bạn sẽ muốn tất cả trông giống nhau. May mắn là XAML cung cấp template — cách dễ dàng để làm nhiều điều khiển có cùng giao diện.

Tiếp theo, nhấp chuột phải vào ContentControl trong cửa sổ Document Outline. Chọn Edit Template, rồi chọn Create Empty... từ menu. Đặt tên là EnemyTemplate. IDE sẽ thêm template vào XAML.

Với bước tiếp theo bạn đang "bay mù" — designer sẽ không hiển thị gì cho template cho tới khi bạn thêm một điều khiển và đặt chiều cao, chiều rộng để nó hiện ra. Đừng lo; bạn luôn có thể Undo và thử lại nếu có lỗi.

</template>
</Parallel>

<figure id="fig-01-050" data-figs="1.50">
  <img src="/figs-vi/ch01/fig-01-050.jpg" alt="Fig. 1.50" />
  <figcaption><strong>Fig. 1.50</strong> Figure from Chapter 1: Start building with C# — Create the enemy template. 3<br><strong>Hình 1.50</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Tạo mẫu cho kẻ thù. 3</figcaption>
</figure>

<Parallel>
<template #en>

You can also use the Document Outline window to select the grid if it gets deselected.

Your newly created template is currently selected in the IDE. Collapse the Document Outline window so it doesn't overlap the Toolbox. Your template is still invisible, but you'll change that in the next step. If you accidentally click out of the control template, you can always get back to it by opening the Document Outline, right-clicking on the Content Control, and choosing Edit Template→Edit Current.

- Edit the enemy template.

Add a red circle to the template:

- ≥ ≥ Double-click on in the toolbox to add an ellipse.
- ≥ ≥ Set the ellipse's Height and Width properties to 100, which will cause the ellipse to be displayed in the cell.

</template>
<template #vi>

Bạn cũng có thể dùng cửa sổ Document Outline để chọn lưới nếu nó bị bỏ chọn.

Template vừa tạo hiện đang được chọn trong IDE. Thu gọn cửa sổ Document Outline để nó không che Toolbox. Template vẫn vô hình, nhưng bạn sẽ sửa điều đó ở bước sau. Nếu lỡ nhấp ra ngoài control template, bạn luôn có thể quay lại bằng cách mở Document Outline, nhấp chuột phải vào Content Control và chọn Edit Template→Edit Current.

- Chỉnh sửa mẫu kẻ thù.

Thêm một vòng tròn đỏ vào template:

- ≥ ≥ Nhấp đúp vào trong toolbox để thêm một ellipse.
- ≥ ≥ Đặt Height và Width của ellipse thành 100, khiến ellipse hiển thị trong ô.

</template>
</Parallel>

<Parallel>
<template #en>

- ≥ ≥ Reset the HorizontalAlignment, VerticalAlignment, and Margin properties by clicking on their squares and choosing Reset.
- ≥ ≥ Go to the Brush section of the Properties window and click on to select a solid-color brush.
- ≥ ≥ Color your ellipse red by clicking in the color bar and dragging to the top, then clicking in the color sector and dragging to the upper-right corner.

</template>
<template #vi>

- ≥ ≥ Đặt lại HorizontalAlignment, VerticalAlignment và Margin bằng cách nhấp vào ô vuông của chúng rồi chọn Reset.
- ≥ ≥ Vào phần Brush của cửa sổ Properties và nhấp vào để chọn cọ màu đặc.
- ≥ ≥ Tô ellipse thành màu đỏ bằng cách nhấp vào thanh màu rồi kéo lên trên, sau đó nhấp vào vùng chọn màu và kéo vào góc trên bên phải.

</template>
</Parallel>

<figure id="fig-01-051" data-figs="1.51">
  <img src="/figs-vi/ch01/fig-01-051.jpg" alt="Fig. 1.51" />
  <figcaption><strong>Fig. 1.51</strong> Figure from Chapter 1: Start building with C# — Create the enemy template. 3<br><strong>Hình 1.51</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Tạo mẫu cho kẻ thù. 3</figcaption>
</figure>

<Parallel>
<template #en>

Make sure you don't click anywhere else in the designer until you see the ellipse. That will keep the template selected.

The XAML for your ContentControl now looks like this:

Scroll around your page's XAML window and see if you can find where the EnemyTemplate is defined. It should be right below the AppName resource.

- Use the Document Outline to modify the StackPanel and TextBlock controls. 5

Go back to the Document Outline (if you see at the top of the Document Outline window, just click to get back to the Page outline). Select the StackPanel control, make sure its vertical and horizontal alignments are set to center, and clear the margins. Then do the same for the TextBlock. you are here 4 25

</template>
<template #vi>

Đừng nhấp vào chỗ nào khác trong designer cho tới khi thấy ellipse. Điều đó giữ cho template luôn được chọn.

XAML của ContentControl giờ trông như thế này:

Cuộn trong cửa sổ XAML của trang và xem bạn có tìm được chỗ định nghĩa EnemyTemplate không. Nó phải nằm ngay dưới tài nguyên AppName.

- Dùng Document Outline để chỉnh sửa StackPanel và TextBlock. 5

Quay lại Document Outline (nếu thấy ở đầu cửa sổ Document Outline, chỉ cần nhấp để về outline của Page). Chọn điều khiển StackPanel, đảm bảo căn chỉnh dọc và ngang là center, rồi xóa margin. Sau đó làm tương tự với TextBlock. you are here 4 25

</template>
</Parallel>

<figure id="fig-01-052" data-figs="1.52">
  <img src="/figs-vi/ch01/fig-01-052.jpg" alt="Fig. 1.52" />
  <figcaption><strong>Fig. 1.52</strong> Figure from Chapter 1: Start building with C# — Create the enemy template. 3<br><strong>Hình 1.52</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Tạo mẫu cho kẻ thù. 3</figcaption>
</figure>

<h2><span class="hh-en">Add the human to the Canvas. 6</span> <span class="hh-vi">Thêm nhân vật vào Canvas. 6</span></h2>

<Parallel>
<template #en>

You've got two options for adding the human. The first option is to follow the next three paragraphs. The second, quicker option is to just type the four lines of XAML into the IDE. It's your choice!

Select the Canvas control, then open the All XAML Controls section of the toolbox and double-click on Ellipse to add an Ellipse control to the Canvas. Select the Canvas control again and double-click on Rectangle. The Rectangle will be added right on top of the Ellipse, so drag the Rectangle below it.

Hold down the Shift key and click on the Ellipse so both controls are selected. Right-click on the Ellipse, choose Group Into, and then StackPanel. Select the Ellipse, use the solid brush property to change its color to white, and set its Width and Height properties to 10. Then select the Rectangle, make it white as well, and change its Width to 10 and its Height to 25.

</template>
<template #vi>

Bạn có hai lựa chọn để thêm nhân vật. Lựa chọn thứ nhất là làm theo ba đoạn tiếp theo. Lựa chọn thứ hai, nhanh hơn, là gõ trực tiếp bốn dòng XAML vào IDE. Tùy bạn!

Chọn điều khiển Canvas, rồi mở phần All XAML Controls của toolbox và nhấp đúp vào Ellipse để thêm điều khiển Ellipse vào Canvas. Chọn lại Canvas và nhấp đúp vào Rectangle. Rectangle sẽ được thêm ngay chồng lên Ellipse, nên hãy kéo Rectangle xuống dưới nó.

Giữ phím Shift và nhấp vào Ellipse để chọn cả hai điều khiển. Nhấp chuột phải vào Ellipse, chọn Group Into, rồi chọn StackPanel. Chọn Ellipse, dùng thuộc tính cọ đặc để đổi màu thành trắng, và đặt Width, Height thành 10. Rồi chọn Rectangle, cũng làm màu trắng, đổi Width thành 10 và Height thành 25.

</template>
</Parallel>

<Parallel>
<template #en>

Use the Document Outline window to select the Stack Panel (make sure you see at the top of the Properties window). Click both buttons to set the Width and Height to Auto. Then use the Name box at the top of the window to set its name to human. Here's the XAML you generated:

If you choose to type this into the XAML window of the IDE, make sure you do it directly above the &lt;/Canvas&gt; tag. That's how you indicate that the human is contained in the Canvas.

Go back to the Document Outline window to see how your new controls appear:

Your XAML may also set a Stroke property for the shapes that add an outline. Can you figure out how to add or remove it?

</template>
<template #vi>

Dùng cửa sổ Document Outline để chọn Stack Panel (đảm bảo bạn thấy ở đầu cửa sổ Properties). Nhấp cả hai nút để đặt Width và Height thành Auto. Rồi dùng ô Name ở đầu cửa sổ đặt tên là human. Đây là XAML bạn vừa tạo:

Nếu bạn chọn gõ trực tiếp vào cửa sổ XAML của IDE, hãy nhớ gõ ngay phía trên thẻ &lt;/Canvas&gt;. Đó là cách báo rằng human nằm bên trong Canvas.

Quay lại cửa sổ Document Outline để thấy các điều khiển mới xuất hiện:

XAML của bạn cũng có thể đặt thuộc tính Stroke cho các hình để thêm viền. Bạn có đoán được cách thêm hoặc bỏ nó không?

</template>
</Parallel>

<h2><span class="hh-en">Add the Game Over text. 7</span> <span class="hh-vi">Thêm dòng chữ Game Over. 7</span></h2>

<Parallel>
<template #en>

When your player's game is over, the game will need to display a Game Over message. You'll do it by adding a TextBlock, setting its font, and giving it a name:

- ≥ ≥ Select the Canvas, then drag a TextBlock out of the toolbox and onto it.
- ≥ ≥ Use the Name box in the Properties window to change the TextBlock's name to gameOverText.
- ≥ ≥ Use the Text section of the Properties window to change the font to Arial Black, change the size to 100 px, and make it Bold and Italic.
- ≥ ≥ Click on the TextBlock and drag it to the middle of the Canvas.
- ≥ ≥ Edit the text so it says Game Over.

When you drag a control around a Canvas, its Left and Top properties are changed to set its position. If you change the Left and Top properties, you move the control.

</template>
<template #vi>

Khi trò chơi của người chơi kết thúc, trò chơi cần hiển thị thông báo Game Over. Bạn sẽ làm điều đó bằng cách thêm một TextBlock, đặt phông chữ và đặt tên cho nó:

- ≥ ≥ Chọn Canvas, rồi kéo một TextBlock từ toolbox thả lên đó.
- ≥ ≥ Dùng ô Name trong cửa sổ Properties để đổi tên TextBlock thành gameOverText.
- ≥ ≥ Dùng phần Text của cửa sổ Properties để đổi phông thành Arial Black, cỡ 100 px, và đặt Bold cùng Italic.
- ≥ ≥ Nhấp vào TextBlock và kéo vào giữa Canvas.
- ≥ ≥ Sửa văn bản thành Game Over.

Khi bạn kéo một điều khiển quanh Canvas, thuộc tính Left và Top của nó thay đổi để xác định vị trí. Nếu bạn đổi Left và Top, bạn sẽ di chuyển điều khiển đó.

</template>
</Parallel>

<h2><span class="hh-en">Add the target portal that the player will drag the human onto. 8</span> <span class="hh-vi">Thêm cổng đích để người chơi kéo nhân vật tới. 8</span></h2>

<Parallel>
<template #en>

There's one last control to add to the Canvas: the target portal that your player will drag the human into. (It doesn't matter where in the Canvas you drag it.)

Select the Canvas control, then drag a Rectangle control onto it. Use the button in the Brushes section of the Properties window to give it a gradient. Set its Height and Width properties to 50.

Turn your rectangle into a diamond by rotating it 45 degrees. Open the Transform section of the Properties window to rotate the Rectangle 45 degrees by clicking on and setting the angle to 45.

Finally, use the Name box in the Properties window to give it the name target.

</template>
<template #vi>

Còn một điều khiển cuối cùng cần thêm vào Canvas: cổng đích mà người chơi sẽ kéo nhân vật vào. (Kéo vào đâu trong Canvas cũng được.)

Chọn điều khiển Canvas, rồi kéo một Rectangle lên đó. Dùng nút trong phần Brushes của cửa sổ Properties để tạo gradient. Đặt Height và Width thành 50.

Biến hình chữ nhật thành hình thoi bằng cách xoay 45 độ. Mở phần Transform của cửa sổ Properties để xoay Rectangle 45 độ bằng cách nhấp vào và đặt góc thành 45.

Cuối cùng, dùng ô Name trong cửa sổ Properties đặt tên là target.

</template>
</Parallel>

<figure id="fig-01-053" data-figs="1.53">
  <img src="/figs-vi/ch01/fig-01-053.jpg" alt="Fig. 1.53" />
  <figcaption><strong>Fig. 1.53</strong> Figure from Chapter 1: Start building with C# — Add the target portal that the player will drag the human onto. 8<br><strong>Hình 1.53</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Thêm cổng đích để người chơi kéo nhân vật tới. 8</figcaption>
</figure>

<h2><span class="hh-en">Congratulations-you've finished building the main page for your app!</span> <span class="hh-vi">Chúc mừng — bạn đã xây xong trang chính cho ứng dụng của mình!</span></h2>

<figure id="fig-01-054" data-figs="1.54">
  <img src="/figs-vi/ch01/fig-01-054.jpg" alt="Fig. 1.54" />
  <figcaption><strong>Fig. 1.54</strong> Figure from Chapter 1: Start building with C# — Congratulations-you've finished building the main page for your app!<br><strong>Hình 1.54</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Chúc mừng — bạn đã xây xong trang chính cho ứng dụng của mình!</figcaption>
</figure>

<Parallel>
<template #en>

| XAML property   | Where to find it in the Properties window in the IDE   | What it does                                                        |
|-----------------|--------------------------------------------------------|---------------------------------------------------------------------|
| Content         | At the top                                             | Determines how tall the control should be                           |
| Height          |                                                        | Sets the angle that the control is turned                           |
| Rotation        |                                                        | You use this in your C# code to manipulate a specific control       |
| Fill            |                                                        | The color of the control                                            |
| x:Name          |                                                        | Use this when you want to change text displayed inside your control |

</template>
<template #vi>

| Thuộc tính XAML   | Vị trí trong cửa sổ Properties của IDE   | Chức năng                                                        |
|-----------------|--------------------------------------------------------|---------------------------------------------------------------------|
| Content         | Ở trên cùng                                             | Xác định điều khiển nên cao bao nhiêu                           |
| Height          |                                                        | Đặt góc xoay của điều khiển                                           |
| Rotation        |                                                        | Bạn dùng cái này trong mã C# để thao tác một điều khiển cụ thể       |
| Fill            |                                                        | Màu của điều khiển                                            |
| x:Name          |                                                        | Dùng khi bạn muốn đổi văn bản hiển thị bên trong điều khiển |

</template>
</Parallel>

<figure id="fig-01-055" data-figs="1.55">
  <img src="/figs-vi/ch01/fig-01-055.jpg" alt="Fig. 1.55" />
  <figcaption><strong>Fig. 1.55</strong> Figure from Chapter 1: Start building with C# — Congratulations-you've finished building the main page for your app!<br><strong>Hình 1.55</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Chúc mừng — bạn đã xây xong trang chính cho ứng dụng của mình!</figcaption>
</figure>

<h2><span class="hh-en">You've set the stage for the game</span> <span class="hh-vi">Bạn đã chuẩn bị xong sân khấu cho trò chơi</span></h2>

<Parallel>
<template #en>

Your page is now all set for coding. You set up the grid that will serve as the basis of your page, and you added controls that will make up the elements of the game.

Visual Studio gave you useful tools for laying out your page, but all it really did was help you create XAML code. You're the one in charge!

</template>
<template #vi>

Trang của bạn giờ đã sẵn sàng để viết code. Bạn đã thiết lập lưới làm nền tảng của trang và thêm các điều khiển tạo nên thành phần của trò chơi.

Visual Studio cung cấp công cụ hữu ích để bố cục trang, nhưng thực tế nó chỉ giúp bạn tạo mã XAML. Người làm chủ vẫn là bạn!

</template>
</Parallel>

<figure id="fig-01-056" data-figs="1.56">
  <img src="/figs-vi/ch01/fig-01-056.jpg" alt="Fig. 1.56" />
  <figcaption><strong>Fig. 1.56</strong> Figure from Chapter 1: Start building with C# — You've set the stage for the game<br><strong>Hình 1.56</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Bạn đã chuẩn bị xong sân khấu cho trò chơi</figcaption>
</figure>

<h2><span class="hh-en">What you'll do next</span> <span class="hh-vi">Việc bạn sẽ làm tiếp theo</span></h2>

<Parallel>
<template #en>

Now comes the fun part: adding the code that makes your game work. You'll do it in three stages: first you'll animate your enemies, then you'll let your player interact with the game, and finally you'll add polish to make the game look better.

</template>
<template #vi>

Giờ đến phần thú vị: thêm mã code làm trò chơi vận hành. Bạn sẽ làm qua ba giai đoạn: trước tiên tạo hoạt ảnh cho kẻ thù, rồi cho phép người chơi tương tác với trò chơi, và cuối cùng thêm các chi tiết hoàn thiện để trò chơi đẹp hơn.

</template>
</Parallel>

<figure id="fig-01-057" data-figs="1.57">
  <img src="/figs-vi/ch01/fig-01-057.jpg" alt="Fig. 1.57" />
  <figcaption><strong>Fig. 1.57</strong> Figure from Chapter 1: Start building with C# — What you'll do next<br><strong>Hình 1.57</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Việc bạn sẽ làm tiếp theo</figcaption>
</figure>

<Parallel>
<template #en>

To make the game work, you'll need the progress bar to count down, the human to move, and the game to end when the enemy gets him or time runs out.

The first thing you'll do is add C# code that causes enemies to shoot out across the play area every time you click the Start button.

A lot of programmers build their code in small increments, making sure one piece works before moving on to the next one. That's how you'll build the rest of this program. You'll start by creating a method called AddEnemy() that adds an animated enemy to the Canvas control. First you'll hook it up to the Start button so you can fill your page up with bouncing enemies. That will lay the groundwork to build out the rest of the game.

</template>
<template #vi>

Để trò chơi chạy, bạn cần thanh tiến trình đếm ngược, nhân vật di chuyển, và trò chơi kết thúc khi kẻ thù bắt được nhân vật hoặc hết giờ.

Việc đầu tiên là thêm mã C# khiến kẻ thù bắn ra khắp khu vực chơi mỗi khi bạn nhấn nút Start.

Nhiều lập trình viên xây code theo từng bước nhỏ, đảm bảo một phần chạy ổn trước khi sang phần kế. Bạn cũng sẽ làm vậy với phần còn lại của chương trình. Bạn sẽ bắt đầu bằng cách tạo một phương thức tên AddEnemy() để thêm một kẻ thù có hoạt ảnh vào điều khiển Canvas. Trước hết, gắn nó với nút Start để bạn có thể lấp đầy trang bằng những kẻ thù nảy nhót. Đó sẽ là nền tảng để xây dựng phần còn lại của trò chơi.

</template>
</Parallel>

<h2><span class="hh-en">...then you'll add the gameplay...</span> <span class="hh-vi">...rồi bạn sẽ thêm lối chơi...</span></h2>

<figure id="fig-01-058" data-figs="1.58">
  <img src="/figs-vi/ch01/fig-01-058.jpg" alt="Fig. 1.58" />
  <figcaption><strong>Fig. 1.58</strong> Figure from Chapter 1: Start building with C# — ...then you'll add the gameplay...<br><strong>Hình 1.58</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — ...rồi bạn sẽ thêm lối chơi...</figcaption>
</figure>

<Parallel>
<template #en>

You used a template to make the enemies look like red circles. Now you'll update the template to make them look like evil alien heads.

...and finally, you'll make it look good.

</template>
<template #vi>

Bạn đã dùng template để biến kẻ thù thành vòng tròn đỏ. Giờ bạn sẽ cập nhật template để chúng trông như đầu người ngoài hành tinh độc ác.

...và cuối cùng, bạn sẽ làm cho nó đẹp lên.

</template>
</Parallel>

<figure id="fig-01-059" data-figs="1.59">
  <img src="/figs-vi/ch01/fig-01-059.jpg" alt="Fig. 1.59" />
  <figcaption><strong>Fig. 1.59</strong> Figure from Chapter 1: Start building with C# — ...then you'll add the gameplay...<br><strong>Hình 1.59</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — ...rồi bạn sẽ thêm lối chơi...</figcaption>
</figure>

<h2><span class="hh-en">Add a method that does something</span> <span class="hh-vi">Thêm một phương thức làm được việc gì đó</span></h2>

<Parallel>
<template #en>

It's time to start writing some C# code, and the first thing you'll do is add a method-and the IDE can give you a great starting point by generating code.

When you're editing a page in the IDE, double-clicking on any of the controls on the page causes the IDE to automatically add code to your project. Make sure you've got the page designer showing in the IDE, and then double-click on the Start button. The IDE will add code to your project that gets run any time a user clicks on the button. You should see some code pop up that looks like this:

</template>
<template #vi>

Đến lúc bắt đầu viết một số mã C# rồi, và việc đầu tiên là thêm một phương thức — IDE có thể cho bạn điểm khởi đầu tuyệt vời bằng cách sinh code.

Khi bạn đang chỉnh sửa một trang trong IDE, nhấp đúp vào bất kỳ điều khiển nào trên trang sẽ khiến IDE tự động thêm code vào dự án. Hãy đảm bảo designer của trang đang hiển thị trong IDE, rồi nhấp đúp vào nút Start. IDE sẽ thêm vào dự án đoạn code được chạy bất cứ khi nào người dùng nhấn nút. Bạn sẽ thấy đoạn code hiện ra đại loại thế này:

</template>
</Parallel>

<figure id="fig-01-060" data-figs="1.60">
  <img src="/figs-vi/ch01/fig-01-060.jpg" alt="Fig. 1.60" />
  <figcaption><strong>Fig. 1.60</strong> Figure from Chapter 1: Start building with C# — Add a method that does something<br><strong>Hình 1.60</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Thêm một phương thức làm được việc gì đó</figcaption>
</figure>

<h2><span class="hh-en">Use the IDE to create your own method</span> <span class="hh-vi">Dùng IDE để tạo phương thức của riêng bạn</span></h2>

<figure id="fig-01-061" data-figs="1.61">
  <img src="/figs-vi/ch01/fig-01-061.jpg" alt="Fig. 1.61" />
  <figcaption><strong>Fig. 1.61</strong> Figure from Chapter 1: Start building with C# — Use the IDE to create your own method<br><strong>Hình 1.61</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Dùng IDE để tạo phương thức của riêng bạn</figcaption>
</figure>

<figure id="fig-01-062" data-figs="1.62">
  <img src="/figs-vi/ch01/fig-01-062.jpg" alt="Fig. 1.62" />
  <figcaption><strong>Fig. 1.62</strong> Figure from Chapter 1: Start building with C# — Use the IDE to create your own method<br><strong>Hình 1.62</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Dùng IDE để tạo phương thức của riêng bạn</figcaption>
</figure>

<Parallel>
<template #en>

The IDE also added this to the XAML. See if you can find it. You'll learn more about what this is in Chapter 2.

Notice the red squiggly line underneath the text you just typed? That's the IDE telling you that something's wrong. If you click on the squiggly line, a blue box appears, which is the IDE's way of telling you that it might be able to help you fix the error.

Hover over the blue box and click the icon that pops up. You'll see a box asking you to generate a method stub. What do you think will happen if you click it? Go ahead and click it to find out!

</template>
<template #vi>

IDE cũng thêm đoạn này vào XAML. Xem bạn có tìm được không. Bạn sẽ hiểu rõ hơn về nó ở Chương 2.

Chú ý đường gạch lượn sóng màu đỏ dưới đoạn văn bản bạn vừa gõ chứ? Đó là IDE báo có lỗi. Nếu nhấp vào đường gạch đó, một hộp màu xanh hiện ra — cách IDE báo rằng nó có thể giúp bạn sửa lỗi.

Rê chuột lên hộp xanh và nhấp vào biểu tượng hiện lên. Bạn sẽ thấy một hộp hỏi có muốn sinh khung phương thức (method stub) không. Bạn nghĩ gì sẽ xảy ra nếu nhấp vào đó? Cứ nhấp để xem nhé!

</template>
</Parallel>

<figure id="fig-01-063" data-figs="1.63">
  <img src="/figs-vi/ch01/fig-01-063.jpg" alt="Fig. 1.63" />
  <figcaption><strong>Fig. 1.63</strong> Figure from Chapter 1: Start building with C# — Use the IDE to create your own method<br><strong>Hình 1.63</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Dùng IDE để tạo phương thức của riêng bạn</figcaption>
</figure>

<h2><span class="hh-en">Fill in the code for your method</span> <span class="hh-vi">Điền code vào phương thức của bạn</span></h2>

<Parallel>
<template #en>

It's time to make your program do something, and you've got a good starting point. The IDE generated a method stub for you: the starting point for a method that you can fill in with code.

</template>
<template #vi>

Đến lúc làm cho chương trình của bạn làm được việc gì đó rồi, và bạn đã có một điểm khởi đầu tốt. IDE đã sinh cho bạn một method stub: điểm xuất phát của một phương thức mà bạn sẽ điền code vào.

</template>
</Parallel>

<Parallel>
<template #en>

Delete the contents of the method stub that the IDE generated for you.

C# code must be added exactly as you see it here.

It's really easy to throw off your code. When you're adding C# code to your program, the capitalization has to be exactly right, and make sure you get all of the parentheses, commas, and semicolons. If you miss one, your program won't work!

</template>
<template #vi>

Xóa nội dung của method stub mà IDE đã sinh cho bạn.

Phải thêm mã C# đúng y như những gì bạn thấy ở đây.

Rất dễ làm sai code. Khi thêm mã C# vào chương trình, viết hoa/thường phải chính xác tuyệt đối, và nhớ đủ mọi dấu ngoặc đơn, dấu phẩy và dấu chấm phẩy. Thiếu một cái là chương trình sẽ không chạy!

</template>
</Parallel>

<figure id="fig-01-064" data-figs="1.64">
  <img src="/figs-vi/ch01/fig-01-064.jpg" alt="Fig. 1.64" />
  <figcaption><strong>Fig. 1.64</strong> Figure from Chapter 1: Start building with C# — Fill in the code for your method<br><strong>Hình 1.64</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Điền code vào phương thức của bạn</figcaption>
</figure>

<figure id="fig-01-065" data-figs="1.65">
  <img src="/figs-vi/ch01/fig-01-065.jpg" alt="Fig. 1.65" />
  <figcaption><strong>Fig. 1.65</strong> Figure from Chapter 1: Start building with C# — Fill in the code for your method<br><strong>Hình 1.65</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Điền code vào phương thức của bạn</figcaption>
</figure>

<Parallel>
<template #en>

- Start adding code. Type the word Content into the method body. The IDE will pop up a window called an IntelliSense Window with suggestions. Choose ContentControl from the list. 2
- Finish adding the first line of code. You'll get another IntelliSense window after you type new. 3

</template>
<template #vi>

- Bắt đầu thêm code. Gõ từ Content vào thân phương thức. IDE sẽ bật lên một cửa sổ gọi là IntelliSense Window với các gợi ý. Chọn ContentControl từ danh sách. 2
- Hoàn thiện dòng code đầu tiên. Sau khi gõ new bạn sẽ lại thấy một cửa sổ IntelliSense khác. 3

</template>
</Parallel>

<figure id="fig-01-066" data-figs="1.66">
  <img src="/figs-vi/ch01/fig-01-066.jpg" alt="Fig. 1.66" />
  <figcaption><strong>Fig. 1.66</strong> Figure from Chapter 1: Start building with C# — Fill in the code for your method<br><strong>Hình 1.66</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Điền code vào phương thức của bạn</figcaption>
</figure>

```
This line creates a new ContentControl object. You'll learn about objects and the new keyword in Chapter 3, and reference variables like enemy in Chapter 4.
```

<Parallel>
<template #en>

- Before you fill in the AddEnemy() method, you'll need to add a line of code near the top of the file. Find the line that starts with public sealed partial class MainPage and add this line after the bracket ({): 4
- Finish adding the method. You'll see some squiggly red underlines. The ones under AnimateEnemy() will go away when you generate its method stub. 5

</template>
<template #vi>

- Trước khi điền vào phương thức AddEnemy(), bạn cần thêm một dòng code gần đầu tệp. Tìm dòng bắt đầu bằng public sealed partial class MainPage và thêm dòng này sau dấu ngoặc nhọn ({): 4
- Hoàn thiện phương thức. Bạn sẽ thấy vài đường gạch đỏ lượn sóng. Những đường dưới AnimateEnemy() sẽ biến mất khi bạn sinh method stub cho nó. 5

</template>
</Parallel>

```
This is called a field. You'll learn more about how it works in Chapter 4.
```

```
This line adds your new enemy control to a collection called Children. You'll learn about collections in Chapter 8. If you need to switch between the XAML and C# code, use the tabs at the top of the window.
```

<Parallel>
<template #en>

Do you see a squiggly underline under playArea? Go back to the XAML editor and sure you set the name of the Canvas control to playArea.

- Use the blue box and the button to generate a method stub for AnimateEnemy(), just like you did for AddEnemy(). This time it added four parameters called enemy, p1, p2, and p3. Edit the top line of the method to change the last three parameters. Change the parameter p1 to from, the parameter p2 to to, and the parameter p3 to propertyToAnimate. Then change any int types to double. 6

The IDE may generate the method stub with "int" types. Change them to "double". You'll learn about types in Chapter 4.

</template>
<template #vi>

Bạn có thấy đường gạch lượn sóng dưới playArea không? Quay lại trình soạn XAML và chắc chắn bạn đã đặt tên điều khiển Canvas là playArea.

- Dùng hộp xanh và nút để sinh method stub cho AnimateEnemy(), giống như bạn đã làm với AddEnemy(). Lần này nó thêm bốn tham số tên enemy, p1, p2 và p3. Sửa dòng đầu của phương thức để đổi ba tham số cuối. Đổi p1 thành from, p2 thành to, p3 thành propertyToAnimate. Rồi đổi mọi kiểu int thành double. 6

IDE có thể sinh method stub với kiểu "int". Hãy đổi thành "double". Bạn sẽ học về kiểu dữ liệu ở Chương 4.

</template>
</Parallel>

<figure id="fig-01-067" data-figs="1.67">
  <img src="/figs-vi/ch01/fig-01-067.jpg" alt="Fig. 1.67" />
  <figcaption><strong>Fig. 1.67</strong> Figure from Chapter 1: Start building with C# — Fill in the code for your method<br><strong>Hình 1.67</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Điền code vào phương thức của bạn</figcaption>
</figure>

<h2><span class="hh-en">Finish the method and run your program</span> <span class="hh-vi">Hoàn thiện phương thức và chạy chương trình</span></h2>

<Parallel>
<template #en>

Your program is almost ready to run! All you need to do is finish your AnimateEnemy() method. Don't panic if things don't quite work yet. You may have missed a comma or some parentheses-when you're programming, you need to be really careful about those things!

</template>
<template #vi>

Chương trình của bạn gần như sẵn sàng để chạy rồi! Việc còn lại là hoàn thiện phương thức AnimateEnemy(). Đừng hoảng nếu lúc này chưa chạy mượt. Có thể bạn thiếu một dấu phẩy hay vài dấu ngoặc — khi lập trình, bạn cần hết sức cẩn thận với những chi tiết đó!

</template>
</Parallel>

<Parallel>
<template #en>

- Add a using statement to the top of the file. Scroll all the way to the top of the file. The IDE generated several lines that start with using. Add one more to the bottom of the list: 1

</template>
<template #vi>

- Thêm một lệnh using vào đầu tệp. Cuộn lên tận đầu tệp. IDE đã sinh vài dòng bắt đầu bằng using. Thêm một dòng nữa vào cuối danh sách: 1

</template>
</Parallel>

```
Statements like these let you use code from .NET libraries that come with C#. You'll learn more about them in Chapter 2.
```

<figure id="fig-01-068" data-figs="1.68">
  <img src="/figs-vi/ch01/fig-01-068.jpg" alt="Fig. 1.68" />
  <figcaption><strong>Fig. 1.68</strong> Figure from Chapter 1: Start building with C# — Finish the method and run your program<br><strong>Hình 1.68</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Hoàn thiện phương thức và chạy chương trình</figcaption>
</figure>

<Parallel>
<template #en>

Still seeing red? The IDE helps you track down problems.

If you still have some of those red squiggly lines, don't worry! You probably just need to track down a typo or two. If you're still seeing squiggly red underlines, it just means you didn't type in some of the code correctly. We've tested this chapter with a lot of different people, and we didn't leave anything out. All of the code you need to get your program working is in these pages.

You'll need this line to make the next bit of code work. You can use the IntelliSense window to get it right-and don't forget the semicolon at the end.

This using statement lets you use animation code from the .NET Framework in your program to move the enemies on your screen.

</template>
<template #vi>

Vẫn thấy đỏ? IDE giúp bạn lần ra vấn đề.

Nếu vẫn còn mấy đường gạch đỏ lượn sóng, đừng lo! Nhiều khả năng bạn chỉ cần sửa một hai lỗi gõ nhầm. Cứ thấy gạch đỏ là do bạn chưa gõ đúng một phần code nào đó. Chúng tôi đã thử nghiệm chương này với rất nhiều người và không bỏ sót thứ gì. Toàn bộ code cần để chương trình chạy đều có trong những trang này.

Bạn cần dòng này để đoạn code tiếp theo hoạt động. Dùng cửa sổ IntelliSense để gõ đúng — và đừng quên dấu chấm phẩy ở cuối.

Lệnh using này cho phép bạn dùng mã hoạt ảnh từ .NET Framework trong chương trình để di chuyển kẻ thù trên màn hình.

</template>
</Parallel>

<Parallel>
<template #en>

- Add code that creates an enemy bouncing animation. You generated the method stub for the AnimateEnemy() method on the previous page. Now you'll add its code. It makes an enemy start bouncing across the screen.

You'll learn about object initializers like this in Chapter 4.

</template>
<template #vi>

- Thêm code tạo hoạt ảnh nảy cho kẻ thù. Bạn đã sinh method stub cho AnimateEnemy() ở trang trước. Giờ hãy điền code vào. Đoạn này khiến một kẻ thù bắt đầu nảy qua màn hình.

Bạn sẽ tìm hiểu về object initializer như thế này ở Chương 4.

</template>
</Parallel>

```
And you'll learn about animation in Chapter 16. This code makes the enemy you created move across playArea. If you change 4 and 6, you can make the enemies move slower or faster.
```

<Parallel>
<template #en>

- Look over your code. You shouldn't see any errors, and your Error List window should be empty. If not, double-click on the error in the Error List. The IDE will jump your cursor to the right place to help you track down the problem.

If you can't see the Error List window, choose Error List from the View menu to show it. You'll learn more about using the error window and debugging your code in Chapter 2.

- Start your program. 4

Find the button at the top of the IDE. This starts your program running.

</template>
<template #vi>

- Rà soát lại code. Bạn không được thấy lỗi nào, và cửa sổ Error List phải trống. Nếu không, nhấp đúp vào lỗi trong Error List. IDE sẽ đưa con trỏ tới đúng vị trí để giúp bạn lần ra vấn đề.

Nếu không thấy cửa sổ Error List, chọn Error List từ menu View để mở. Bạn sẽ tìm hiểu thêm về cửa sổ lỗi và gỡ lỗi code ở Chương 2.

- Khởi động chương trình. 4

Tìm nút ở đầu IDE. Nút này khởi động chương trình của bạn.

</template>
</Parallel>

<figure id="fig-01-069" data-figs="1.69">
  <img src="/figs-vi/ch01/fig-01-069.jpg" alt="Fig. 1.69" />
  <figcaption><strong>Fig. 1.69</strong> Figure from Chapter 1: Start building with C# — Finish the method and run your program<br><strong>Hình 1.69</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Hoàn thiện phương thức và chạy chương trình</figcaption>
</figure>

<Parallel>
<template #en>

Here's a hint: if you move too many windows around your IDE, you can always reset by choosing Reset Window Layout from the Window menu.

</template>
<template #vi>

Mẹo nhỏ: nếu bạn dời quá nhiều cửa sổ trong IDE, luôn có thể đặt lại bằng lệnh Reset Window Layout trong menu Window.

</template>
</Parallel>

<h2><span class="hh-en">Here's what you've done so far</span> <span class="hh-vi">Những gì bạn đã làm đến hiện tại</span></h2>

<Parallel>
<template #en>

Congratulations! You've built a program that actually does something. It's not quite a playable game, but it's definitely a start. Let's look back and see what you built.

Visual Studio can generate code for you, but you need to know what you want to build BEFORE you start building it. It won't do that for you!

</template>
<template #vi>

Chúc mừng! Bạn đã xây dựng được một chương trình thực sự làm được việc gì đó. Nó chưa hẳn là trò chơi có thể chơi, nhưng chắc chắn là một khởi đầu tuyệt vời. Cùng nhìn lại những gì bạn đã xây.

Visual Studio có thể sinh code cho bạn, nhưng bạn cần biết mình muốn xây CÁI GÌ TRƯỚC KHI bắt đầu xây. IDE không làm thay bạn chuyện đó!

</template>
</Parallel>

<figure id="fig-01-070" data-figs="1.70">
  <img src="/figs-vi/ch01/fig-01-070.jpg" alt="Fig. 1.70" />
  <figcaption><strong>Fig. 1.70</strong> Figure from Chapter 1: Start building with C# — Here's what you've done so far<br><strong>Hình 1.70</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Những gì bạn đã làm đến hiện tại</figcaption>
</figure>

<figure id="fig-01-071" data-figs="1.71">
  <img src="/figs-vi/ch01/fig-01-071.jpg" alt="Fig. 1.71" />
  <figcaption><strong>Fig. 1.71</strong> Figure from Chapter 1: Start building with C# — Here's what you've done so far<br><strong>Hình 1.71</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Những gì bạn đã làm đến hiện tại</figcaption>
</figure>

<h2><span class="hh-en">Add timers to manage the gameplay</span> <span class="hh-vi">Thêm bộ hẹn giờ để quản lý lối chơi</span></h2>

<Parallel>
<template #en>

Let's build on that great start by adding working gameplay elements. This game adds more and more enemies, and the progress bar slowly fills up while the player drags the human to the target. You'll use timers to manage both of those things. contains the code for a class called MainPage.

The MainPage.Xaml.cs file you've been editing

- You'll learn about classes in Chapter 3.
- Add more lines to the top of your C# code. 1

Go up to the top of the file where you added that Random line. Add three more lines:

</template>
<template #vi>

Hãy phát triển từ khởi đầu tuyệt vời đó bằng cách thêm các yếu tố lối chơi hoạt động được. Trò chơi này liên tục thêm kẻ thù, và thanh tiến trình từ từ đầy lên trong khi người chơi kéo nhân vật tới đích. Bạn sẽ dùng bộ hẹn giờ để quản lý cả hai việc đó. contains the code for a class called MainPage.

Tệp MainPage.Xaml.cs bạn đang chỉnh sửa

- Bạn sẽ học về lớp (class) ở Chương 3.
- Thêm thêm vài dòng vào đầu mã C#. 1

Lên đầu tệp, đến chỗ bạn thêm dòng Random. Thêm ba dòng nữa:

</template>
</Parallel>

```
Add these three lines and you'll learn about
```

<Parallel>
<template #en>

below the one you added before. These are fields, them in Chapter 4.

Timers "tick" every time interval by calling methods over and over again. You'll use one timer to add enemies every few seconds, and the other to end the game when time expires.

- Add a method for one of your timers. 2

</template>
<template #vi>

ngay dưới dòng bạn thêm trước đó. Đây là các trường (field), chúng ta sẽ học kỹ ở Chương 4.

Bộ hẹn giờ "tick" (đánh dấu) sau mỗi khoảng thời gian bằng cách gọi đi gọi lại một phương thức. Bạn sẽ dùng một bộ hẹn giờ để thêm kẻ thù mỗi vài giây, và bộ còn lại để kết thúc trò chơi khi hết giờ.

- Thêm một phương thức cho một trong các bộ hẹn giờ. 2

</template>
</Parallel>

<figure id="fig-01-072" data-figs="1.72">
  <img src="/figs-vi/ch01/fig-01-072.jpg" alt="Fig. 1.72" />
  <figcaption><strong>Fig. 1.72</strong> Figure from Chapter 1: Start building with C# — Add timers to manage the gameplay<br><strong>Hình 1.72</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Thêm bộ hẹn giờ để quản lý lối chơi</figcaption>
</figure>

```
Find this code that the IDE generated:
```

<Parallel>
<template #en>

Put your cursor right after the semicolon, hit Enter two times, and type enemyTimer. (including the period). As soon as you type the dot, an IntelliSense window will pop up. Choose Tick from the IntelliSense window and type the following text. As soon as you enter += the IDE pops up a box:

Press the Tab key. The IDE will pop up another box:

Press Tab one more time. Here's the code the IDE generated for you:

</template>
<template #vi>

Đặt con trỏ ngay sau dấu chấm phẩy, nhấn Enter hai lần rồi gõ enemyTimer. (kể cả dấu chấm). Ngay khi bạn gõ dấu chấm, cửa sổ IntelliSense sẽ bật lên. Chọn Tick từ cửa sổ IntelliSense và gõ đoạn văn bản sau. Ngay khi bạn gõ +=, IDE bật lên một hộp:

Nhấn phím Tab. IDE sẽ bật lên một hộp khác:

Nhấn Tab thêm một lần nữa. Đây là code IDE vừa sinh cho bạn:

</template>
</Parallel>

```
The IDE generated a method for you called an event handler. You'll learn about event handlers in Chapter 15.
```

<Parallel>
<template #en>

It's normal to add parentheses () when writing about a method.

</template>
<template #vi>

Khi viết về một phương thức, việc thêm dấu ngoặc đơn () là bình thường.

</template>
</Parallel>

<h2><span class="hh-en">Finish the MainPage() method. 3</span> <span class="hh-vi">Hoàn thiện phương thức MainPage(). 3</span></h2>

<Parallel>
<template #en>

You'll add another Tick event handler for the other timer, and you'll add two more lines of code. Here's what your finished MainPage() method and the two methods the IDE generated for you should look like:

</template>
<template #vi>

Bạn sẽ thêm một trình xử lý sự kiện Tick khác cho bộ hẹn giờ còn lại, cùng hai dòng code nữa. Đây là dạng phương thức MainPage() hoàn chỉnh và hai phương thức IDE sinh cho bạn:

</template>
</Parallel>

<h2><span class="hh-en">Add the EndTheGame() method. 4</span> <span class="hh-vi">Thêm phương thức EndTheGame(). 4</span></h2>

<Parallel>
<template #en>

Go to the new targetTimer\_Tick() method, delete the line that the IDE generated, and add the following code. The IntelliSense window might not seem quite right:

Did the IDE keep trying to capitalize the P in progressBar?

That's because there was no lowercase-P progressBar, and the closest match it could find was the type of the control.

</template>
<template #vi>

Vào phương thức targetTimer_Tick() mới, xóa dòng IDE sinh rồi thêm đoạn code sau. Cửa sổ IntelliSense có thể trông hơi lạ:

IDE có cứ cố viết hoa chữ P trong progressBar đúng không?

Đó là vì chưa có biến progressBar nào bắt đầu bằng chữ p thường, và kết quả khớp gần nhất nó tìm được là tên kiểu của điều khiển.

</template>
</Parallel>

<figure id="fig-01-073" data-figs="1.73">
  <img src="/figs-vi/ch01/fig-01-073.jpg" alt="Fig. 1.73" />
  <figcaption><strong>Fig. 1.73</strong> Figure from Chapter 1: Start building with C# — Add the EndTheGame() method. 4<br><strong>Hình 1.73</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Thêm phương thức EndTheGame(). 4</figcaption>
</figure>

<Parallel>
<template #en>

If you closed the Designer tab that had the XAML code, double-click on MainPage. xaml in the Solution Explorer window to bring it up.

Notice how progressBar has an error? That's OK. We did this on purpose (and we're not even sorry about it!) to show you what it looks like when you try to use a control that doesn't have a name, or has a typo in the name. Go back to the XAML code (it's in the other tab in the IDE), find the ProgressBar control that you added to the bottom row, and change its name to progressBar.

Next, go back to the code window and generate a method stub for EndTheGame(), just like you did a few pages ago for AddEnemy(). Here's the code for the new method:

If gameOverText comes up as an error, it means you didn't set the name of the "Game Over" TextBlock. Go back and do it now.

This method ends the game by stopping the timers, making the Start button visible again, and adding the GAME OVER text to the play area.

</template>
<template #vi>

Nếu bạn đã đóng tab Designer chứa mã XAML, nhấp đúp vào MainPage. xaml trong cửa sổ Solution Explorer để mở lại.

Chú ý progressBar đang bị lỗi đỏ? Không sao cả. Chúng tôi cố tình làm vậy (và chẳng xin lỗi chút nào!) để bạn thấy trông như thế nào khi dùng một điều khiển chưa có tên, hoặc tên bị gõ sai. Quay lại mã XAML (nằm ở tab khác trong IDE), tìm điều khiển ProgressBar bạn thêm vào hàng dưới và đổi tên thành progressBar.

Tiếp theo, quay lại cửa sổ code và sinh method stub cho EndTheGame(), giống như bạn đã làm vài trang trước với AddEnemy(). Đây là code của phương thức mới:

Nếu gameOverText hiện lỗi, nghĩa là bạn chưa đặt tên cho TextBlock "Game Over". Quay lại và làm ngay nhé.

Phương thức này kết thúc trò chơi bằng cách dừng các bộ hẹn giờ, hiện lại nút Start, và thêm dòng chữ GAME OVER vào khu vực chơi.

</template>
</Parallel>

<figure id="fig-01-074" data-figs="1.74">
  <img src="/figs-vi/ch01/fig-01-074.jpg" alt="Fig. 1.74" />
  <figcaption><strong>Fig. 1.74</strong> Figure from Chapter 1: Start building with C# — Add the EndTheGame() method. 4<br><strong>Hình 1.74</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Thêm phương thức EndTheGame(). 4</figcaption>
</figure>

<Parallel>
<template #en>

Right now your Start button adds bouncing enemies to the play area. What do you think you'll need to do to make it start the game instead?

</template>
<template #vi>

Hiện tại nút Start của bạn chỉ thêm kẻ thù nảy nhót vào khu vực chơi. Bạn nghĩ cần làm gì để nó bắt đầu trò chơi thay thế?

</template>
</Parallel>

```
The IDE generated these lines as placeholders when you pressed Tab to add the Tick event handlers. You'll replace them with code that gets run every time the timers tick. Try changing these numbers once your game is finished. How does that change the gameplay?
```

<h2><span class="hh-en">Make the Start button work</span> <span class="hh-vi">Làm nút Start hoạt động</span></h2>

<Parallel>
<template #en>

Remember how you made the Start button fire circles into the Canvas? Now you'll fix it so it actually starts the game.

</template>
<template #vi>

Nhớ cách bạn làm nút Start bắn các vòng tròn vào Canvas chứ? Giờ hãy sửa để nó thực sự bắt đầu trò chơi.

</template>
</Parallel>

<h2><span class="hh-en">Make the Start button start the game. 1</span> <span class="hh-vi">Để nút Start bắt đầu trò chơi. 1</span></h2>

```
Find the code you added earlier to make the Start button add an enemy. Change it so it looks like this: When you change this line, you make the Start button start the game instead of just adding
```

```
an enemy to the playArea Canvas.
```

<h2><span class="hh-en">Add the StartGame() method. 2</span> <span class="hh-vi">Thêm phương thức StartGame(). 2</span></h2>

<Parallel>
<template #en>

Generate a method stub for the StartGame() method. Here's the code to fill into the stub method that the IDE added:

</template>
<template #vi>

Sinh method stub cho phương thức StartGame(). Đây là code cần điền vào phương thức IDE vừa thêm:

</template>
</Parallel>

```
Did you forget to set the names of the target Rectangle or the human StackPanel? You can look a few pages back to make sure you set the right names for all of the controls. You'll learn about IsHitTestVisible in Chapter 15.
```

<h2><span class="hh-en">Make the enemy timer add the enemies. 3</span> <span class="hh-vi">Để bộ hẹn giờ kẻ thù thêm kẻ thù. 3</span></h2>

<Parallel>
<template #en>

Find the enemyTimer\_Tick() method that the IDE added for you and replace its contents with this:

</template>
<template #vi>

Tìm phương thức enemyTimer_Tick() mà IDE đã thêm và thay nội dung bằng đoạn này:

</template>
</Parallel>

<figure id="fig-01-075" data-figs="1.75">
  <img src="/figs-vi/ch01/fig-01-075.jpg" alt="Fig. 1.75" />
  <figcaption><strong>Fig. 1.75</strong> Figure from Chapter 1: Start building with C# — Make the enemy timer add the enemies. 3<br><strong>Hình 1.75</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Để bộ hẹn giờ kẻ thù thêm kẻ thù. 3</figcaption>
</figure>

<Parallel>
<template #en>

We're giving you a lot of code to type in.

By the end of the book, you'll know what all of this code does-in fact, you'll be able to write code just like it on your own.

For now, your job is to make sure you enter each line accurately, and to follow the instructions exactly. This will get you used to entering code, and will help give you a feel for the ins and outs of the IDE.

If you get stuck, you can download working versions of MainPage.xaml and MainPage.Xaml.cs or copy and paste XAML or C# code for each individual method: http://www.headfirstlabs.com/hfcsharp.

</template>
<template #vi>

Chúng tôi đang đưa cho bạn khá nhiều code để gõ.

Đến cuối cuốn sách, bạn sẽ hiểu toàn bộ đoạn code này làm gì — thậm chí có thể tự viết được đoạn tương tự. 

Còn bây giờ, nhiệm vụ của bạn là gõ từng dòng thật chính xác và làm đúng theo hướng dẫn. Điều này giúp bạn làm quen với việc nhập code và cảm nhận những ngóc ngách của IDE.

Nếu bị kẹt, bạn có thể tải các phiên bản chạy được của MainPage.xaml và MainPage.Xaml.cs, hoặc sao chép dán mã XAML/C# cho từng phương thức tại: http://www.headfirstlabs.com/hfcsharp.

</template>
</Parallel>

<figure id="fig-01-076" data-figs="1.76">
  <img src="/figs-vi/ch01/fig-01-076.jpg" alt="Fig. 1.76" />
  <figcaption><strong>Fig. 1.76</strong> Figure from Chapter 1: Start building with C# — Make the enemy timer add the enemies. 3<br><strong>Hình 1.76</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Để bộ hẹn giờ kẻ thù thêm kẻ thù. 3</figcaption>
</figure>

<Parallel>
<template #en>

Once you're used to working with code, you'll be good at spotting those missing parentheses, semicolons, etc.

Are you seeing errors in the Error List window that don't make sense? One misplaced comma or semicolon can cause two, three, four, or more errors to show up. Don't waste your time trying to track down every typo! Just go to the Head First Labs web page-we made it really easy for you to copy and paste all of the code in this program.

</template>
<template #vi>

Khi đã quen làm việc với code, bạn sẽ dễ dàng nhận ra những dấu ngoặc hay dấu chấm phẩy bị thiếu.

Có thấy lỗi trong Error List mà chẳng hiểu đầu đuôi không? Một dấu phẩy hoặc chấm phẩy đặt sai chỗ có thể gây ra hai, ba, bốn thậm chí nhiều lỗi hơn. Đừng tốn công lần từng lỗi gõ nhầm! Chỉ cần vào trang Head First Labs — chúng tôi đã chuẩn bị sẵn để bạn sao chép dán toàn bộ code của chương trình này.

</template>
</Parallel>

<figure id="fig-01-077" data-figs="1.77">
  <img src="/figs-vi/ch01/fig-01-077.jpg" alt="Fig. 1.77" />
  <figcaption><strong>Fig. 1.77</strong> Figure from Chapter 1: Start building with C# — Make the enemy timer add the enemies. 3<br><strong>Hình 1.77</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Để bộ hẹn giờ kẻ thù thêm kẻ thù. 3</figcaption>
</figure>

<h2><span class="hh-en">Add code to make your controls interact with the player</span> <span class="hh-vi">Thêm code để điều khiển tương tác với người chơi</span></h2>

<Parallel>
<template #en>

You've got a human that the player needs to drag to the target, and a target that has to sense when the human's been dragged to it. It's time to add code to make those things work.

</template>
<template #vi>

Bạn đã có nhân vật cần người chơi kéo tới đích, và một đích cần nhận biết khi nhân vật được kéo tới. Đến lúc thêm code để làm những thứ đó hoạt động rồi.

</template>
</Parallel>

<Parallel>
<template #en>

Make sure you switch back to the IDE and stop the app before you make more changes to the code.

Go to the XAML designer and use the Document Outline window to select human (remember, it's the StackPanel that contains a Circle and a Rectangle). Then go to the Properties window and press the button to switch it to show event handlers. Find the PointerPressed row and double-click in the empty box.

</template>
<template #vi>

Nhớ chuyển về IDE và dừng ứng dụng trước khi sửa tiếp code.

Vào XAML designer, dùng cửa sổ Document Outline để chọn human (nhớ đó là StackPanel chứa một Circle và một Rectangle). Rồi vào cửa sổ Properties và nhấn nút chuyển sang hiển thị trình xử lý sự kiện. Tìm dòng PointerPressed và nhấp đúp vào ô trống.

</template>
</Parallel>

<figure id="fig-01-078" data-figs="1.78">
  <img src="/figs-vi/ch01/fig-01-078.jpg" alt="Fig. 1.78" />
  <figcaption><strong>Fig. 1.78</strong> Figure from Chapter 1: Start building with C# — Add code to make your controls interact with the player<br><strong>Hình 1.78</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Thêm code để điều khiển tương tác với người chơi</figcaption>
</figure>

<Parallel>
<template #en>

You'll learn more about the event handlers in the Properties window in Chapter 4.

The Document Outline may have collapsed [Grid], playArea, and other lines. If it did, just expand them to find the human control.

Now go back and check out what the IDE added to your XAML for the StackPanel:

It also generated a method stub for you. Right-click on human\_PointerPressed in the XAML and choose "Navigate to Event Handler" to jump straight to the C# code:

</template>
<template #vi>

Bạn sẽ tìm hiểu thêm về trình xử lý sự kiện trong cửa sổ Properties ở Chương 4.

Document Outline có thể đã thu gọn [Grid], playArea và các dòng khác. Nếu vậy, chỉ cần mở rộng để tìm điều khiển human.

Giờ quay lại xem IDE đã thêm gì vào XAML cho StackPanel:

IDE cũng sinh cho bạn một method stub. Nhấp chuột phải vào human_PointerPressed trong XAML và chọn "Navigate to Event Handler" để nhảy thẳng tới mã C#:

</template>
</Parallel>

<Parallel>
<template #en>

If you go back to the designer and see that the IDE filled in the name of the new event handler method. You'll be adding more event handler methods the same way.

</template>
<template #vi>

Nếu quay lại designer, bạn sẽ thấy IDE đã điền tên phương thức xử lý sự kiện mới. Bạn sẽ thêm thêm các trình xử lý sự kiện khác theo cách tương tự.

</template>
</Parallel>

```
Fill in the C# code: click on the StackPanel again, you'll You can use these buttons to switch between showing properties and event handlers in the Properites window.
```

<Parallel>
<template #en>

Make sure you add the right event handler! You added a PointerPressed event handler to the human, but now you're adding a PointerEntered event handler to the target.

- Use the Document Outline window to select the Rectangle named target, then use the event handlers view of the Properties window to add a PointerEntered event handler. Here's the code for the method: 3

When the Properties window is in the mode where it displays event handlers, doubleclicking on an empty event handler box causes the IDE to add

</template>
<template #vi>

Đảm bảo thêm đúng trình xử lý sự kiện! Bạn đã thêm PointerPressed cho human, giờ sẽ thêm PointerEntered cho target.

- Dùng cửa sổ Document Outline để chọn Rectangle tên target, rồi dùng chế độ sự kiện của cửa sổ Properties để thêm trình xử lý PointerEntered. Đây là code của phương thức: 3

Khi cửa sổ Properties ở chế độ hiển thị trình xử lý sự kiện, nhấp đúp vào ô trống sẽ khiến IDE thêm

</template>
</Parallel>

<figure id="fig-01-079" data-figs="1.79">
  <img src="/figs-vi/ch01/fig-01-079.jpg" alt="Fig. 1.79" />
  <figcaption><strong>Fig. 1.79</strong> Figure from Chapter 1: Start building with C# — Add code to make your controls interact with the player<br><strong>Hình 1.79</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Thêm code để điều khiển tương tác với người chơi</figcaption>
</figure>

```
You'll need to switch your Properties window back to show properties instead of event handlers. a method stub for it.
```

<Parallel>
<template #en>

- Now you'll add two more event handlers, this time to the playArea Canvas control. You'll need to find the right [Grid] in the Document Outline (there are two of them-use the child grid that's indented under the main grid for the page) and set its name to grid. Then you can add these event handlers to playArea: 4

</template>
<template #vi>

- Giờ bạn sẽ thêm hai trình xử lý sự kiện nữa, lần này cho điều khiển Canvas playArea. Bạn cần tìm đúng [Grid] trong Document Outline (có hai cái — dùng grid con được thụt lề bên dưới grid chính của trang) và đặt tên là grid. Rồi bạn có thể thêm các trình xử lý này cho playArea: 4

</template>
</Parallel>

```
That's a lot of parentheses! Be really careful and get them right. These two vertical bars are a logical operator. You'll learn about them in Chapter 2. Make sure you put the right code in the correct event handler! Don't accidentally swap them. You can make the game more or less sensitive by changing these 3s to a lower or higher number.
```

<h2><span class="hh-en">Dragging humans onto enemies ends the game</span> <span class="hh-vi">Kéo nhân vật vào kẻ thù sẽ kết thúc trò chơi</span></h2>

<Parallel>
<template #en>

When the player drags the human into an enemy, the game should end. Let's add the code to do that. Go to your AddEnemy() method and add one more line of code to the end. Use the IntelliSense window to fill in enemyPointer.PointerEntered from the list:

</template>
<template #vi>

Khi người chơi kéo nhân vật vào kẻ thù, trò chơi nên kết thúc. Hãy thêm code để làm vậy. Vào phương thức AddEnemy() và thêm một dòng code nữa ở cuối. Dùng cửa sổ IntelliSense để điền enemyPointer.PointerEntered từ danh sách:

</template>
</Parallel>

```
Here's the last line of your AddEnemy() method. Put your cursor at the end of the line and hit Enter to add the new line of code. Start typing this line of code. As soon as you enter the dot, an IntelliSense window will pop up. Keep typing "Pointer" to jump down to the entries in the list that start with "Pointer..."
```

<Parallel>
<template #en>

Choose PointerEntered from the list. (If you choose the wrong one, don't worry-just backspace over it to delete everything past the dot. Then enter the dot again to bring up the IntelliSense window.)

Next, add an event handler, just like you did before. Type += and then press Tab:

</template>
<template #vi>

Chọn PointerEntered từ danh sách. (Nếu chọn nhầm, đừng lo — chỉ cần nhấn Backspace xóa mọi thứ sau dấu chấm. Rồi gõ lại dấu chấm để mở cửa sổ IntelliSense.)

Tiếp theo, thêm một trình xử lý sự kiện, giống như trước. Gõ += rồi nhấn Tab:

</template>
</Parallel>

```
You'll learn all about how event handlers like this work in Chapter 15.
```

<Parallel>
<template #en>

Then press Tab again to generate the stub for your event handler:

Now you can go to the new method that the IDE generated for you and fill in the code:

</template>
<template #vi>

Rồi nhấn Tab lần nữa để sinh stub cho trình xử lý:

Giờ bạn vào phương thức mới IDE vừa sinh và điền code vào:

</template>
</Parallel>

<h2><span class="hh-en">Your game is now playable</span> <span class="hh-vi">Trò chơi của bạn đã có thể chơi được</span></h2>

<Parallel>
<template #en>

Run your game-it's almost done! When you click the Start button, your play area is cleared of any enemies, and only the human and target remain. You have to get the human to the target before the progress bar fills up. Simple at first, but it gets harder as the screen fills with dangerous alien enemies!

</template>
<template #vi>

Chạy trò chơi đi — gần xong rồi! Khi bạn nhấn nút Start, khu vực chơi được dọn sạch kẻ thù, chỉ còn nhân vật và đích. Bạn phải đưa nhân vật tới đích trước khi thanh tiến trình đầy. Ban đầu thì dễ, nhưng sẽ khó dần khi màn hình đầy kẻ thù ngoài hành tinh nguy hiểm!

</template>
</Parallel>

<h2><span class="hh-en">Drag the human to safety!</span> <span class="hh-vi">Kéo nhân vật đến nơi an toàn!</span></h2>

<figure id="fig-01-080" data-figs="1.80">
  <img src="/figs-vi/ch01/fig-01-080.jpg" alt="Fig. 1.80" />
  <figcaption><strong>Fig. 1.80</strong> Figure from Chapter 1: Start building with C# — Drag the human to safety!<br><strong>Hình 1.80</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Kéo nhân vật đến nơi an toàn!</figcaption>
</figure>

<Parallel>
<template #en>

The aliens only spend their time patrolling for moving humans, so the game only ends if you drag a human onto an enemy. Once you release the human, he's temporarily safe from aliens.

</template>
<template #vi>

Bọn ngoài hành tinh chỉ tuần tra tìm nhân vật đang di chuyển, nên trò chơi chỉ kết thúc khi bạn kéo nhân vật đè lên một kẻ thù. Một khi bạn buông nhân vật ra, cậu ấy tạm thời an toàn trước bọn ngoài hành tinh.

</template>
</Parallel>

<h2><span class="hh-en">Get him to the target before time's up...</span> <span class="hh-vi">Đưa cậu ấy tới đích trước khi hết giờ...</span></h2>

<Parallel>
<template #en>

Look through the code and find where you set the IsHitTestVisible property on the human. When it's on, the human intercepts the PointerEntered event because the human's StackPanel control is sitting between the enemy and the pointer.

</template>
<template #vi>

Hãy lục trong code và tìm chỗ bạn đặt thuộc tính IsHitTestVisible trên nhân vật. Khi nó bật, nhân vật chặn sự kiện PointerEntered vì StackPanel của nhân vật nằm giữa kẻ thù và con trỏ.

</template>
</Parallel>

<h2><span class="hh-en">...but drag too fast, and you'll lose your human!</span> <span class="hh-vi">...nhưng kéo quá nhanh thì bạn sẽ mất nhân vật!</span></h2>

<figure id="fig-01-081" data-figs="1.81">
  <img src="/figs-vi/ch01/fig-01-081.jpg" alt="Fig. 1.81" />
  <figcaption><strong>Fig. 1.81</strong> Figure from Chapter 1: Start building with C# — ...but drag too fast, and you'll lose your human!<br><strong>Hình 1.81</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — ...nhưng kéo quá nhanh thì bạn sẽ mất nhân vật!</figcaption>
</figure>

<h2><span class="hh-en">Make your enemies look like aliens</span> <span class="hh-vi">Biến kẻ thù thành người ngoài hành tinh</span></h2>

<Parallel>
<template #en>

Red circles aren't exactly menacing. Luckily, you used a template. All you need to do is update it.

</template>
<template #vi>

Vòng tròn đỏ chẳng đáng sợ lắm. May mắn là bạn đã dùng template. Việc cần làm chỉ là cập nhật nó.

</template>
</Parallel>

<Parallel>
<template #en>

Go to the Document Outline, right-click on the ContentControl, choose Edit Template, and then Edit Current to edit the template. You'll see the template in the XAML window. Edit the XAML code for the ellipse to set the width to 75 and the fill to Gray. Then add to add a black outline, and reset its vertical and horizontal alignments. Here's what it should look like (you can delete any additional properties that may have inadvertently been added while you worked on it):

</template>
<template #vi>

Vào Document Outline, nhấp chuột phải vào ContentControl, chọn Edit Template rồi Edit Current để chỉnh template. Bạn sẽ thấy template trong cửa sổ XAML. Sửa mã XAML của ellipse để đặt width thành 75 và fill thành Gray. Rồi thêm viền đen và đặt lại căn chỉnh dọc, ngang. Nó sẽ trông như thế này (bạn có thể xóa các thuộc tính dư bị thêm lỡ tay trong lúc làm):

</template>
</Parallel>

<h2><span class="hh-en">Seeing events instead of properties?</span> <span class="hh-vi">Thấy sự kiện thay vì thuộc tính?</span></h2>

<Parallel>
<template #en>

You can toggle the Properties window

</template>
<template #vi>

Bạn có thể bật/tắt cửa sổ Properties

</template>
</Parallel>

<figure id="fig-01-082" data-figs="1.82">
  <img src="/figs-vi/ch01/fig-01-082.jpg" alt="Fig. 1.82" />
  <figcaption><strong>Fig. 1.82</strong> Figure from Chapter 1: Start building with C# — Seeing events instead of properties?<br><strong>Hình 1.82</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Thấy sự kiện thay vì thuộc tính?</figcaption>
</figure>

<figure id="fig-01-083" data-figs="1.83">
  <img src="/figs-vi/ch01/fig-01-083.jpg" alt="Fig. 1.83" />
  <figcaption><strong>Fig. 1.83</strong> Figure from Chapter 1: Start building with C# — Seeing events instead of properties?<br><strong>Hình 1.83</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Thấy sự kiện thay vì thuộc tính?</figcaption>
</figure>

<Parallel>
<template #en>

between displaying properties or events for the selected control by clicking the wrench or lightning bolt icons.

Drag another Ellipse control out of the toolbox on top of the existing ellipse. Change its Fill to black, set its width to 25, and its height to 35. Set the alignment and margins like this:

</template>
<template #vi>

giữa hiển thị thuộc tính hay sự kiện của điều khiển đang chọn bằng cách nhấp biểu tượng cờ lê hoặc tia sét. / Kéo thêm một điều khiển Ellipse từ toolbox chồng lên ellipse hiện có. Đổi Fill thành đen, đặt width 25, height 35. Đặt căn chỉnh và margin như sau:

</template>
</Parallel>

<figure id="fig-01-084" data-figs="1.84">
  <img src="/figs-vi/ch01/fig-01-084.jpg" alt="Fig. 1.84" />
  <figcaption><strong>Fig. 1.84</strong> Figure from Chapter 1: Start building with C# — Seeing events instead of properties?<br><strong>Hình 1.84</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Thấy sự kiện thay vì thuộc tính?</figcaption>
</figure>

<Parallel>
<template #en>

You can also "eyeball" it (excuse the pun) by using the mouse or arrow keys to drag the ellipse into place. Try using Copy and Paste in the Edit menu to copy the ellipse and paste another one on top of it.

Use the button in the Transforms section of the Properties window to add a Skew transform:

</template>
<template #vi>

Bạn cũng có thể "ước lượng" (xin lỗi vì chơi chữ) bằng chuột hoặc phím mũi tên để kéo ellipse vào vị trí. Thử dùng Copy và Paste trong menu Edit để sao chép ellipse rồi dán thêm một cái chồng lên nó. / Dùng nút trong phần Transforms của cửa sổ Properties để thêm biến đổi Skew:

</template>
</Parallel>

<figure id="fig-01-085" data-figs="1.85">
  <img src="/figs-vi/ch01/fig-01-085.jpg" alt="Fig. 1.85" />
  <figcaption><strong>Fig. 1.85</strong> Figure from Chapter 1: Start building with C# — Seeing events instead of properties?<br><strong>Hình 1.85</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Thấy sự kiện thay vì thuộc tính?</figcaption>
</figure>

<Parallel>
<template #en>

Drag one more Ellipse control out of the toolbox on top of the existing ellipse. Change its fill to Black, set its width to 25, and set its height to 35. Set the alignment and margins like this:

Now your enemies look a lot more like human-eating aliens.

</template>
<template #vi>

Kéo thêm một điều khiển Ellipse nữa từ toolbox chồng lên ellipse hiện có. Đổi fill thành Black, đặt width 25, height 35. Đặt căn chỉnh và margin như sau: / Giờ kẻ thù của bạn đã trông giống người ngoài hành tinh ăn thịt người hơn hẳn.

</template>
</Parallel>

<figure id="fig-01-086" data-figs="1.86">
  <img src="/figs-vi/ch01/fig-01-086.jpg" alt="Fig. 1.86" />
  <figcaption><strong>Fig. 1.86</strong> Figure from Chapter 1: Start building with C# — Seeing events instead of properties?<br><strong>Hình 1.86</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Thấy sự kiện thay vì thuộc tính?</figcaption>
</figure>

<figure id="fig-01-087" data-figs="1.87">
  <img src="/figs-vi/ch01/fig-01-087.jpg" alt="Fig. 1.87" />
  <figcaption><strong>Fig. 1.87</strong> Figure from Chapter 1: Start building with C# — Seeing events instead of properties?<br><strong>Hình 1.87</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Thấy sự kiện thay vì thuộc tính?</figcaption>
</figure>

<h2><span class="hh-en">Add a splash screen and a tile</span> <span class="hh-vi">Thêm màn hình khởi động và ô Xếp</span></h2>

<Parallel>
<template #en>

That big X that appears when you start your program is a splash screen. And when you go back to the Windows Start page, there it is again in the tile. Let's change these things.

</template>
<template #vi>

Chữ X lớn xuất hiện lúc khởi động chương trình là màn hình splash screen. Và khi bạn về trang Start của Windows, nó lại xuất hiện trong ô xếp (tile). Hãy thay đổi mấy thứ này.

</template>
</Parallel>

<figure id="fig-01-088" data-figs="1.88">
  <img src="/figs-vi/ch01/fig-01-088.jpg" alt="Fig. 1.88" />
  <figcaption><strong>Fig. 1.88</strong> Figure from Chapter 1: Start building with C# — Add a splash screen and a tile<br><strong>Hình 1.88</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Thêm màn hình khởi động và ô Xếp</figcaption>
</figure>

<Parallel>
<template #en>

Don't feel like making your own splash screen or logos? You can download ours: http://www.headfirstlabs.com/hfcsharp Expand the folder in the Solution Explorer window and you'll see four files. Double-click each of them to edit them in Paint. Edit SplashScreen.png to create a splash screen that's displayed when the game starts. Logo.png and SmallLogo.png are displayed in the Start screen. And when your app is displayed in the search results (or in the Windows Store!), it displays StoreLogo.png.

</template>
<template #vi>

Không muốn tự làm splash screen hay logo? Bạn có thể tải của chúng tôi: http://www.headfirstlabs.com/hfcsharp Mở rộng thư mục trong cửa sổ Solution Explorer và bạn sẽ thấy bốn tệp. Nhấp đúp từng tệp để chỉnh trong Paint. Sửa SplashScreen.png để tạo màn hình khởi động hiển thị lúc bắt đầu trò chơi. Logo.png và SmallLogo.png hiển thị trên màn hình Start. Còn khi ứng dụng xuất hiện trong kết quả tìm kiếm (hoặc trong Windows Store!), nó dùng StoreLogo.png.

</template>
</Parallel>

<figure id="fig-01-089" data-figs="1.89">
  <img src="/figs-vi/ch01/fig-01-089.jpg" alt="Fig. 1.89" />
  <figcaption><strong>Fig. 1.89</strong> Figure from Chapter 1: Start building with C# — Add a splash screen and a tile<br><strong>Hình 1.89</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Thêm màn hình khởi động và ô Xếp</figcaption>
</figure>

```
Here's the updated XAML for the new enemy template that you created. There's just One more thing you need to do...
```

<Parallel>
<template #en>

See if you can get creative and change the way the human, target, play area, and enemies look.

</template>
<template #vi>

Xem bạn có thể sáng tạo và thay đổi diện mạo của nhân vật, đích, khu vực chơi và kẻ thù không.

</template>
</Parallel>

```
Play your game! And don't forget to step back and really
```

<Parallel>
<template #en>

appreciate what you built. Good job!

</template>
<template #vi>

hãy trân trọng những gì bạn đã xây. Làm tốt lắm!

</template>
</Parallel>

```
you are here 4 47
```

<h2><span class="hh-en">Publish your app</span> <span class="hh-vi">Xuất bản ứng dụng của bạn</span></h2>

<Parallel>
<template #en>

You should be pretty pleased with your app! Now it's time to deploy it. When you publish your app to the Windows Store, you make it available to millions of potential users. The IDE can help guide you through the steps to publish your app to the Windows Store.

Here's what it takes to get your app out there:

- 1 Open a Windows Store

</template>
<template #vi>

Bạn hẳn phải khá hài lòng với ứng dụng của mình! Giờ là lúc triển khai nó. Khi xuất bản ứng dụng lên Windows Store, bạn mang nó đến với hàng triệu người dùng tiềm năng. IDE có thể hướng dẫn bạn từng bước đưa ứng dụng lên Windows Store.

Đây là những việc cần làm:

- 1 Mở tài khoản nhà phát triển Windows Store

</template>
</Parallel>

<figure id="fig-01-090" data-figs="1.90">
  <img src="/figs-vi/ch01/fig-01-090.jpg" alt="Fig. 1.90" />
  <figcaption><strong>Fig. 1.90</strong> Figure from Chapter 1: Start building with C# — Publish your app<br><strong>Hình 1.90</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Xuất bản ứng dụng của bạn</figcaption>
</figure>

<figure id="fig-01-091" data-figs="1.91">
  <img src="/figs-vi/ch01/fig-01-091.jpg" alt="Fig. 1.91" />
  <figcaption><strong>Fig. 1.91</strong> Figure from Chapter 1: Start building with C# — Publish your app<br><strong>Hình 1.91</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Xuất bản ứng dụng của bạn</figcaption>
</figure>

<Parallel>
<template #en>

developer account.

- 2 Choose your app's name, set an age rating, write a description, and choose a business model to determine if your app is free, ad-supported, or has a price.
- 3 Test your app using the Windows App Certification Kit
- to identify and fix any problems.
- 4 Submit your app to the Store! Once it's accepted, millions of people around the world can find and download it.

</template>
<template #vi>

developer account.

- 2 Chọn tên ứng dụng, đặt xếp hạng độ tuổi, viết mô tả và chọn mô hình kinh doanh để xác định ứng dụng miễn phí, có quảng cáo hay thu phí.
- 3 Kiểm tra ứng dụng bằng Windows App Certification Kit / để phát hiện và sửa mọi vấn đề.
- 4 Gửi ứng dụng lên Store! Sau khi được duyệt, hàng triệu người trên thế giới có thể tìm và tải về.

</template>
</Parallel>

<figure id="fig-01-092" data-figs="1.92">
  <img src="/figs-vi/ch01/fig-01-092.jpg" alt="Fig. 1.92" />
  <figcaption><strong>Fig. 1.92</strong> Figure from Chapter 1: Start building with C# — Publish your app<br><strong>Hình 1.92</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Xuất bản ứng dụng của bạn</figcaption>
</figure>

<figure id="fig-01-093" data-figs="1.93">
  <img src="/figs-vi/ch01/fig-01-093.jpg" alt="Fig. 1.93" />
  <figcaption><strong>Fig. 1.93</strong> Figure from Chapter 1: Start building with C# — Publish your app<br><strong>Hình 1.93</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Xuất bản ứng dụng của bạn</figcaption>
</figure>

<figure id="fig-01-094" data-figs="1.94">
  <img src="/figs-vi/ch01/fig-01-094.jpg" alt="Fig. 1.94" />
  <figcaption><strong>Fig. 1.94</strong> Figure from Chapter 1: Start building with C# — Publish your app<br><strong>Hình 1.94</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Xuất bản ứng dụng của bạn</figcaption>
</figure>

<figure id="fig-01-095" data-figs="1.95">
  <img src="/figs-vi/ch01/fig-01-095.jpg" alt="Fig. 1.95" />
  <figcaption><strong>Fig. 1.95</strong> Figure from Chapter 1: Start building with C# — Publish your app<br><strong>Hình 1.95</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Xuất bản ứng dụng của bạn</figcaption>
</figure>

<Parallel>
<template #en>

The Store menu in the IDE has all of the tools you need to publish your app.

Throughout the book we'll show you where to find more information from MSDN, the Microsoft Developer Network. This is a really valuable resource that helps you keep expanding your knowledge.

</template>
<template #vi>

Menu Store trong IDE chứa mọi công cụ bạn cần để xuất bản ứng dụng.

Xuyên suốt cuốn sách, chúng tôi sẽ chỉ bạn nơi tìm thêm thông tin từ MSDN (Microsoft Developer Network). Đây là nguồn tài nguyên rất giá trị giúp bạn tiếp tục mở rộng kiến thức.

</template>
</Parallel>

<figure id="fig-01-096" data-figs="1.96">
  <img src="/figs-vi/ch01/fig-01-096.jpg" alt="Fig. 1.96" />
  <figcaption><strong>Fig. 1.96</strong> Figure from Chapter 1: Start building with C# — Publish your app<br><strong>Hình 1.96</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Xuất bản ứng dụng của bạn</figcaption>
</figure>

<Parallel>
<template #en>

In some editions of Visual Studio, the Windows Store options appear under the Project menu instead of having their own top-level Store menu.

You can learn more about how to publish apps to the Windows Store here: http://msdn.microsoft.com/en-us/library/windows/apps/jj657972.aspx

</template>
<template #vi>

Trong một số phiên bản Visual Studio, tùy chọn Windows Store nằm dưới menu Project thay vì có menu Store riêng ở thanh trên cùng.

Bạn có thể tìm hiểu thêm cách xuất bản ứng dụng lên Windows Store tại: http://msdn.microsoft.com/en-us/library/windows/apps/jj657972.aspx

</template>
</Parallel>

<h2><span class="hh-en">Use the Remote Debugger to sideload your app</span> <span class="hh-vi">Dùng Trình gỡ lỗi từ xa để cài đặt ứng dụng</span></h2>

<Parallel>
<template #en>

Sometimes you want to run your app on a remote machine without publishing it to the Windows Store. When you install your app on a machine without going through the Windows Store it's called sideloading, and one of the easiest ways to do it is to install the Visual Studio Remote Debugger on another computer.

Here's how to get your app loaded using the Remote Debugger:

- ≥ ≥ Make sure the remote machine is running Windows 8.
- ≥ ≥ Go to the Microsoft Download Center (http://www.microsoft.com/en-hk/download/default.aspx) on the remote machine and search for "Remote Tools for Visual Studio 2012."
- ≥ ≥ Download the installer for your machine's architecture (x86, x64, ARM) and run it to install the remote tools.

</template>
<template #vi>

Đôi khi bạn muốn chạy ứng dụng trên máy từ xa mà không xuất bản lên Windows Store. Khi cài ứng dụng lên một máy bỏ qua Windows Store, người ta gọi là sideload, và một trong những cách dễ nhất là cài Visual Studio Remote Debugger trên máy tính khác.

Cách nạp ứng dụng bằng Remote Debugger:

- ≥ ≥ Đảm bảo máy từ xa đang chạy Windows 8.
- ≥ ≥ Vào Microsoft Download Center (http://www.microsoft.com/en-hk/download/default.aspx) trên máy từ xa và tìm "Remote Tools for Visual Studio 2012."
- ≥ ≥ Tải bộ cài phù hợp kiến trúc máy (x86, x64, ARM) và chạy để cài công cụ từ xa.

</template>
</Parallel>

<Parallel>
<template #en>

- ≥ ≥ Go to the Start page and launch the Remote Debugger.
- ≥ ≥ If your computer's network configuration needs to change, it may pop up a wizard to help with that. Once it's running, you'll see the Visual Studio Remote Debugging Monitor window:
- ≥ ≥ Your remote computer is now running the Visual Studio Remote Debugging Monitor and waiting for incoming connections from Visual Studio on your development machine.

</template>
<template #vi>

- ≥ ≥ Vào trang Start và khởi chạy Remote Debugger.
- ≥ ≥ Nếu cấu hình mạng cần thay đổi, nó có thể bật một trình hướng dẫn để hỗ trợ. Khi chạy xong, bạn sẽ thấy cửa sổ Visual Studio Remote Debugging Monitor:
- ≥ ≥ Máy từ xa giờ đang chạy Visual Studio Remote Debugging Monitor và chờ kết nối từ Visual Studio trên máy phát triển của bạn.

</template>
</Parallel>

<figure id="fig-01-097" data-figs="1.97">
  <img src="/figs-vi/ch01/fig-01-097.jpg" alt="Fig. 1.97" />
  <figcaption><strong>Fig. 1.97</strong> Figure from Chapter 1: Start building with C# — Use the Remote Debugger to sideload your app<br><strong>Hình 1.97</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Dùng Trình gỡ lỗi từ xa để cài đặt ứng dụng</figcaption>
</figure>

<figure id="fig-01-098" data-figs="1.98">
  <img src="/figs-vi/ch01/fig-01-098.jpg" alt="Fig. 1.98" />
  <figcaption><strong>Fig. 1.98</strong> Figure from Chapter 1: Start building with C# — Use the Remote Debugger to sideload your app<br><strong>Hình 1.98</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Dùng Trình gỡ lỗi từ xa để cài đặt ứng dụng</figcaption>
</figure>

<figure id="fig-01-099" data-figs="1.99">
  <img src="/figs-vi/ch01/fig-01-099.jpg" alt="Fig. 1.99" />
  <figcaption><strong>Fig. 1.99</strong> Figure from Chapter 1: Start building with C# — Use the Remote Debugger to sideload your app<br><strong>Hình 1.99</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Dùng Trình gỡ lỗi từ xa để cài đặt ứng dụng</figcaption>
</figure>

<Parallel>
<template #en>

If you have an odd network setup, you may have trouble running the remote debugger. This MDSN page can help you get it set up: http://msdn.microsoft.com/en-us/library/vstudio/bt727f1t.aspx Flip to get your app up and running on the remote computer!

</template>
<template #vi>

Nếu mạng của bạn thiết lập lạ, có thể gặp khó khi chạy trình gỡ lỗi từ xa. Trang MDSN này có thể giúp: http://msdn.microsoft.com/en-us/library/vstudio/bt727f1t.aspx Lật trang để đưa ứng dụng chạy trên máy từ xa nhé!

</template>
</Parallel>

<figure id="fig-01-100" data-figs="1.100">
  <img src="/figs-vi/ch01/fig-01-100.jpg" alt="Fig. 1.100" />
  <figcaption><strong>Fig. 1.100</strong> Figure from Chapter 1: Start building with C# — Use the Remote Debugger to sideload your app<br><strong>Hình 1.100</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Dùng Trình gỡ lỗi từ xa để cài đặt ứng dụng</figcaption>
</figure>

<h2><span class="hh-en">Start remote debugging</span> <span class="hh-vi">Bắt đầu gỡ lỗi từ xa</span></h2>

<Parallel>
<template #en>

Once you've got a remote computer running the remote debugging monitor, you can launch the app from Visual Studio to install and run it. This will automatically sideload your app on the computer, and you'll be able to run it again from the Start page any time you want.

</template>
<template #vi>

Khi đã có máy từ xa chạy remote debugging monitor, bạn có thể khởi chạy ứng dụng từ Visual Studio để cài và chạy nó. Thao tác này tự động sideload ứng dụng lên máy, và sau đó bạn có thể chạy lại từ trang Start bất cứ lúc nào.

</template>
</Parallel>

<h2><span class="hh-en">Choose "Remote Machine" from the Debug drop-down.</span> <span class="hh-vi">Chọn "Remote Machine" từ danh sách thả xuống Debug.</span></h2>

<Parallel>
<template #en>

You can use the Debug drop-down to tell the IDE to run your program on a remote machine. Take a close look at the button you've been using to run your program-you'll see a drop-down ( ). Click it to show the drop-down and choose Remote Machine:

</template>
<template #vi>

Bạn có thể dùng danh sách thả xuống Debug để bảo IDE chạy chương trình trên máy từ xa. Nhìn kỹ nút bạn vẫn dùng để chạy chương trình — bạn sẽ thấy một mũi tên thả xuống ( ). Nhấp để mở và chọn Remote Machine:

</template>
</Parallel>

<figure id="fig-01-101" data-figs="1.101">
  <img src="/figs-vi/ch01/fig-01-101.jpg" alt="Fig. 1.101" />
  <figcaption><strong>Fig. 1.101</strong> Figure from Chapter 1: Start building with C# — Choose "Remote Machine" from the Debug drop-down.<br><strong>Hình 1.101</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Chọn "Remote Machine" từ danh sách thả xuống Debug.</figcaption>
</figure>

<Parallel>
<template #en>

Don't forget to change this back to Simulator when you're ready to move on to the next chapter! You'll be writing a bunch of programs, and you'll need this button to run them.

</template>
<template #vi>

Đừng quên đổi lại thành Simulator khi sang chương tiếp theo! Bạn sẽ viết nhiều chương trình, và cần nút này để chạy chúng.

</template>
</Parallel>

<h2><span class="hh-en">Run your program on the remote machine. 2</span> <span class="hh-vi">Chạy chương trình trên máy từ xa. 2</span></h2>

<Parallel>
<template #en>

Now run your program by clicking the button. The IDE will pop up a window asking for the machine to run on. If it doesn't detect it in your subnet, you can enter the machine name manually:

</template>
<template #vi>

Giờ chạy chương trình bằng cách nhấn nút . IDE sẽ bật cửa sổ hỏi máy cần chạy trên đó. Nếu không tự phát hiện trong mạng con, bạn có thể nhập tên máy thủ công:

</template>
</Parallel>

<figure id="fig-01-102" data-figs="1.102">
  <img src="/figs-vi/ch01/fig-01-102.jpg" alt="Fig. 1.102" />
  <figcaption><strong>Fig. 1.102</strong> Figure from Chapter 1: Start building with C# — Run your program on the remote machine. 2<br><strong>Hình 1.102</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Chạy chương trình trên máy từ xa. 2</figcaption>
</figure>

<Parallel>
<template #en>

If you need to change the machine in the future, you can do it in the project settings. Right-click on the project name in the Solution Explorer and choose Properties, then choose the tab. If you clear the field and restart the remote debugger, the Remote Debugger Connections window will pop up again.

</template>
<template #vi>

Nếu sau này cần đổi máy, bạn có thể làm trong thiết lập dự án. Nhấp chuột phải vào tên dự án trong Solution Explorer và chọn Properties, rồi chọn tab. Nếu xóa trống ô và khởi động lại remote debugger, cửa sổ Remote Debugger Connections sẽ hiện lại.

</template>
</Parallel>

<h2><span class="hh-en">Enter your credentials. 3</span> <span class="hh-vi">Nhập thông tin đăng nhập. 3</span></h2>

<Parallel>
<template #en>

You'll be prompted to enter the username and password of the user on the remote machine. You can turn off authentication in the Remote Debugging Monitor if you want to avoid this (but that's not a great idea, because then anyone can run programs on your machine remotely!).

</template>
<template #vi>

Bạn sẽ được yêu cầu nhập tên người dùng và mật khẩu của tài khoản trên máy từ xa. Có thể tắt xác thực trong Remote Debugging Monitor nếu muốn tránh bước này (nhưng không nên, vì khi đó bất ai cũng có thể chạy chương trình từ xa trên máy bạn!).

</template>
</Parallel>

<h2><span class="hh-en">Get your developer license. 4</span> <span class="hh-vi">Lấy giấy phép nhà phát triển. 4</span></h2>

<Parallel>
<template #en>

You already obtained a free developer license from Microsoft when you installed Visual Studio. You need that license in order to sideload apps onto a machine. Luckily, the Remote Debugging Monitor will pop up a wizard to get it automatically.

</template>
<template #vi>

Bạn đã lấy giấy phép nhà phát triển miễn phí từ Microsoft khi cài Visual Studio. Bạn cần giấy phép đó để sideload ứng dụng lên máy. May mắn là Remote Debugging Monitor sẽ tự bật trình hướng dẫn để lấy giấy phép này.

</template>
</Parallel>

<figure id="fig-01-103" data-figs="1.103">
  <img src="/figs-vi/ch01/fig-01-103.jpg" alt="Fig. 1.103" />
  <figcaption><strong>Fig. 1.103</strong> Figure from Chapter 1: Start building with C# — Get your developer license. 4<br><strong>Hình 1.103</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Lấy giấy phép nhà phát triển. 4</figcaption>
</figure>

<figure id="fig-01-104" data-figs="1.104">
  <img src="/figs-vi/ch01/fig-01-104.jpg" alt="Fig. 1.104" />
  <figcaption><strong>Fig. 1.104</strong> Figure from Chapter 1: Start building with C# — Get your developer license. 4<br><strong>Hình 1.104</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Lấy giấy phép nhà phát triển. 4</figcaption>
</figure>

<h2><span class="hh-en">Now...save some humans! 5</span> <span class="hh-vi">Giờ thì... cứu một số con người đi! 5</span></h2>

<Parallel>
<template #en>

Once you get through that setup, your program will start running on the remote machine. Since it's sideloaded, if you want to run it again you can just run it from the Windows Start page. Congratulations, you've built your first Windows Store app and loaded it onto another computer!

</template>
<template #vi>

Sau khi hoàn tất thiết lập, chương trình của bạn sẽ bắt đầu chạy trên máy từ xa. Vì được sideload, nếu muốn chạy lại bạn chỉ cần mở từ trang Start của Windows. Chúc mừng, bạn đã xây dựng ứng dụng Windows Store đầu tiên và nạp nó lên một máy tính khác!

</template>
</Parallel>

<figure id="fig-01-105" data-figs="1.105">
  <img src="/figs-vi/ch01/fig-01-105.jpg" alt="Fig. 1.105" />
  <figcaption><strong>Fig. 1.105</strong> Figure from Chapter 1: Start building with C# — Now...save some humans! 5<br><strong>Hình 1.105</strong> Hình từ Chương 1: Bắt đầu xây dựng với C# — Giờ thì... cứu một số con người đi! 5</figcaption>
</figure>
