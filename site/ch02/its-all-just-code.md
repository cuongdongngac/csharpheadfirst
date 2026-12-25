---
title: "Chapter 2: It's all just code"
description: "Chương 2: Tất cả chỉ là mã lệnh"
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 1: Bắt đầu xây dựng với C#</span><span class=\"nav-en\">Chapter 1: Start building with C#</span></span>"
  link: "/ch01/start-building"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 3: Đối tượng và Định hướng</span><span class=\"nav-en\">Chapter 3: Objects: Get Oriented</span></span>"
  link: "/ch03/objects-get-oriented"
---

<h1><span class="hh-en">Chapter 2: It&#x27;s all just code</span> <span class="hh-vi">Chương 2: Tất cả chỉ là mã lệnh</span></h1>

<h2><span class="hh-en">it's all just code 2</span> <span class="hh-vi">tất cả chỉ là mã lệnh 2</span></h2>

<h2><span class="hh-en">Under the hood</span> <span class="hh-vi">Bên dưới lớp vỏ</span></h2>

<figure id="fig-02-001" data-figs="2.1">
  <img src="/figs-vi/ch02/fig-02-001.jpg" alt="Fig. 2.1" />
  <figcaption><strong>Fig. 2.1</strong> Figure from Chapter 2: It's all just code — Under the hood<br><strong>Hình 2.1</strong> Hình từ Chapter 2: It's all just code — Bên dưới lớp vỏ</figcaption>
</figure>

<h2><span class="hh-en">You're a programmer, not just an IDE user.</span> <span class="hh-vi">Bạn là lập trình viên, không chỉ là người dùng IDE.</span></h2>

<Parallel>
<template #en>

You can get a lot of work done using the IDE. But there's only so far it can take you. Sure, there are a lot of repetitive tasks that you do when you build an application. And the IDE is great at doing those things for you. But working with the IDE is only the beginning. You can get your programs to do so much more-and writing C# code is how you do it. Once you get the hang of coding, there's nothing your programs can't do.

</template>
<template #vi>

Bạn có thể làm được rất nhiều việc với IDE. Nhưng nó chỉ đưa bạn đến một mức nhất định. Đúng là khi xây dựng ứng dụng có nhiều tác vụ lặp đi lặp lại, và IDE rất giỏi làm những việc đó thay bạn. Nhưng làm việc với IDE chỉ mới là khởi đầu. Bạn có thể khiến chương trình làm được nhiều hơn thế — và viết mã C# chính là cách để làm điều đó. Một khi bạn quen với việc viết code, chẳng có gì mà chương trình của bạn không làm được.

</template>
</Parallel>

<h2><span class="hh-en">When you're doing this…</span> <span class="hh-vi">Khi bạn làm việc này…</span></h2>

<Parallel>
<template #en>

The IDE is a powerful tool-but that's all it is, a tool for you to use. Every time you change your project or drag and drop something in the IDE, it creates code automatically. It's really good at writing boilerplate code, or code that can be reused easily without requiring much customization.

Let's look at what the IDE does in a typical application development, when you're…

- Creating a Windows Store project 1

</template>
<template #vi>

IDE là một công cụ mạnh mẽ — nhưng nó chỉ là công cụ để bạn sử dụng. Mỗi khi bạn thay đổi dự án hoặc kéo thả thứ gì đó trong IDE, nó tự động tạo ra code. IDE rất giỏi viết code mẫu (boilerplate), tức code có thể tái sử dụng dễ dàng mà không cần chỉnh sửa nhiều.

Cùng xem IDE làm gì trong một quy trình phát triển ứng dụng điển hình, khi bạn…

- Tạo một dự án Windows Store 1

</template>
</Parallel>

<Parallel>
<template #en>

There are several kinds of applications the IDE lets you build. We'll be concentrating on Windows Store applications for now-you'll learn about other kinds of applications in the next chapter.

In Chapter 1, you created a blank Windows Store projectthat told the IDE to create an empty page and add it to your new project.

</template>
<template #vi>

IDE cho phép bạn xây dựng nhiều loại ứng dụng. Hiện chúng ta sẽ tập trung vào ứng dụng Windows Store — bạn sẽ học các loại khác ở chương sau.

Trong Chương 1, bạn đã tạo một dự án Windows Store trống, làm IDE tạo một trang trống và thêm vào dự án mới.

</template>
</Parallel>

<h2><span class="hh-en">Dragging a control out of the toolbox and onto your page, and then double-clicking it Controls are how you make things happen in your page. 2</span> <span class="hh-vi">Kéo một điều khiển từ toolbox thả lên trang, rồi nhấp đúp vào nó Điều khiển là cách bạn làm mọi thứ xảy ra trên trang. 2</span></h2>

<Parallel>
<template #en>

In this chapter, we'll use Button controls to explore various parts of the C# language.

- Setting a property on your page 3

The Properties window in the IDE is a really powerful tool that you can use to change attributes of just about everything in your program: all visual and functional properties for the controls on your page, and even options on your project itself.

The Properties window in the IDE is a really easy way to edit a specific chunk of XAML code in MainPage.xaml automatically, and it can save you time. Use the Alt-Enter shortcut to open the Properties window if it's closed.

All of these tasks have to do with standard actions and boilerplate code. Those are the things the IDE is great for helping with.

</template>
<template #vi>

Trong chương này, chúng ta sẽ dùng điều khiển Button để khám phá nhiều phần của ngôn ngữ C#.

- Đặt thuộc tính cho trang của bạn 3

Cửa sổ Properties trong IDE là công cụ rất mạnh để thay đổi thuộc tính của gần như mọi thứ trong chương trình: mọi thuộc tính hiển thị và chức năng của điều khiển trên trang, thậm chí cả tùy chọn của chính dự án.

Cửa sổ Properties là cách rất dễ để chỉnh sửa tự động một đoạn XAML cụ thể trong MainPage.xaml, giúp bạn tiết kiệm thời gian. Dùng phím tắt Alt-Enter để mở Properties nếu nó đang đóng.

Tất cả những tác vụ này đều liên quan đến thao tác chuẩn và code mẫu. Đó là những việc IDE làm rất tốt.

</template>
</Parallel>

<figure id="fig-02-002" data-figs="2.2">
  <img src="/figs-vi/ch02/fig-02-002.jpg" alt="Fig. 2.2" />
  <figcaption><strong>Fig. 2.2</strong> Figure from Chapter 2: It's all just code — Dragging a control out of the toolbox and onto your page, and then double-clicking it Controls are how you...<br><strong>Hình 2.2</strong> Hình từ Chapter 2: It's all just code — Kéo một điều khiển từ toolbox thả lên trang, rồi nhấp đúp vào nó Điều khiển là cách bạn làm mọi thứ xảy ra trên trang. 2</figcaption>
</figure>

<figure id="fig-02-003" data-figs="2.3">
  <img src="/figs-vi/ch02/fig-02-003.jpg" alt="Fig. 2.3" />
  <figcaption><strong>Fig. 2.3</strong> Figure from Chapter 2: It's all just code — Dragging a control out of the toolbox and onto your page, and then double-clicking it Controls are how you...<br><strong>Hình 2.3</strong> Hình từ Chapter 2: It's all just code — Kéo một điều khiển từ toolbox thả lên trang, rồi nhấp đúp vào nó Điều khiển là cách bạn làm mọi thứ xảy ra trên trang. 2</figcaption>
</figure>

<figure id="fig-02-004" data-figs="2.4">
  <img src="/figs-vi/ch02/fig-02-004.jpg" alt="Fig. 2.4" />
  <figcaption><strong>Fig. 2.4</strong> Figure from Chapter 2: It's all just code — Dragging a control out of the toolbox and onto your page, and then double-clicking it Controls are how you...<br><strong>Hình 2.4</strong> Hình từ Chapter 2: It's all just code — Kéo một điều khiển từ toolbox thả lên trang, rồi nhấp đúp vào nó Điều khiển là cách bạn làm mọi thứ xảy ra trên trang. 2</figcaption>
</figure>

<figure id="fig-02-005" data-figs="2.5">
  <img src="/figs-vi/ch02/fig-02-005.jpg" alt="Fig. 2.5" />
  <figcaption><strong>Fig. 2.5</strong> Figure from Chapter 2: It's all just code — Dragging a control out of the toolbox and onto your page, and then double-clicking it Controls are how you...<br><strong>Hình 2.5</strong> Hình từ Chapter 2: It's all just code — Kéo một điều khiển từ toolbox thả lên trang, rồi nhấp đúp vào nó Điều khiển là cách bạn làm mọi thứ xảy ra trên trang. 2</figcaption>
</figure>

<h2><span class="hh-en">…the IDE does this</span> <span class="hh-vi">…IDE làm việc này</span></h2>

<figure id="fig-02-006" data-figs="2.6">
  <img src="/figs-vi/ch02/fig-02-006.jpg" alt="Fig. 2.6" />
  <figcaption><strong>Fig. 2.6</strong> Figure from Chapter 2: It's all just code — …the IDE does this<br><strong>Hình 2.6</strong> Hình từ Chapter 2: It's all just code — …IDE làm việc này</figcaption>
</figure>

<h2><span class="hh-en">Where programs come from</span> <span class="hh-vi">Chương trình từ đâu mà ra</span></h2>

<Parallel>
<template #en>

A C# program may start out as statements in a bunch of files, but it ends up as a program running in your computer. Here's how it gets there.

</template>
<template #vi>

Một chương trình C# có thể bắt đầu là các lệnh rải rác trong nhiều tệp, nhưng cuối cùng trở thành một chương trình đang chạy trên máy tính bạn. Đây là quá trình để đi tới đó.

</template>
</Parallel>

<h2><span class="hh-en">Every program starts out as source code files</span> <span class="hh-vi">Mọi chương trình đều bắt đầu từ các tệp mã nguồn</span></h2>

<Parallel>
<template #en>

You've already seen how to edit a program, and how the IDE saves your program to files in a folder. Those files are your program-you can copy them to a new folder and open them up, and everything will be there: pages, resources, code, and anything else you added to your project.

You can think of the IDE as a kind of fancy file editor. It automatically does the indenting for you, changes the colors of the keywords, matches up brackets for you, and even suggests what words might come next. But in the end, all the IDE does is edit the files that contain your program.

The IDE bundles all of the files for your program into a solution by creating a solution (.sln) file and a folder that contains all of the other files for the program. The solution file has a list of the project files (which end in .csproj) in the solution, and the project files contain lists of all the other files associated with the program. In this book, you'll be building solutions that only have one project in them, but you can easily add other projects to your solution using the IDE's Solution Explorer.

</template>
<template #vi>

Bạn đã thấy cách sửa chương trình và cách IDE lưu chương trình vào các tệp trong một thư mục. Những tệp đó chính là chương trình của bạn — bạn có thể chép sang thư mục khác, mở ra, và mọi thứ vẫn ở đó: trang, tài nguyên, code và mọi thứ bạn thêm vào dự án.

Bạn có thể xem IDE như một trình soạn tệp hơi "sành điệu" hơn. Nó tự thụt lề, đổi màu từ khóa, ghép cặp dấu ngoặc, thậm chí gợi ý từ tiếp theo. Nhưng cuối cùng, tất cả những gì IDE làm vẫn là sửa các tệp chứa chương trình của bạn.

IDE gom toàn bộ tệp của chương trình thành một solution bằng cách tạo tệp solution (.sln) và một thư mục chứa các tệp còn lại. Tệp solution liệt kê các tệp dự án (kết thúc bằng .csproj) trong solution, và các tệp dự án lại liệt kê mọi tệp khác thuộc chương trình. Trong cuốn sách này, bạn sẽ xây solution chỉ có một dự án, nhưng có thể dễ dàng thêm dự án khác qua Solution Explorer.

</template>
</Parallel>

<h2><span class="hh-en">Build the program to create an executable</span> <span class="hh-vi">Build chương trình để tạo tệp thực thi</span></h2>

<Parallel>
<template #en>

When you select Build Solution from the Build menu, the IDE compiles your program. It does this by running the compiler, which is a tool that reads your program's source code and turns it into an executable. The executable is a file on your disk that ends in .exe-that's the actual program that Windows runs. When you build the program, it creates the executable inside the bin folder, which is inside the project folder. When you publish your solution, it copies the executable (and any other files necessary) into into a package that can be uploaded to the Windows Store or sideloaded.

When you select Start Debugging from the Debug menu, the IDE compiles your program and runs the executable. It's got some more advanced tools for debugging your program, which just means running it and being able to pause (or "break") it so you can figure out what's going on.

There's no reason you couldn't build your programs in Notepad, but it'd be a lot more time-consuming.

</template>
<template #vi>

Khi chọn Build Solution từ menu Build, IDE biên dịch chương trình của bạn. IDE làm việc này bằng cách chạy trình biên dịch (compiler) — công cụ đọc mã nguồn và chuyển nó thành tệp thực thi. Tệp thực thi là một tệp trên đĩa kết thúc bằng .exe — chính là chương trình mà Windows chạy. Khi build, IDE tạo tệp thực thi bên trong thư mục bin, nằm trong thư mục dự án. Khi bạn publish solution, IDE chép tệp thực thi (cùng các tệp cần thiết khác) vào một gói có thể tải lên Windows Store hoặc cài sideload.

Khi chọn Start Debugging từ menu Debug, IDE biên dịch rồi chạy tệp thực thi. IDE có thêm công cụ nâng cao để gỡ lỗi, tức là chạy chương trình và có thể tạm dừng ("break") để bạn tìm hiểu chuyện gì đang xảy ra.

Chẳng có lý do gì bạn không thể viết chương trình bằng Notepad, nhưng cách đó tốn nhiều thời gian hơn hẳn.

</template>
</Parallel>

<figure id="fig-02-007" data-figs="2.7">
  <img src="/figs-vi/ch02/fig-02-007.jpg" alt="Fig. 2.7" />
  <figcaption><strong>Fig. 2.7</strong> Figure from Chapter 2: It's all just code — Build the program to create an executable<br><strong>Hình 2.7</strong> Hình từ Chapter 2: It's all just code — Build chương trình để tạo tệp thực thi</figcaption>
</figure>

<figure id="fig-02-008" data-figs="2.8">
  <img src="/figs-vi/ch02/fig-02-008.jpg" alt="Fig. 2.8" />
  <figcaption><strong>Fig. 2.8</strong> Figure from Chapter 2: It's all just code — Build the program to create an executable<br><strong>Hình 2.8</strong> Hình từ Chapter 2: It's all just code — Build chương trình để tạo tệp thực thi</figcaption>
</figure>

<h2><span class="hh-en">The .NET Framework gives you the right tools for the job</span> <span class="hh-vi">.NET Framework cung cấp đúng công cụ cho công việc</span></h2>

<Parallel>
<template #en>

C# is just a language-by itself, it can't actually do anything. And that's where the .NET Framework comes in. Those controls you dragged out of the toolbox? Those are all part of a library of tools, classes, methods, and other useful things. It's got visual tools like the XAML toolbox controls you used, and other useful things like the DispatcherTimer that made your Save the Humans game work.

All of the controls you used are part of .NET for Windows Store apps, which contains an API with grids, buttons, pages, and other tools for building Windows Store apps. But for a few chapters starting with Chapter 3, you'll learn all about writing desktop applications, which are built using tools from the .NET for Windows Desktop (which some people call "WinForms"). It's got tools to build desktop applications from windows that hold forms with checkboxes, buttons, and lists. It can draw graphics, read and write files, manage collections of things…all sorts of tools for a lot of jobs that programmers have to do every day. The funny thing is that Windows Store apps need to do those things, too! One of the things you'll learn by the end of this book is how Windows Store and Windows Desktop apps do some of those things differently. That's the kind of insight and understanding that helps good programmers become great programmers.

</template>
<template #vi>

Bản thân C# chỉ là một ngôn ngữ — một mình nó chưa làm được gì. Đó là lúc .NET Framework vào cuộc. Những điều khiển bạn kéo từ toolbox ư? Tất cả đều thuộc một thư viện gồm công cụ, lớp, phương thức và nhiều thứ hữu ích. Nó có công cụ trực quan như các điều khiển trong toolbox XAML bạn đã dùng, và những thứ hữu ích khác như DispatcherTimer đã làm trò Save the Humans chạy được.

Mọi điều khiển bạn dùng đều thuộc .NET for Windows Store apps, chứa API với lưới, nút bấm, trang và nhiều công cụ xây ứng dụng Windows Store. Nhưng từ Chương 3 trở đi trong vài chương, bạn sẽ học viết ứng dụng desktop xây bằng công cụ từ .NET for Windows Desktop (một số người gọi là "WinForms"). Nó có công cụ xây ứng dụng desktop với cửa sổ chứa biểu mẫu gồm checkbox, nút bấm và danh sách. Nó vẽ đồ họa, đọc/ghi tệp, quản lý tập hợp dữ liệu… đủ loại công cụ cho hàng loạt công việc lập trình viên phải làm mỗi ngày. Điều thú vị là ứng dụng Windows Store cũng cần làm những việc đó! Một trong những điều bạn sẽ học được đến cuối sách là ứng dụng Windows Store và Windows Desktop làm một số việc ấy khác nhau thế nào. Chính sự thấu hiểu đó giúp lập trình viên giỏi trở nên xuất sắc.

</template>
</Parallel>

<Parallel>
<template #en>

The tools in both the Windows Runtime and the .NET Framework are divided up into namespaces. You've seen these namespaces before, at the top of your code in the "using" lines. One namespace is called Windows.UI.Xaml.Conrols-it's where your buttons, checkboxes, and other controls come from. Whenever you create a new Windows Store project, the IDE will add the necessary files so that your project contains a page, and those files have the line "using Windows.UI.Xaml.Controls;" at the top.

You can see an overview of .NET for Windows Store apps here: http://msdn.microsoft.com/en-us/library/windows/apps/br230302.aspx

</template>
<template #vi>

Công cụ trong cả Windows Runtime lẫn .NET Framework được chia thành các namespace. Bạn đã thấy những namespace này rồi, ở các dòng "using" đầu tệp code. Một namespace tên Windows.UI.Xaml.Conrols — nơi có nút bấm, checkbox và các điều khiển khác. Mỗi khi tạo dự án Windows Store mới, IDE thêm các tệp cần thiết để dự án có một trang, và các tệp đó có dòng "using Windows.UI.Xaml.Controls;" ở đầu.

Bạn có thể xem tổng quan .NET for Windows Store apps tại: http://msdn.microsoft.com/en-us/library/windows/apps/br230302.aspx

</template>
</Parallel>

<h2><span class="hh-en">Your program runs inside the Common Language Runtime</span> <span class="hh-vi">Chương trình của bạn chạy bên trong Common Language Runtime</span></h2>

<Parallel>
<template #en>

Every program in Windows 8 runs on an architecture called the Windows Runtime. But there's an extra "layer" between the Windows Runtime and your program called the Common Language Runtime, or CLR. Once upon a time, not so long ago (but before C# was around), writing programs was harder, because you had to deal with hardware and low-level machine stuff. You never knew exactly how someone was going to configure his computer. The CLR-often referred to as a virtual machine-takes care of all that for you by doing a sort of "translation" between your program and the computer running it.

You'll learn about all sorts of things the CLR does for you. For example, it tightly manages your computer's memory by figuring out when your program is finished with certain pieces of data and getting rid of them for you. That's something programmers used to have to do themselves, and it's something that you don't have to be bothered with. You won't know it at the time, but the CLR will make your job of learning C# a whole lot easier.

</template>
<template #vi>

Mọi chương trình trên Windows 8 đều chạy trên một kiến trúc gọi là Windows Runtime. Nhưng giữa Windows Runtime và chương trình của bạn còn có một "lớp" bổ sung gọi là Common Language Runtime, hay CLR. Không lâu trước đây (trước khi có C#), viết chương trình khó hơn vì bạn phải tự xử lý phần cứng và những thứ mức thấp. Bạn chẳng bao giờ biết chính xác người ta sẽ cấu hình máy tính thế nào. CLR — thường được gọi là máy ảo — lo hết chuyện đó giúp bạn bằng cách đóng vai trò "phiên dịch" giữa chương trình và máy tính đang chạy nó.

Bạn sẽ học đủ thứ CLR làm cho mình. Ví dụ, nó quản lý chặt chẽ bộ nhớ máy tính bằng cách xác định khi nào chương trình dùng xong một phần dữ liệu và dọn nó đi giúp bạn. Đó là việc từng đòi hỏi lập trình viên tự làm, và giờ bạn không phải bận tâm nữa. Lúc này bạn có thể chưa nhận ra, nhưng CLR sẽ giúp hành trình học C# của bạn dễ dàng hơn rất nhiều.

</template>
</Parallel>

<figure id="fig-02-009" data-figs="2.9">
  <img src="/figs-vi/ch02/fig-02-009.jpg" alt="Fig. 2.9" />
  <figcaption><strong>Fig. 2.9</strong> Figure from Chapter 2: It's all just code — Your program runs inside the Common Language Runtime<br><strong>Hình 2.9</strong> Hình từ Chapter 2: It's all just code — Chương trình của bạn chạy bên trong Common Language Runtime</figcaption>
</figure>

<Parallel>
<template #en>

An API, or Application Programming Interface, is a collection of code tools that you use to access or control a system. Many systems have APIs, but they're especially important for operating systems like Windows.

</template>
<template #vi>

API, hay Application Programming Interface (Giao diện lập trình ứng dụng), là tập hợp công cụ code để bạn truy cập hoặc điều khiển một hệ thống. Nhiều hệ thống có API, nhưng API đặc biệt quan trọng với hệ điều hành như Windows.

</template>
</Parallel>

<figure id="fig-02-010" data-figs="2.10">
  <img src="/figs-vi/ch02/fig-02-010.jpg" alt="Fig. 2.10" />
  <figcaption><strong>Fig. 2.10</strong> Figure from Chapter 2: It's all just code — Your program runs inside the Common Language Runtime<br><strong>Hình 2.10</strong> Hình từ Chapter 2: It's all just code — Chương trình của bạn chạy bên trong Common Language Runtime</figcaption>
</figure>

<Parallel>
<template #en>

You don't really have to worry about the CLR much right now. It's enough to know it's there, and takes care of running your program for you automatically. You'll learn more about it as you go.

</template>
<template #vi>

Hiện tại bạn chẳng cần lo lắm về CLR. Chỉ cần biết nó ở đó và tự động lo việc chạy chương trình cho bạn là đủ. Bạn sẽ tìm hiểu thêm dần dần.

</template>
</Parallel>

<h2><span class="hh-en">The IDE helps you code</span> <span class="hh-vi">IDE giúp bạn viết code</span></h2>

<Parallel>
<template #en>

You've already seen many of the things that the IDE can do. Let's take a closer look at some of the tools it gives you, to make sure you're starting off with all the tools you need.

</template>
<template #vi>

Bạn đã thấy khá nhiều thứ IDE có thể làm. Hãy nhìn kỹ hơn vào một số công cụ nó cung cấp, để chắc chắn bạn bắt đầu với đầy đủ những gì cần.

</template>
</Parallel>

<h2><span class="hh-en">The Solution Explorer shows you everything in your project</span> <span class="hh-vi">Solution Explorer hiển thị mọi thứ trong dự án</span></h2>

<Parallel>
<template #en>

You'll spend a lot of time going back and forth between classes, and the easiest way to do that is to use the Solution Explorer. Here's what the Solution Explorer looked like after creating a blank app called App1:

The Solution Explorer shows you the different files in the solution folder.

</template>
<template #vi>

Bạn sẽ tốn khá nhiều thời gian qua lại giữa các lớp, và cách dễ nhất là dùng Solution Explorer. Đây là dạng Solution Explorer sau khi tạo một ứng dụng trống tên App1:

Solution Explorer hiển thị các tệp khác nhau trong thư mục solution.

</template>
</Parallel>

<figure id="fig-02-011" data-figs="2.11">
  <img src="/figs-vi/ch02/fig-02-011.jpg" alt="Fig. 2.11" />
  <figcaption><strong>Fig. 2.11</strong> Figure from Chapter 2: It's all just code — The Solution Explorer shows you everything in your project<br><strong>Hình 2.11</strong> Hình từ Chapter 2: It's all just code — Solution Explorer hiển thị mọi thứ trong dự án</figcaption>
</figure>

<h2><span class="hh-en">Use the tabs to switch between open files</span> <span class="hh-vi">Dùng các tab để chuyển giữa các tệp đang mở</span></h2>

<Parallel>
<template #en>

Since your program is split up into more than one file, you'll usually have several code files open at once. When you do, each one will be in its own tab in the code editor. The IDE displays an asterisk (*) next to a filename if it hasn't been saved yet.

</template>
<template #vi>

Vì chương trình được chia thành nhiều tệp, bạn thường mở đồng thời vài tệp code. Khi đó mỗi tệp nằm ở một tab riêng trong trình soạn code. IDE hiện dấu hoa thị (*) cạnh tên tệp nếu tệp chưa được lưu.

</template>
</Parallel>

<figure id="fig-02-012" data-figs="2.12">
  <img src="/figs-vi/ch02/fig-02-012.jpg" alt="Fig. 2.12" />
  <figcaption><strong>Fig. 2.12</strong> Figure from Chapter 2: It's all just code — Use the tabs to switch between open files<br><strong>Hình 2.12</strong> Hình từ Chapter 2: It's all just code — Dùng các tab để chuyển giữa các tệp đang mở</figcaption>
</figure>

<h2><span class="hh-en">The IDE helps you write code ≥</span> <span class="hh-vi">IDE giúp bạn viết code ≥</span></h2>

<figure id="fig-02-013" data-figs="2.13">
  <img src="/figs-vi/ch02/fig-02-013.jpg" alt="Fig. 2.13" />
  <figcaption><strong>Fig. 2.13</strong> Figure from Chapter 2: It's all just code — The IDE helps you write code ≥<br><strong>Hình 2.13</strong> Hình từ Chapter 2: It's all just code — IDE giúp bạn viết code ≥</figcaption>
</figure>

<figure id="fig-02-014" data-figs="2.14">
  <img src="/figs-vi/ch02/fig-02-014.jpg" alt="Fig. 2.14" />
  <figcaption><strong>Fig. 2.14</strong> Figure from Chapter 2: It's all just code — The IDE helps you write code ≥<br><strong>Hình 2.14</strong> Hình từ Chapter 2: It's all just code — IDE giúp bạn viết code ≥</figcaption>
</figure>

<h2><span class="hh-en">Let's take a closer look at your code</span> <span class="hh-vi">Hãy nhìn kỹ hơn vào code của bạn</span></h2>

<Parallel>
<template #en>

Open up the code from your Save the Humans project's MainPage.xaml.cs so we can have a closer look at it.

</template>
<template #vi>

Mở code từ tệp MainPage.xaml.cs của dự án Save the Humans để xem kỹ hơn.

</template>
</Parallel>

<h2><span class="hh-en">The code file starts by using the .NET Framework tools</span> <span class="hh-vi">Tệp code bắt đầu bằng việc using các công cụ .NET Framework</span></h2>

<Parallel>
<template #en>

You'll find a set of using lines at the top of every program file. They tell C# which parts of the .NET Framework or Windows Store API to use. If you use other classes that are in other namespaces, then you'll add using lines for them, too. Since apps often use a lot of different tools from the .NET Framework and Windows Store API, the IDE automatically adds a bunch of using lines when it creates a page (which isn't quite as "blank" as it appeared) and adds it to your project.

</template>
<template #vi>

Bạn sẽ thấy một nhóm dòng using ở đầu mỗi tệp chương trình. Chúng báo cho C# biết dùng phần nào của .NET Framework hay Windows Store API. Nếu bạn dùng lớp ở namespace khác, bạn cũng thêm dòng using cho chúng. Vì ứng dụng thường dùng nhiều công cụ từ .NET Framework và Windows Store API, IDE tự thêm một loạt dòng using khi tạo trang (vốn không "trống" như vẻ bề ngoài) và thêm vào dự án.

</template>
</Parallel>

```
using System; using System.Collections.Generic; using System.IO; using System.Linq; using Windows.Foundation; using Windows.Foundation.Collections; using Windows.UI.Xaml;
```

<Parallel>
<template #en>

These using lines are at the top of every code file. They tell C# to use all of those .NET Framework classes. Each one tells your program that the classes in this particular .cs file will use all of the classes in one specific .NET Framework (System) or Windows Store API namespace.

One thing to keep in mind: you don't actually have to use a using statement. You can always use the fully qualified name. Back in your Save the Humans app, you added this line: using Windows.UI.Xaml.Media.Animation;

Try commenting out that line by adding // in front of it, then have a look at the errors that show up in the error list. You can make one of them go away. Find a Storyboard that the IDE now tells you has an error, and change it to Windows.UI.Xaml.Media.Animation.Storyboard (but you should undo the comment you added to make your program work again).

3 Look for the matching pairs of brackets. Every { is eventually paired up with a }. Some pairs can be inside others.

</template>
<template #vi>

Các dòng using này nằm ở đầu mỗi tệp code. Chúng báo cho C# dùng tất cả các lớp .NET Framework đó. Mỗi dòng nói với chương trình rằng các lớp trong tệp .cs cụ thể này sẽ dùng toàn bộ lớp trong một namespace cụ thể của .NET Framework (System) hoặc Windows Store API.

Cần nhớ: bạn không bắt buộc phải dùng lệnh using. Luôn có thể dùng tên đầy đủ. Trong ứng dụng Save the Humans, bạn đã thêm dòng: using Windows.UI.Xaml.Media.Animation;

Thử thêm // ở đầu dòng đó để comment lại, rồi xem các lỗi hiện trong Error List. Bạn có thể sửa một lỗi: tìm một Storyboard mà IDE giờ báo lỗi và đổi thành Windows.UI.Xaml.Media.Animation.Storyboard (nhớ hoàn tác dòng comment để chương trình chạy lại).

3 Tìm các cặp dấu ngoặc khớp nhau. Mỗi { cuối cùng đều ghép với một }. Một cặp có thể nằm bên trong cặp khác.

</template>
</Parallel>

<h2><span class="hh-en">C# programs are organized into classes</span> <span class="hh-vi">Chương trình C# được tổ chức thành các lớp</span></h2>

<Parallel>
<template #en>

Every C# program is organized into classes. A class can do anything, but most classes do one specific thing. When you created the new program, the IDE added a class called MainPage that displays the page.

</template>
<template #vi>

Mọi chương trình C# đều được tổ chức thành các lớp (class). Một lớp có thể làm bất cứ gì, nhưng hầu hết mỗi lớp đảm nhận một việc cụ thể. Khi bạn tạo chương trình mới, IDE thêm một lớp tên MainPage để hiển thị trang.

</template>
</Parallel>

<h2><span class="hh-en">namespace Save\_the\_Humans</span> <span class="hh-vi">namespace Save_the_Humans</span></h2>

<Parallel>
<template #en>

{ When you called your program Save the Humans, the IDE created a namespace for it called Save\_the\_Humans (it converted the spaces to underscores because namespaces can't have spaces) by adding the namespace keyword at the top of your code file. Everything inside its pair of curly brackets is part of the Save\_the\_Humans namespace.

</template>
<template #vi>

{ Khi bạn đặt tên chương trình là Save the Humans, IDE tạo cho nó một namespace tên Save_the_Humans (nó đổi dấu cách thành dấu gạch dưới vì namespace không được có dấu cách) bằng cách thêm từ khóa namespace vào đầu tệp code. Mọi thứ nằm trong cặp dấu ngoặc nhọn của nó đều thuộc namespace Save_the_Humans.

</template>
</Parallel>

<h2><span class="hh-en">public sealed partial class MainPage : Page</span> <span class="hh-vi">public sealed partial class MainPage : Page</span></h2>

<Parallel>
<template #en>

{ This is a class called MainPage. It contains all of the code to make the page work. The IDE created it when you told it to create a new blank C# Windows Store project.

</template>
<template #vi>

{ Đây là một lớp tên MainPage. Nó chứa toàn bộ code để trang hoạt động. IDE tạo nó khi bạn yêu cầu tạo dự án C# Windows Store trống mới.

</template>
</Parallel>

<h2><span class="hh-en">Classes contain methods that perform actions</span> <span class="hh-vi">Lớp chứa các phương thức thực hiện hành động</span></h2>

<Parallel>
<template #en>

When a class needs to do something, it uses a method. A method takes input, performs some action, and sometimes produces an output. The way you pass input into a method is by using parameters. Methods can behave differently depending on what input they're given. Some methods produce output. When they do, it's called a return value. If you see the keyword void in front of a method, that means it doesn't return anything.

</template>
<template #vi>

Khi một lớp cần làm việc gì đó, nó dùng một phương thức (method). Phương thức nhận đầu vào, thực hiện một hành động, và đôi khi tạo ra đầu ra. Cách bạn truyền đầu vào cho phương thức là qua tham số (parameter). Phương thức có thể hành xử khác nhau tùy đầu vào nhận được. Một số phương thức tạo ra đầu ra; khi đó gọi là giá trị trả về (return value). Nếu thấy từ khóa void đứng trước phương thức, nghĩa là nó không trả về gì cả.

</template>
</Parallel>

<h2><span class="hh-en">void startButton\_Click(object sender, object e)</span> <span class="hh-vi">void startButton_Click(object sender, object e)</span></h2>

<figure id="fig-02-015" data-figs="2.15">
  <img src="/figs-vi/ch02/fig-02-015.jpg" alt="Fig. 2.15" />
  <figcaption><strong>Fig. 2.15</strong> Figure from Chapter 2: It's all just code — void startButton\_Click(object sender, object e)<br><strong>Hình 2.15</strong> Hình từ Chapter 2: It's all just code — void startButton_Click(object sender, object e)</figcaption>
</figure>

<Parallel>
<template #en>

This line calls a method named StartGame(), which the IDE helped you create when you asked it to add a method stub.

</template>
<template #vi>

Dòng này gọi một phương thức tên StartGame(), mà IDE đã giúp bạn tạo khi bạn yêu cầu thêm method stub.

</template>
</Parallel>

<h2><span class="hh-en">A statement performs one single action</span> <span class="hh-vi">Một lệnh thực hiện một hành động duy nhất</span></h2>

<Parallel>
<template #en>

When you filled in the StartGame() method, you added a bunch of statements. Every method is made up of statements. When your program calls a method, it executes the first statement in the method, then the next, then the next, etc. When the method runs out of statements or hits a return statement, it ends, and the program resumes after the statement that originally called the method.

This method has two parameters called sender and e.

</template>
<template #vi>

Khi bạn điền vào phương thức StartGame(), bạn đã thêm một loạt lệnh (statement). Mỗi phương thức gồm các lệnh. Khi chương trình gọi một phương thức, nó thực thi lệnh đầu tiên, rồi lệnh kế, rồi lệnh kế tiếp, v.v. Khi phương thức hết lệnh hoặc gặp lệnh return, nó kết thúc và chương trình tiếp tục ngay sau lệnh đã gọi phương thức đó.

Phương thức này có hai tham số tên sender và e.

</template>
</Parallel>

```
you are here 4 61 This is the method called StartGame() that gets called when the user clicks the Start button. private void StartGame() { human.IsHitTestVisible = true; humanCaptured = false; progressBar.Value = 0; startButton.Visibility = Visibility.Collapsed; playArea.Children.Clear(); playArea.Children.Add(target); playArea.Children.Add(human); enemyTimer.Start(); targetTimer.Start(); } } } The StartGame() method contains nine statements. Each statement ends with a semicolon. Here's the closing bracket at the very bottom of your MainPage.xaml.cs file. It's OK to add extra line breaks to make your statements more readable. They're ignored when your program builds.
```

<h2><span class="hh-en">Q: What's with all the curly brackets?</span> <span class="hh-vi">Hỏi: Chuyện gì với đống dấu ngoặc nhọn thế?</span></h2>

<Parallel>
<template #en>

A: C# uses curly brackets (or "braces") to group statements together into blocks. Curly brackets always come in pairs. You'll only see a closing curly bracket after you see an opening one. The IDE helps you match up curly brackets-just click on one, and you'll see it and its match get shaded darker.

Q: How come I get errors in the Error List window when I try to run my program? I thought that only happened when I did "Build Solution."

A: Because the first thing that happens when you choose Start Debugging from the menu or press the toolbar button to start your program running is that it saves all the files in your solution and then tries to compile them. And when you compile your code-whether it's when you run it, or when you build the solution-if there are errors, the IDE will display them in the Error List instead of running your program.

</template>
<template #vi>

Đ: C# dùng dấu ngoặc nhọn (hay "braces") để gom các lệnh thành từng khối. Dấu ngoặc nhọn luôn đi thành cặp. Bạn chỉ thấy dấu đóng sau khi đã có dấu mở. IDE giúp bạn ghép cặp — chỉ cần nhấp vào một dấu, bạn sẽ thấy nó và dấu tương ứng được tô đậm hơn.

Hỏi: Sao mình lại gặp lỗi trong Error List khi chạy chương trình? Mình tưởng chỉ xảy ra khi "Build Solution".

Đ: Vì việc đầu tiên khi bạn chọn Start Debugging từ menu hoặc nhấn nút trên thanh công cụ để chạy chương trình là IDE lưu tất cả tệp trong solution rồi thử biên dịch chúng. Và khi biên dịch — dù là lúc chạy hay lúc build solution — nếu có lỗi, IDE sẽ hiện chúng trong Error List thay vì chạy chương trình.

</template>
</Parallel>

<Parallel>
<template #en>

A lot of the errors that show up when you try to run your program also show up in the Error List window and as red squiggles under your code.

So the IDE can really help me out. It generates code, and it also helps me find problems in my code.

</template>
<template #vi>

Nhiều lỗi hiện ra khi bạn cố chạy chương trình cũng xuất hiện trong Error List và dưới dạng gạch đỏ lượn sóng dưới code.

Vậy là IDE thực sự giúp ích nhiều lắm. Nó sinh code, lại còn giúp mình tìm lỗi trong code nữa.

</template>
</Parallel>

<h2><span class="hh-en">The IDE helps you build your code right.</span> <span class="hh-vi">IDE giúp bạn xây code đúng cách.</span></h2>

<Parallel>
<template #en>

A long time ago, programmers had to use simple text editors like Notepad to edit their code. (In fact, they would have been envious of some of the features of Notepad, like search and replace or ^G for "go to line number.") We had to use a lot of complex command-line applications to build, run, debug, and deploy our code.

Over the years, Microsoft (and, let's be fair, a lot of other companies, and a lot of individual developers) figured out a lot of helpful things like error highlighting, IntelliSense, WYSIWYG click-and-drag page editing, automatic code generation, and many other features.

After years of evolution, Visual Studio is now one of the most advanced code-editing tools ever built. And lucky for you, it's also a great tool for learning and exploring C# and app development.

</template>
<template #vi>

Xưa kia, lập trình viên phải dùng trình soạn văn bản đơn giản như Notepad để sửa code. (Thậm chí họ còn phải mơ ước mấy tính năng của Notepad như tìm/thay thế hay ^G để "đến số dòng".) Chúng tôi phải dùng nhiều ứng dụng dòng lệnh phức tạp để build, chạy, gỡ lỗi và triển khai code.

Qua nhiều năm, Microsoft (và, công bằng mà nói, nhiều công ty khác cùng rất nhiều lập trình viên cá nhân) đã phát minh ra nhiều thứ hữu ích như tô sáng lỗi, IntelliSense, sửa trang trực quan bằng kéo-thả WYSIWYG, tự sinh code và còn nhiều tính năng nữa.

Sau nhiều năm phát triển, Visual Studio nay là một trong những công cụ soạn code tiên tiến nhất từng được xây dựng. Và may cho bạn, nó cũng là công cụ tuyệt vời để học và khám phá C# cùng phát triển ứng dụng.

</template>
</Parallel>

<figure id="fig-02-016" data-figs="2.16">
  <img src="/figs-vi/ch02/fig-02-016.jpg" alt="Fig. 2.16" />
  <figcaption><strong>Fig. 2.16</strong> Figure from Chapter 2: It's all just code — The IDE helps you build your code right.<br><strong>Hình 2.16</strong> Hình từ Chapter 2: It's all just code — IDE giúp bạn xây code đúng cách.</figcaption>
</figure>

<figure id="fig-02-017" data-figs="2.17">
  <img src="/figs-vi/ch02/fig-02-017.jpg" alt="Fig. 2.17" />
  <figcaption><strong>Fig. 2.17</strong> Figure from Chapter 2: It's all just code — The IDE helps you build your code right.<br><strong>Hình 2.17</strong> Hình từ Chapter 2: It's all just code — IDE giúp bạn xây code đúng cách.</figcaption>
</figure>

<figure id="fig-02-018" data-figs="2.18">
  <img src="/figs-vi/ch02/fig-02-018.jpg" alt="Fig. 2.18" />
  <figcaption><strong>Fig. 2.18</strong> Figure from Chapter 2: It's all just code — The IDE helps you build your code right.<br><strong>Hình 2.18</strong> Hình từ Chapter 2: It's all just code — IDE giúp bạn xây code đúng cách.</figcaption>
</figure>

<h2><span class="hh-en">Two classes can be in the same namespace</span> <span class="hh-vi">Hai lớp có thể nằm trong cùng một namespace</span></h2>

<h2><span class="hh-en">SomeClasses.cs</span> <span class="hh-vi">SomeClasses.cs</span></h2>

<figure id="fig-02-019" data-figs="2.19">
  <img src="/figs-vi/ch02/fig-02-019.jpg" alt="Fig. 2.19" />
  <figcaption><strong>Fig. 2.19</strong> Figure from Chapter 2: It's all just code — SomeClasses.cs<br><strong>Hình 2.19</strong> Hình từ Chapter 2: It's all just code — SomeClasses.cs</figcaption>
</figure>

<Parallel>
<template #en>

There's more to namespaces and class declarations, but you won't need them for the work you're doing right now. Flip to #3 in the "Leftovers" appendix to read more.

</template>
<template #vi>

Còn nhiều điều về namespace và khai báo lớp nữa, nhưng hiện tại bạn chưa cần đến. Lật sang mục #3 trong phụ lục "Leftovers" để đọc thêm.

</template>
</Parallel>

<h2><span class="hh-en">Your programs use variables to work with data</span> <span class="hh-vi">Chương trình dùng biến để làm việc với dữ liệu</span></h2>

<Parallel>
<template #en>

When you get right down to it, every program is basically a data cruncher. Sometimes the data is in the form of a document, or an image in a video game, or an instant message. But it's all just data. And that's where variables come in. A variable is what your program uses to store data.

</template>
<template #vi>

Nói cho cùng, mọi chương trình về cơ bản đều là máy xử lý dữ liệu. Đôi khi dữ liệu là một tài liệu, một hình trong trò chơi, hay một tin nhắn tức thì. Nhưng tất cả đều chỉ là dữ liệu. Và đó là lúc biến (variable) ra đời. Biến là thứ chương trình dùng để lưu trữ dữ liệu.

</template>
</Parallel>

<h2><span class="hh-en">Declare your variables</span> <span class="hh-vi">Khai báo biến của bạn</span></h2>

<Parallel>
<template #en>

Whenever you declare a variable, you tell your program its type and its name. Once C# knows your variable's type, it'll keep your program from compiling if you make a mistake and try to do something that doesn't make sense, like subtract "Fido" from 48353.

</template>
<template #vi>

Mỗi khi khai báo một biến, bạn báo cho chương trình biết kiểu và tên của nó. Một khi C# biết kiểu của biến, nó sẽ không cho biên dịch nếu bạn lỡ làm điều vô lý, như trừ "Fido" khỏi 48353.

</template>
</Parallel>

<figure id="fig-02-020" data-figs="2.20">
  <img src="/figs-vi/ch02/fig-02-020.jpg" alt="Fig. 2.20" />
  <figcaption><strong>Fig. 2.20</strong> Figure from Chapter 2: It's all just code — Declare your variables<br><strong>Hình 2.20</strong> Hình từ Chapter 2: It's all just code — Khai báo biến của bạn</figcaption>
</figure>

<h2><span class="hh-en">Variables vary</span> <span class="hh-vi">Biến thì có thể thay đổi</span></h2>

<Parallel>
<template #en>

A variable is equal to different values at different times while your program runs. In other words, a variable's value varies. (Which is why "variable" is such a good name.) This is really important, because that idea is at the core of every program that you've written or will ever write. So if your program sets the variable myHeight equal to 63:

</template>
<template #vi>

Một biến có thể bằng những giá trị khác nhau tại những thời điểm khác nhau khi chương trình chạy. Nói cách khác, giá trị của biến "thay đổi" (đó là lý do "variable" — biến — là cái tên rất hợp). Điều này cực kỳ quan trọng, vì ý tưởng đó là nền tảng của mọi chương trình bạn đã viết hoặc sẽ viết. Nên nếu chương trình gán biến myHeight bằng 63:

</template>
</Parallel>

```
int myHeight = 63;
```

<Parallel>
<template #en>

any time myHeight appears in the code, C# will replace it with its value, 63. Then, later on, if you change its value to 12:

</template>
<template #vi>

thì bất cứ khi nào myHeight xuất hiện trong code, C# sẽ thay bằng giá trị của nó là 63. Rồi sau đó, nếu bạn đổi giá trị thành 12:

</template>
</Parallel>

```
myHeight = 12;
```

<Parallel>
<template #en>

C# will replace myHeight with 12-but the variable is still called myHeight.

Are you already familiar with another language?

If so, you might find that a few things in this chapter seem really familiar. Still, it's worth taking the time to run through the exercises anyway, because there may be a few ways that C# is different from what you're used to.

Whenever your program needs to work with numbers, text, true/false values, or any other kind of data, you'll use variables to keep track of them.

</template>
<template #vi>

C# sẽ thay myHeight bằng 12 — nhưng biến vẫn cứ tên là myHeight.

Bạn đã quen với ngôn ngữ khác rồi à?

Nếu vậy, vài thứ trong chương này có thể thấy rất quen. Dù vậy, vẫn đáng dành thời gian làm qua các bài tập, vì có thể C# có vài điểm khác với thứ bạn quen thuộc.

Bất cứ khi nào chương trình cần làm việc với số, văn bản, giá trị đúng/sai hay bất kỳ loại dữ liệu nào, bạn sẽ dùng biến để theo dõi chúng.

</template>
</Parallel>

<figure id="fig-02-021" data-figs="2.21">
  <img src="/figs-vi/ch02/fig-02-021.jpg" alt="Fig. 2.21" />
  <figcaption><strong>Fig. 2.21</strong> Figure from Chapter 2: It's all just code — Variables vary<br><strong>Hình 2.21</strong> Hình từ Chapter 2: It's all just code — Biến thì có thể thay đổi</figcaption>
</figure>

<h2><span class="hh-en">You have to assign values to variables before you use them</span> <span class="hh-vi">Bạn phải gán giá trị cho biến trước khi dùng</span></h2>

<Parallel>
<template #en>

Try putting these statements into a C# program:

</template>
<template #vi>

Thử đưa các lệnh này vào một chương trình C#:

</template>
</Parallel>

```
string z; string message = "The answer is " + z;
```

<figure id="fig-02-022" data-figs="2.22">
  <img src="/figs-vi/ch02/fig-02-022.jpg" alt="Fig. 2.22" />
  <figcaption><strong>Fig. 2.22</strong> Figure from Chapter 2: It's all just code — You have to assign values to variables before you use them<br><strong>Hình 2.22</strong> Hình từ Chapter 2: It's all just code — Bạn phải gán giá trị cho biến trước khi dùng</figcaption>
</figure>

<h2><span class="hh-en">A few useful types</span> <span class="hh-vi">Một vài kiểu hữu ích</span></h2>

<Parallel>
<template #en>

Every variable has a type that tells C# what kind of data it can hold. We'll go into a lot of detail about the many different types in C# in Chapter 4. In the meantime, we'll concentrate on the three most popular types. int holds integers (or whole numbers), string holds text, and bool holds Boolean true/false values.

</template>
<template #vi>

Mỗi biến có một kiểu báo cho C# biết nó chứa được loại dữ liệu nào. Chúng ta sẽ đi sâu vào nhiều kiểu khác nhau của C# ở Chương 4. Còn trước mắt, tập trung vào ba kiểu phổ biến nhất: int chứa số nguyên, string chứa văn bản, và bool chứa giá trị Boolean đúng/sai.

</template>
</Parallel>

<h2><span class="hh-en">var-i-a-ble, noun.</span> <span class="hh-vi">var-i-a-ble, danh từ.</span></h2>

<Parallel>
<template #en>

an element or feature likely to change. Predicting the weather would be a whole lot easier if meterologists didn't have to take so many variables into account.

If you write code that uses a variable that hasn't been assigned a value, your code won't compile. It's easy to avoid that error by combining your variable declaration and assignment into a single statement.

Once you've assigned a value to your variable, that value can change. So there's no disadvantage to assigning a variable an initial value when you declare it.

</template>
<template #vi>

một yếu tố hoặc đặc điểm có thể thay đổi. Dự báo thời tiết sẽ dễ hơn nhiều nếu các nhà khí tượng không phải tính đến quá nhiều biến số.

Nếu bạn viết code dùng một biến chưa được gán giá trị, code sẽ không biên dịch. Rất dễ tránh lỗi này bằng cách gộp khai báo và gán giá trị vào cùng một lệnh.

Một khi đã gán giá trị cho biến, giá trị đó vẫn có thể thay đổi. Nên không có bất lợi gì khi gán giá trị ban đầu ngay lúc khai báo biến.

</template>
</Parallel>

<h2><span class="hh-en">C# uses familiar math symbols</span> <span class="hh-vi">C# dùng các ký hiệu toán học quen thuộc</span></h2>

<Parallel>
<template #en>

Once you've got some data stored in a variable, what can you do with it? Well, if it's a number, you'll probably want to add, subtract, multiply, or divide it. And that's where operators come in. You already know the basic ones. Let's talk about a few more. Here's a block of code that uses operators to do some simple math:

To programmers, the word "string" almost always means a string of text, and "int" is almost always short for integer.

The third statement changes the value of number, setting it equal to 36 times 15, which is 540. Then it resets it again, setting it equal to

</template>
<template #vi>

Khi đã lưu dữ liệu vào biến, bạn làm gì với nó được? À, nếu là số thì hẳn bạn muốn cộng, trừ, nhân hoặc chia nó. Đó là lúc toán tử (operator) vào cuộc. Bạn đã biết mấy toán tử cơ bản rồi. Hãy nói thêm vài cái khác. Đây là một khối code dùng toán tử để làm vài phép tính đơn giản:

Với lập trình viên, từ "string" gần như luôn chỉ chuỗi văn bản, còn "int" hầu như luôn là viết tắt của integer (số nguyên).

Lệnh thứ ba đổi giá trị của number thành 36 nhân 15, tức 540. Rồi nó lại đặt lại thành

</template>
</Parallel>

<figure id="fig-02-023" data-figs="2.23">
  <img src="/figs-vi/ch02/fig-02-023.jpg" alt="Fig. 2.23" />
  <figcaption><strong>Fig. 2.23</strong> Figure from Chapter 2: It's all just code — C# uses familiar math symbols<br><strong>Hình 2.23</strong> Hình từ Chapter 2: It's all just code — C# dùng các ký hiệu toán học quen thuộc</figcaption>
</figure>

```
int number = 15; number = number + 10; number = 36 * 15; number = 12 - (42 / 7); number += 10; number *= 3; number = 71 / 3; int count = 0; count ++; count --; string result = "hello"; result += " again " + result; output.Text = result; result = "the value is: " + count; result = ""; bool yesNo = false; bool anotherBool = true; yesNo = !anotherBool; We declared a new int variable called number and set it to 15. Then we added 10 to it. After the second statement, number is equal to 25. 12 - (42 / 7), which is 6. This operator is a little different. += means take the value of number and add 10 to it. Since number is currently equal to 6, adding 10 to it sets its value to 16. The *= operator is similar to +=, except it multiplies the current value of number by 3, so it ends up set to 48. You'll use int a lot for counting, and when you do, the ++ and -- operators come in handy. ++ increments count by adding one to the value, and -- decrements count by subtracting one from it, so it ends up equal to zero. Don't worry about memorizing these operators now. You'll get to know them because you'll see 'em over and over again. A bool stores true or false. The ! operator means NOT. It flips true to false, and vice versa. When you use the + operator with a string, it just puts two strings together. It'll automatically convert numbers to strings for you. This sets the contents of a TextBlock control named output to "hello again hello". The "" is an empty string. It has no characters. (It's kind of like a zero for adding strings.) Normally, 71 divided by 3 is 23.666666.... But when you're dividing two ints, you'll always get an int result, so 23.666… gets truncated to 23.
```

<h2><span class="hh-en">Use the debugger to see your variables change</span> <span class="hh-vi">Dùng trình gỡ lỗi để xem biến thay đổi</span></h2>

<Parallel>
<template #en>

The debugger is a great tool for understanding how your programs work. You can use it to see the code on the previous page in action.

- Create a new Visual C# Windows Store Blank App (XAML) project. 1

Drag a TextBlock onto your page and give it the name output. Then add a Button and double-click it to add a method called Button\_Click(). The IDE will automatically open that method in the code editor. Enter all of the code on the previous page into the method.

</template>
<template #vi>

Trình gỡ lỗi (debugger) là công cụ tuyệt vời để hiểu chương trình vận hành thế nào. Bạn có thể dùng nó để xem đoạn code ở trang trước hoạt động ra sao.

- Tạo một dự án Visual C# Windows Store Blank App (XAML) mới. 1

Kéo một TextBlock lên trang, đặt tên là output. Rồi thêm một Button và nhấp đúp để thêm phương thức Button_Click(). IDE tự mở phương thức đó trong trình soạn code. Nhập toàn bộ code ở trang trước vào phương thức.

</template>
</Parallel>

<figure id="fig-02-024" data-figs="2.24">
  <img src="/figs-vi/ch02/fig-02-024.jpg" alt="Fig. 2.24" />
  <figcaption><strong>Fig. 2.24</strong> Figure from Chapter 2: It's all just code — Use the debugger to see your variables change<br><strong>Hình 2.24</strong> Hình từ Chapter 2: It's all just code — Dùng trình gỡ lỗi để xem biến thay đổi</figcaption>
</figure>

<h2><span class="hh-en">Insert a breakpoint on the first line of code. 2</span> <span class="hh-vi">Đặt điểm ngắt ở dòng code đầu tiên. 2</span></h2>

<Parallel>
<template #en>

Right-click on the first line of code (int number = 15;) and choose Insert Breakpoint from the Breakpoint menu. (You can also click on it and choose Debug→Toggle Breakpoint or press F9.)

</template>
<template #vi>

Nhấp chuột phải vào dòng code đầu tiên (int number = 15;) và chọn Insert Breakpoint từ menu Breakpoint. (Bạn cũng có thể nhấp vào rồi chọn Debug→Toggle Breakpoint hoặc nhấn F9.)

</template>
</Parallel>

<figure id="fig-02-025" data-figs="2.25">
  <img src="/figs-vi/ch02/fig-02-025.jpg" alt="Fig. 2.25" />
  <figcaption><strong>Fig. 2.25</strong> Figure from Chapter 2: It's all just code — Insert a breakpoint on the first line of code. 2<br><strong>Hình 2.25</strong> Hình từ Chapter 2: It's all just code — Đặt điểm ngắt ở dòng code đầu tiên. 2</figcaption>
</figure>

<Parallel>
<template #en>

Comments (which either start with two or more slashes or are surrounded by /* and */ marks) show up in the IDE as green text. You don't have to worry about what you type in between those marks, because comments are always ignored by the compiler.

Creating a new Blank App project will tell the IDE to create a new project with a blank page. You might want to name it something like UseTheDebugger (to match the header of this page). You'll be building a whole lot of programs throughout the book, and you may want to go back to them later.

- Start debugging your program. 3

</template>
<template #vi>

Chú thích (comment — bắt đầu bằng hai dấu gạch chéo trở lên hoặc nằm giữa /* và */) hiện trong IDE dưới dạng chữ xanh. Bạn không cần lo về nội dung giữa các dấu đó, vì trình biên dịch luôn bỏ qua chú thích.

Tạo dự án Blank App mới sẽ bảo IDE tạo dự án với một trang trống. Bạn có thể đặt tên đại loại UseTheDebugger (khớp với tiêu đề trang này). Xuyên suốt sách bạn sẽ xây rất nhiều chương trình, và có thể muốn quay lại chúng sau này.

- Bắt đầu gỡ lỗi chương trình. 3

</template>
</Parallel>

<Parallel>
<template #en>

Run your program in the debugger by clicking the Start Debugging button (or by pressing F5, or by choosing Debug→Start Debugging from the menu). Your program should start up as usual and display the page.

</template>
<template #vi>

Chạy chương trình trong debugger bằng cách nhấn nút Start Debugging (hoặc nhấn F5, hoặc chọn Debug→Start Debugging từ menu). Chương trình sẽ khởi động như bình thường và hiển thị trang.

</template>
</Parallel>

<h2><span class="hh-en">Click on the button to trigger the breakpoint.</span> <span class="hh-vi">Nhấn nút để kích hoạt điểm ngắt.</span></h2>

<Parallel>
<template #en>

As soon as your program gets to the line of code that has the breakpoint, the IDE automatically brings up the code editor and highlights the current line of code in yellow.

</template>
<template #vi>

Ngay khi chương trình tới dòng code có điểm ngắt, IDE tự đưa trình soạn code lên và tô vàng dòng code hiện tại.

</template>
</Parallel>

<figure id="fig-02-026" data-figs="2.26">
  <img src="/figs-vi/ch02/fig-02-026.jpg" alt="Fig. 2.26" />
  <figcaption><strong>Fig. 2.26</strong> Figure from Chapter 2: It's all just code — Click on the button to trigger the breakpoint.<br><strong>Hình 2.26</strong> Hình từ Chapter 2: It's all just code — Nhấn nút để kích hoạt điểm ngắt.</figcaption>
</figure>

<Parallel>
<template #en>

- Add a watch for the number variable. 5

Right-click on the number variable (any occurrence of it will do!) and choose from the menu. The Watch window should appear in the panel at the bottom of the IDE:

</template>
<template #vi>

- Thêm một Watch cho biến number. 5

Nhấp chuột phải vào biến number (nhấp vào chỗ nào cũng được!) rồi chọn từ menu. Cửa sổ Watch sẽ xuất hiện ở panel dưới cùng của IDE:

</template>
</Parallel>

<figure id="fig-02-027" data-figs="2.27">
  <img src="/figs-vi/ch02/fig-02-027.jpg" alt="Fig. 2.27" />
  <figcaption><strong>Fig. 2.27</strong> Figure from Chapter 2: It's all just code — Click on the button to trigger the breakpoint.<br><strong>Hình 2.27</strong> Hình từ Chapter 2: It's all just code — Nhấn nút để kích hoạt điểm ngắt.</figcaption>
</figure>

<Parallel>
<template #en>

- Step through the code. Press F10 to step through the code. (You can also choose Debug→Step Over from 6

the menu, or click the Step Over button in the Debug toolbar.) The current line of code will be executed, setting the value of number to 15. The next line of code will then be highlighted in yellow, and the Watch window will be updated:

- Continue running the program. 7

When you want to resume, just press F5 (or Debug→Continue), and the program will resume running as usual.

</template>
<template #vi>

- Chạy từng bước qua code. Nhấn F10 để step through. (Bạn cũng có thể chọn Debug→Step Over từ menu, hoặc nhấn nút Step Over trên thanh Debug.) Dòng code hiện tại sẽ được thực thi, gán number = 15. Dòng tiếp theo sẽ được tô vàng, và cửa sổ Watch cập nhật:

- Tiếp tục chạy chương trình. 7

Khi muốn chạy tiếp bình thường, chỉ cần nhấn F5 (hoặc Debug→Continue).

</template>
</Parallel>

<figure id="fig-02-028" data-figs="2.28">
  <img src="/figs-vi/ch02/fig-02-028.jpg" alt="Fig. 2.28" />
  <figcaption><strong>Fig. 2.28</strong> Figure from Chapter 2: It's all just code — Click on the button to trigger the breakpoint.<br><strong>Hình 2.28</strong> Hình từ Chapter 2: It's all just code — Nhấn nút để kích hoạt điểm ngắt.</figcaption>
</figure>

<figure id="fig-02-029" data-figs="2.29">
  <img src="/figs-vi/ch02/fig-02-029.jpg" alt="Fig. 2.29" />
  <figcaption><strong>Fig. 2.29</strong> Figure from Chapter 2: It's all just code — Click on the button to trigger the breakpoint.<br><strong>Hình 2.29</strong> Hình từ Chapter 2: It's all just code — Nhấn nút để kích hoạt điểm ngắt.</figcaption>
</figure>

<figure id="fig-02-030" data-figs="2.30">
  <img src="/figs-vi/ch02/fig-02-030.jpg" alt="Fig. 2.30" />
  <figcaption><strong>Fig. 2.30</strong> Figure from Chapter 2: It's all just code — Click on the button to trigger the breakpoint.<br><strong>Hình 2.30</strong> Hình từ Chapter 2: It's all just code — Nhấn nút để kích hoạt điểm ngắt.</figcaption>
</figure>

<h2><span class="hh-en">IDE Tip: +D</span> <span class="hh-vi">Mẹo IDE: +D</span></h2>

<Parallel>
<template #en>

When you're debugging a Windows Store app, you can return to the debugger by pressing the Windows logo key+D. If you're using a touch screen, swipe from the left edge of the screen to the right. Then you can pause or stop the debugger using the Debug toolbar or menu items.

Adding a watch can help you keep track of the values of the variables in your program. This will really come in handy when your programs get more complex.

You can also hover over a variable while you're debugging to see its value displayed in a tooltip…and you can pin it so it stays open!

</template>
<template #vi>

Khi gỡ lỗi ứng dụng Windows Store, bạn có thể quay về debugger bằng phím Windows logo+D. Nếu dùng màn hình cảm ứng, vuốt từ cạnh trái sang phải. Rồi bạn có thể tạm dừng hoặc dừng debugger qua thanh/menu Debug.

Thêm Watch giúp bạn theo dõi giá trị các biến trong chương trình. Điều này rất hữu ích khi chương trình phức tạp hơn.

Bạn cũng có thể rê chuột lên một biến lúc đang debug để xem giá trị trong tooltip… và ghim nó lại cho luôn mở!

</template>
</Parallel>

<h2><span class="hh-en">Loops perform an action over and over</span> <span class="hh-vi">Vòng lặp thực hiện một hành động lặp đi lặp lại</span></h2>

<Parallel>
<template #en>

Here's a peculiar thing about most large programs: they almost always involve doing certain things over and over again. And that's what loops are for-they tell your program to keep executing a certain set of statements as long as some condition is true (or false!).

</template>
<template #vi>

Điều hơi lạ về hầu hết chương trình lớn là chúng gần như luôn phải làm đi làm lại một việc nào đó. Đó là mục đích của vòng lặp (loop) — nó bảo chương trình cứ tiếp tục thực thi một nhóm lệnh miễn là một điều kiện nào đó còn đúng (hoặc còn sai!).

</template>
</Parallel>

<h2><span class="hh-en">IDE Tip: Brackets</span> <span class="hh-vi">Mẹo IDE: Dấu ngoặc</span></h2>

<Parallel>
<template #en>

If your brackets (or braces-either name will do) don't match up, your program won't build, which leads to frustrating bugs. Luckily, the IDE can help with this! Put your cursor on a bracket, and the IDE highlights its match:

</template>
<template #vi>

Nếu dấu ngoặc (braces — gọi thế nào cũng được) không khớp nhau, chương trình sẽ không build được, dẫn đến lỗi gây bực bội. May mắn là IDE giúp bạn! Đặt con trỏ vào một dấu ngoặc, IDE sẽ tô sáng dấu còn lại:

</template>
</Parallel>

```
That's a big part of why Booleans are so important. A loop uses a test to figure out if it should keep looping. while (x > 5) { x = x - 3; } for (int i = 0; i < 8; i = i + 2) { // Everything between these brackets // is executed 4 times } Every for loop has three statements. The first sets up the loop. It will keep looping as long as the second statement is true. And the third statement gets executed after each time through the loop. In a while loop, all of the statements inside the curly brackets get executed as long as the condition in the parentheses is true.
```

<h2><span class="hh-en">Use a code snippet to write simple for loops</span> <span class="hh-vi">Dùng đoạn mẫu code để viết vòng lặp for đơn giản</span></h2>

<Parallel>
<template #en>

You'll be typing for loops in just a minute, and the IDE can help speed up your coding a little. Type for followed by two tabs, and the IDE will automatically insert code for you. If you type a new variable, it'll automatically update the rest of the snippet. Press Tab again, and the cursor will jump to the length.

Press Tab to get the cursor to jump to the length. The number of times this loop runs is determined by whatever you set length to. You can change length to a number or a variable.

</template>
<template #vi>

Một lát nữa bạn sẽ gõ vòng lặp for, và IDE có thể giúp tăng tốc. Gõ for rồi nhấn Tab hai lần, IDE tự chèn code cho bạn. Nếu bạn gõ một biến mới, nó tự cập nhật phần còn lại của đoạn mẫu. Nhấn Tab nữa, con trỏ nhảy tới length.

Nhấn Tab để con trỏ nhảy tới length. Số lần vòng lặp chạy do giá trị bạn đặt cho length quyết định. Bạn có thể đặt length là một số hoặc một biến.

</template>
</Parallel>

<figure id="fig-02-031" data-figs="2.31">
  <img src="/figs-vi/ch02/fig-02-031.jpg" alt="Fig. 2.31" />
  <figcaption><strong>Fig. 2.31</strong> Figure from Chapter 2: It's all just code — Use a code snippet to write simple for loops<br><strong>Hình 2.31</strong> Hình từ Chapter 2: It's all just code — Dùng đoạn mẫu code để viết vòng lặp for đơn giản</figcaption>
</figure>

<figure id="fig-02-032" data-figs="2.32">
  <img src="/figs-vi/ch02/fig-02-032.jpg" alt="Fig. 2.32" />
  <figcaption><strong>Fig. 2.32</strong> Figure from Chapter 2: It's all just code — Use a code snippet to write simple for loops<br><strong>Hình 2.32</strong> Hình từ Chapter 2: It's all just code — Dùng đoạn mẫu code để viết vòng lặp for đơn giản</figcaption>
</figure>

<h2><span class="hh-en">if/else statements make decisions</span> <span class="hh-vi">Lệnh if/else đưa ra quyết định</span></h2>

<Parallel>
<template #en>

Use if/else statements to tell your program to do certain things only when the conditions you set up are (or aren't) true. A lot of if/else statements check if two things are equal. That's when you use the == operator. That's different from the single equals sign (=) operator, which you use to set a value.

</template>
<template #vi>

Dùng lệnh if/else để bảo chương trình chỉ làm một việc nào đó khi điều kiện bạn đặt ra đúng (hoặc không đúng). Nhiều lệnh if/else kiểm tra xem hai thứ có bằng nhau không. Khi đó bạn dùng toán tử ==. Nó khác với toán tử dấu bằng đơn (=) dùng để gán giá trị.

</template>
</Parallel>

```
string message = ""; if (someValue == 24) { message = "The value was 24."; } Every if statement starts with a conditional test.
```

```
if (someValue == 24) { // You can have as many statements // as you want inside the brackets message = "The value was 24."; } else { message = "The value wasn't 24."; } if/else statements are pretty straightforward. If the conditional test is true, the program executes the statements between the first set of brackets. Otherwise, it executes the statements between the second set. Always use two equals signs to check if two things are equal to each other.
```

<figure id="fig-02-033" data-figs="2.33">
  <img src="/figs-vi/ch02/fig-02-033.jpg" alt="Fig. 2.33" />
  <figcaption><strong>Fig. 2.33</strong> Figure from Chapter 2: It's all just code — if/else statements make decisions<br><strong>Hình 2.33</strong> Hình từ Chapter 2: It's all just code — Lệnh if/else đưa ra quyết định</figcaption>
</figure>

<h2><span class="hh-en">Don't confuse the two equals sign operators!</span> <span class="hh-vi">Đừng nhầm hai toán tử dấu bằng!</span></h2>

<Parallel>
<template #en>

You use one equals sign (=) to set a variable's value, but two equals signs (==) to compare two variables. You won't believe how many bugs in programs-even ones made by experienced programmers!-are caused by using = instead of ==. If you see the IDE complain that you "cannot implicitly convert type 'int' to 'bool', that's probably what happened.

The statement inside executed only if the the curly brackets is test is true.

</template>
<template #vi>

Bạn dùng một dấu bằng (=) để gán giá trị cho biến, nhưng hai dấu bằng (==) để so sánh hai biến. Bạn sẽ không tin được có bao nhiêu lỗi trong chương trình — thậm chí của cả lập trình viên giàu kinh nghiệm! — do dùng = thay vì ==. Nếu IDE báo "cannot implicitly convert type 'int' to 'bool'", rất có thể đó là nguyên nhân.

Lệnh bên trong chỉ được thực thi nếu phép kiểm tra trong dấu ngoặc nhọn là đúng.

</template>
</Parallel>

<figure id="fig-02-034" data-figs="2.34">
  <img src="/figs-vi/ch02/fig-02-034.jpg" alt="Fig. 2.34" />
  <figcaption><strong>Fig. 2.34</strong> Figure from Chapter 2: It's all just code — Don't confuse the two equals sign operators!<br><strong>Hình 2.34</strong> Hình từ Chapter 2: It's all just code — Đừng nhầm hai toán tử dấu bằng!</figcaption>
</figure>

<figure id="fig-02-035" data-figs="2.35">
  <img src="/figs-vi/ch02/fig-02-035.jpg" alt="Fig. 2.35" />
  <figcaption><strong>Fig. 2.35</strong> Figure from Chapter 2: It's all just code — Don't confuse the two equals sign operators!<br><strong>Hình 2.35</strong> Hình từ Chapter 2: It's all just code — Đừng nhầm hai toán tử dấu bằng!</figcaption>
</figure>

<figure id="fig-02-036" data-figs="2.36">
  <img src="/figs-vi/ch02/fig-02-036.jpg" alt="Fig. 2.36" />
  <figcaption><strong>Fig. 2.36</strong> Figure from Chapter 2: It's all just code — Don't confuse the two equals sign operators!<br><strong>Hình 2.36</strong> Hình từ Chapter 2: It's all just code — Đừng nhầm hai toán tử dấu bằng!</figcaption>
</figure>

<Parallel>
<template #en>

Why do you think the left column and top row are given the number 0, not 1? Why is it OK to leave out the Grid.Row and Grid.Column properties for the top-left cell?

</template>
<template #vi>

Bạn nghĩ tại sao cột trái và hàng trên lại được đánh số 0 chứ không phải 1? Vì sao có thể bỏ qua thuộc tính Grid.Row và Grid.Column cho ô góc trên bên trái?

</template>
</Parallel>

<h2><span class="hh-en">Make each button do something</span> <span class="hh-vi">Làm mỗi nút bấm làm được việc gì đó</span></h2>

<Parallel>
<template #en>

Here's how your program is going to work. Each time you press one of the buttons, it will update the TextBlock at the bottom (which you named myLabel) with a different message. The way you'll do it is by adding code to each of the four event handler methods that you had the IDE generate for you. Let's get started!

</template>
<template #vi>

Đây là cách chương trình của bạn sẽ hoạt động. Mỗi khi bạn nhấn một trong các nút, nó cập nhật TextBlock ở dưới (bạn đã đặt tên myLabel) bằng một thông điệp khác nhau. Cách làm là thêm code vào từng trong bốn trình xử lý sự kiện mà IDE đã sinh cho bạn. Bắt đầu thôi!

</template>
</Parallel>

<figure id="fig-02-037" data-figs="2.37">
  <img src="/figs-vi/ch02/fig-02-037.jpg" alt="Fig. 2.37" />
  <figcaption><strong>Fig. 2.37</strong> Figure from Chapter 2: It's all just code — Make each button do something<br><strong>Hình 2.37</strong> Hình từ Chapter 2: It's all just code — Làm mỗi nút bấm làm được việc gì đó</figcaption>
</figure>

<Parallel>
<template #en>

When you see a "Do this!", pop open the IDE and follow along. We'll tell you exactly what to do, and point out what to look for to get the most out of the example we show you.

- Make button1 update the label. Go to the code for the button1\_Click() method and fill in the code below. This is your chance to really understand what every statement does, and why the program will show this output:

Here's the code for the button: x is a variable. The "int" part tells C# that it's an integer, and the rest of the statement sets its value to 3.

This line creates the output of the program: the updated text in the TextBlock named myLabel.

</template>
<template #vi>

Khi thấy "Làm ngay này!" (Do this!), hãy mở IDE và làm theo. Chúng tôi sẽ hướng dẫn đúng từng việc và chỉ bạn cần nhìn vào đâu để khai thác tối đa ví dụ.

- Làm button1 cập nhật nhãn. Vào code của phương thức button1_Click() và điền đoạn code dưới đây. Đây là cơ hội để bạn hiểu rõ từng lệnh làm gì, và vì sao chương trình cho ra kết quả này:

Đây là code của nút: x là một biến. Phần "int" báo cho C# biết nó là số nguyên, phần còn lại của lệnh gán giá trị 3 cho nó.

Dòng này tạo ra kết quả của chương trình: văn bản cập nhật trong TextBlock tên myLabel.

</template>
</Parallel>

<h2><span class="hh-en">A few helpful tips</span> <span class="hh-vi">Vài mẹo hữu ích</span></h2>

<Parallel>
<template #en>

- ≥ ≥ Don't forget that all your statements need to end in a semicolon:
- ≥ ≥ You can add comments to your code by starting them with two slashes:
- ≥ ≥ Variables are declared with a name and a type (there are plenty of types that you'll learn about in Chapter 4):
- ≥ ≥ The code for a class or a method goes between curly braces:
- ≥ ≥ Most of the time, extra whitespace is fine:

</template>
<template #vi>

- ≥ ≥ Đừng quên mọi lệnh đều phải kết thúc bằng dấu chấm phẩy:
- ≥ ≥ Bạn có thể thêm chú thích vào code bằng hai dấu gạch chéo ở đầu:
- ≥ ≥ Biến được khai báo với tên và kiểu (có nhiều kiểu bạn sẽ học ở Chương 4):
- ≥ ≥ Code của lớp hoặc phương thức nằm giữa dấu ngoặc nhọn:
- ≥ ≥ Hầu hết thời gian, khoảng trắng thừa đều không sao:

</template>
</Parallel>

```
name = "Joe";
```

```
// this text is ignored
```

```
int weight; // weight is an integer
```

```
public void Go() { // your code here }
```

```
int j = 1234 ;
```

<Parallel>
<template #en>

is the same as: int j = 1234; private void button1\_Click(object sender, RoutedEventArgs e)

{ } Run your program and make sure the output matches the screenshot on this page.

There's a built-in class called Math, and it's got a member called PI. Math lives in the System namespace, so the file this code came from needs to have a using System; line at the top.

Luckily, the IDE generated the using line for you.

</template>
<template #vi>

giống như: int j = 1234; private void button1_Click(object sender, RoutedEventArgs e)

{ } Chạy chương trình và đảm bảo kết quả khớp ảnh chụp màn hình trên trang này.

Có một lớp dựng sẵn tên Math, với một thành viên tên PI. Math nằm trong namespace System, nên tệp chứa đoạn code này cần có dòng using System; ở đầu.

May là IDE đã sinh dòng using cho bạn rồi.

</template>
</Parallel>

<h2><span class="hh-en">1</span> <span class="hh-vi">1</span></h2>

<Parallel>
<template #en>

// this is a comment string name = "Quentin"; int x = 3; x = x * 17; double d = Math.PI / 2; myLabel.Text = "name is " + name + "\nx is " + x + "\nd is " + d;

The \n is an escape sequence to add a line break to the TextBlock text.

</template>
<template #vi>

// this is a comment string name = "Quentin"; int x = 3; x = x * 17; double d = Math.PI / 2; myLabel.Text = "name is " + name + "\nx is " + x + "\nd is " + d;

\n là chuỗi thoát (escape sequence) để thêm xuống dòng vào văn bản TextBlock.

</template>
</Parallel>

<figure id="fig-02-038" data-figs="2.38">
  <img src="/figs-vi/ch02/fig-02-038.jpg" alt="Fig. 2.38" />
  <figcaption><strong>Fig. 2.38</strong> Figure from Chapter 2: It's all just code — 1<br><strong>Hình 2.38</strong> Hình từ Chapter 2: It's all just code — 1</figcaption>
</figure>

<h2><span class="hh-en">Set up conditions and see if they're true</span> <span class="hh-vi">Thiết lập điều kiện và kiểm tra đúng hay sai</span></h2>

<Parallel>
<template #en>

Use if/else statements to tell your program to do certain things only when the conditions you set up are (or aren't) true.

</template>
<template #vi>

Dùng lệnh if/else để bảo chương trình chỉ làm một việc nào đó khi điều kiện bạn đặt ra đúng (hoặc không đúng).

</template>
</Parallel>

<h2><span class="hh-en">Use logical operators to check conditions</span> <span class="hh-vi">Dùng toán tử logic để kiểm tra điều kiện</span></h2>

<Parallel>
<template #en>

You've just looked at the == operator, which you use to test whether two variables are equal. There are a few other operators, too. Don't worry about memorizing them right now-you'll get to know them over the next few chapters.

- ≥ ≥ The != operator works a lot like ==, except it's true if the two things you're comparing are not equal.
- ≥ ≥ You can use &gt; and &lt; to compare numbers and see if one is bigger or smaller than the other.
- ≥ ≥ The ==, !=, &gt;, and &lt; operators are called conditional operators. When you use them to test two variables or values, it's called performing a conditional test.
- ≥ ≥ You can combine individual conditional tests into one long test using the &amp;&amp; operator for AND and the || operator for OR. So to check if i equals 3 or j is less than 5, do (i == 3) || (j &lt; 5).

- Set a variable and then check its value. 2

</template>
<template #vi>

Bạn vừa xem toán tử ==, dùng để kiểm tra hai biến có bằng nhau không. Còn vài toán tử khác nữa. Đừng lo ghi nhớ ngay lúc này — bạn sẽ làm quen dần trong mấy chương tới.

- ≥ ≥ Toán tử != hoạt động giống ==, nhưng đúng khi hai thứ đang so sánh KHÔNG bằng nhau.
- ≥ ≥ Bạn dùng &gt; và &lt; để so sánh số, xem cái nào lớn hơn hay nhỏ hơn.
- ≥ ≥ Các toán tử ==, !=, &gt; và &lt; gọi là toán tử điều kiện. Khi dùng chúng để kiểm tra hai biến hoặc hai giá trị, gọi là thực hiện phép kiểm tra điều kiện.
- ≥ ≥ Bạn có thể ghép nhiều phép kiểm tra thành một phép dài bằng toán tử &amp;&amp; cho AND và || cho OR. Để kiểm tra i bằng 3 hoặc j nhỏ hơn 5, viết (i == 3) || (j &lt; 5).

- Gán giá trị cho một biến rồi kiểm tra giá trị đó. 2

</template>
</Parallel>

<Parallel>
<template #en>

Here's the code for the second button. It's an if/else statement that checks an integer variable called x to see if it's equal to 10.

Make sure you stop your program before you do this-the IDE won't let you edit the code while the program's running. You can stop it by closing the window, using the stop button on the toolbar, or selecting Stop Debugging from the Debug menu.

</template>
<template #vi>

Đây là code của nút thứ hai. Đó là lệnh if/else kiểm tra một biến số nguyên tên x xem có bằng 10 không.

Nhớ dừng chương trình trước khi làm việc này — IDE không cho sửa code khi chương trình đang chạy. Bạn có thể dừng bằng cách đóng cửa sổ, nhấn nút Stop trên thanh công cụ, hoặc chọn Stop Debugging từ menu Debug.

</template>
</Parallel>

<figure id="fig-02-039" data-figs="2.39">
  <img src="/figs-vi/ch02/fig-02-039.jpg" alt="Fig. 2.39" />
  <figcaption><strong>Fig. 2.39</strong> Figure from Chapter 2: It's all just code — Use logical operators to check conditions<br><strong>Hình 2.39</strong> Hình từ Chapter 2: It's all just code — Dùng toán tử logic để kiểm tra điều kiện</figcaption>
</figure>

<figure id="fig-02-040" data-figs="2.40">
  <img src="/figs-vi/ch02/fig-02-040.jpg" alt="Fig. 2.40" />
  <figcaption><strong>Fig. 2.40</strong> Figure from Chapter 2: It's all just code — Use logical operators to check conditions<br><strong>Hình 2.40</strong> Hình từ Chapter 2: It's all just code — Dùng toán tử logic để kiểm tra điều kiện</figcaption>
</figure>

<figure id="fig-02-041" data-figs="2.41">
  <img src="/figs-vi/ch02/fig-02-041.jpg" alt="Fig. 2.41" />
  <figcaption><strong>Fig. 2.41</strong> Figure from Chapter 2: It's all just code — Use logical operators to check conditions<br><strong>Hình 2.41</strong> Hình từ Chapter 2: It's all just code — Dùng toán tử logic để kiểm tra điều kiện</figcaption>
</figure>

<Parallel>
<template #en>

When you use a conditional operator to compare two numbers, it's called a conditional test.

</template>
<template #vi>

Khi bạn dùng toán tử điều kiện để so sánh hai số, đó gọi là một phép kiểm tra điều kiện (conditional test).

</template>
</Parallel>

<h2><span class="hh-en">Add another conditional test. 3</span> <span class="hh-vi">Thêm một phép kiểm tra điều kiện nữa. 3</span></h2>

<Parallel>
<template #en>

The third button makes this output. Then change it so someValue is set to 3 instead of 4. The TextBlock gets updated twice, but it happens so fast that you can't see it. Put a breakpoint on the first statement and step through the method, using Alt-Tab to switch to the app and back to make sure the TextBlock gets updated.

This line checks someValue to see if it's equal to 3, and then it checks to make sure name is "Joe".

</template>
<template #vi>

Nút thứ ba cho ra kết quả này. Rồi đổi để someValue gán bằng 3 thay vì 4. TextBlock được cập nhật hai lần, nhưng nhanh đến mức bạn không kịp thấy. Đặt điểm ngắt ở lệnh đầu tiên và chạy từng bước qua phương thức, dùng Alt-Tab để chuyển qua ứng dụng rồi quay lại nhằm chắc chắn TextBlock được cập nhật.

Dòng này kiểm tra someValue có bằng 3 không, rồi lại kiểm tra name có phải "Joe" không.

</template>
</Parallel>

```
private void button3_Click(object sender, RoutedEventArgs e) { int someValue = 4; string name = "Bobbo Jr."; if ((someValue == 3) && (name == "Joe")) { myLabel.Text = "x is 3 and the name is Joe"; } myLabel.Text = "this line runs no matter what"; }
```

<h2><span class="hh-en">Add loops to your program. 4</span> <span class="hh-vi">Thêm vòng lặp vào chương trình. 4</span></h2>

<Parallel>
<template #en>

Here's the code for the last button. It's got two loops. The first is a while loop, which repeats the statements inside the brackets as long as the condition is true-do something while this is true. The second one is a for loop. Take a look and see how it works.

</template>
<template #vi>

Đây là code của nút cuối. Nó có hai vòng lặp. Thứ nhất là vòng while, lặp các lệnh trong dấu ngoặc nhọn miễn là điều kiện còn đúng — làm điều gì đó trong khi điều này còn đúng. Thứ hai là vòng for. Nhìn kỹ xem nó hoạt động thế nào.

</template>
</Parallel>

<figure id="fig-02-042" data-figs="2.42">
  <img src="/figs-vi/ch02/fig-02-042.jpg" alt="Fig. 2.42" />
  <figcaption><strong>Fig. 2.42</strong> Figure from Chapter 2: It's all just code — Add loops to your program. 4<br><strong>Hình 2.42</strong> Hình từ Chapter 2: It's all just code — Thêm vòng lặp vào chương trình. 4</figcaption>
</figure>

<Parallel>
<template #en>

Before you click on the button, read through the code and try to figure out what the TextBlock will show. Then click the button and see if you were right!

</template>
<template #vi>

Trước khi nhấn nút, đọc qua code và đoán xem TextBlock sẽ hiện gì. Rồi nhấn nút và xem bạn đoán đúng không!

</template>
</Parallel>

<figure id="fig-02-043" data-figs="2.43">
  <img src="/figs-vi/ch02/fig-02-043.jpg" alt="Fig. 2.43" />
  <figcaption><strong>Fig. 2.43</strong> Figure from Chapter 2: It's all just code — Add loops to your program. 4<br><strong>Hình 2.43</strong> Hình từ Chapter 2: It's all just code — Thêm vòng lặp vào chương trình. 4</figcaption>
</figure>

<figure id="fig-02-044" data-figs="2.44">
  <img src="/figs-vi/ch02/fig-02-044.jpg" alt="Fig. 2.44" />
  <figcaption><strong>Fig. 2.44</strong> Figure from Chapter 2: It's all just code — Add loops to your program. 4<br><strong>Hình 2.44</strong> Hình từ Chapter 2: It's all just code — Thêm vòng lặp vào chương trình. 4</figcaption>
</figure>

<figure id="fig-02-045" data-figs="2.45">
  <img src="/figs-vi/ch02/fig-02-045.jpg" alt="Fig. 2.45" />
  <figcaption><strong>Fig. 2.45</strong> Figure from Chapter 2: It's all just code — Add loops to your program. 4<br><strong>Hình 2.45</strong> Hình từ Chapter 2: It's all just code — Thêm vòng lặp vào chương trình. 4</figcaption>
</figure>

<Parallel>
<template #en>

Let's get a little more practice with conditional tests and loops. Take a look at the code below. Circle the conditional tests, and fill in the blanks so that the comments correctly describe the code that's being run.

</template>
<template #vi>

Hãy luyện thêm với phép kiểm tra điều kiện và vòng lặp. Nhìn đoạn code dưới đây. Khoanh tròn các phép kiểm tra điều kiện, rồi điền vào chỗ trống để chú thích mô tả đúng code đang chạy.

</template>
</Parallel>

```
int result = 0; // this variable will hold the final result int x = 6; // declare a variable x and while (x > 3) { // execute these statements as long as result = result + x; // add x x = x - 1; // subtract } for (int z = 1; z < 3; z = z + 1) { // start the loop by // keep looping as long as // after each loop, result = result + z; // } // The next statement will update a TextBlock with text that says // myLabel.Text = "The result is " + result; set it to 6 We filled in the first one for you.
```

<h2><span class="hh-en">More about conditional tests</span> <span class="hh-vi">Thêm về phép kiểm tra điều kiện</span></h2>

<Parallel>
<template #en>

You can do simple conditional tests by checking the value of a variable using a comparison operator. Here's how you compare two ints, x and y:

</template>
<template #vi>

Bạn có thể làm phép kiểm tra điều kiện đơn giản bằng cách so sánh giá trị biến với một toán tử so sánh. Đây là cách so sánh hai int, x và y:

</template>
</Parallel>

```
x < y (less than) x > y (greater than) x == y (equals - and yes, with two equals signs)
```

<Parallel>
<template #en>

These are the ones you'll use most often.

</template>
<template #vi>

Đây là những cái bạn sẽ dùng thường xuyên nhất.

</template>
</Parallel>

<figure id="fig-02-046" data-figs="2.46">
  <img src="/figs-vi/ch02/fig-02-046.jpg" alt="Fig. 2.46" />
  <figcaption><strong>Fig. 2.46</strong> Figure from Chapter 2: It's all just code — More about conditional tests<br><strong>Hình 2.46</strong> Hình từ Chapter 2: It's all just code — Thêm về phép kiểm tra điều kiện</figcaption>
</figure>

<figure id="fig-02-047" data-figs="2.47">
  <img src="/figs-vi/ch02/fig-02-047.jpg" alt="Fig. 2.47" />
  <figcaption><strong>Fig. 2.47</strong> Figure from Chapter 2: It's all just code — More about conditional tests<br><strong>Hình 2.47</strong> Hình từ Chapter 2: It's all just code — Thêm về phép kiểm tra điều kiện</figcaption>
</figure>

<h2><span class="hh-en">Loop #1</span> <span class="hh-vi">Vòng lặp #1</span></h2>

<h2><span class="hh-en">Wait up! There's a flaw in your logic. What happens to my loop if I write a conditional test that never becomes false?</span> <span class="hh-vi">Khoan đã! Logic của bạn có lỗi. Điều gì xảy ra với vòng lặp nếu điều kiện không bao giờ sai?</span></h2>

<h2><span class="hh-en">Then your loop runs forever!</span> <span class="hh-vi">Khi đó vòng lặp chạy mãi mãi!</span></h2>

<Parallel>
<template #en>

Every time your program runs a conditional test, the result is either true or false. If it's true, then your program goes through the loop one more time. Every loop should have code that, if it's run enough times, should cause the conditional test to eventually return false. But if it doesn't, then the loop will keep running until you kill the program or turn the computer off !

This is sometimes called an infinite loop, and there are actually times when you'll want to use one in your program.

Here are a few loops. Write down if each loop will repeat forever or eventually end. If it's going to end, how many times will it loop?

</template>
<template #vi>

Mỗi khi chương trình chạy một phép kiểm tra điều kiện, kết quả là đúng hoặc sai. Nếu đúng, chương trình đi thêm một vòng lặp nữa. Mỗi vòng lặp nên có code mà nếu chạy đủ số lần sẽ khiến điều kiện cuối cùng trả về sai. Nhưng nếu không, vòng lặp sẽ chạy mãi cho tới khi bạn tắt chương trình hoặc tắt máy!

Đôi khi người ta gọi đó là vòng lặp vô hạn, và thực tế có lúc bạn sẽ muốn dùng nó trong chương trình.

Dưới đây là vài vòng lặp. Hãy ghi lại xem mỗi vòng chạy mãi hay sẽ kết thúc. Nếu kết thúc, nó lặp bao nhiêu lần?

</template>
</Parallel>

<h2><span class="hh-en">Loop #3</span> <span class="hh-vi">Vòng lặp #3</span></h2>

<h2><span class="hh-en">Loop #5</span> <span class="hh-vi">Vòng lặp #5</span></h2>

```
int count = 5; while (count > 0) { count = count * 3; count = count * -1; } Loop #2 int i = 0; int count = 2; while (i == 0) { count = count * 3; count = count * -1; } int j = 2; for (int i = 1; i < 100; i = i * 2) { j = j - 1; while (j < 25) { j = j + 5; } } int p = 2; for (int q = 2; q < 32; q = q * 2) { while (p < q) { p = p * 2; } q = p - q; } Loop #4 while (true) { int i = 1;} Hint: p starts out equal to 2. Think about when the iterator "p = p * 2" is executed. For Loop #3, how many times will this statement be executed? For Loop #5, how many times will this statement be executed?
```

<Parallel>
<template #en>

Remember, a for loop always runs the conditional test at the beginning of the block, and the iterator at the end of the block.

Can you think of a reason that you'd want to write a loop that never stops running?

Let's get a little more practice with conditional tests and loops. Take a look at the code below. Circle the conditional tests, and fill in the blanks so that the comments correctly describe the code that's being run.

</template>
<template #vi>

Nhớ rằng vòng for luôn chạy phép kiểm tra điều kiện ở đầu khối, và bước lặp (iterator) ở cuối khối.

Bạn có nghĩ ra lý do gì khiến mình muốn viết một vòng lặp không bao giờ dừng không?

Hãy luyện thêm với phép kiểm tra điều kiện và vòng lặp. Nhìn đoạn code dưới đây. Khoanh tròn các phép kiểm tra điều kiện, rồi điền vào chỗ trống để chú thích mô tả đúng code đang chạy.

</template>
</Parallel>

<figure id="fig-02-048" data-figs="2.48">
  <img src="/figs-vi/ch02/fig-02-048.jpg" alt="Fig. 2.48" />
  <figcaption><strong>Fig. 2.48</strong> Figure from Chapter 2: It's all just code — Loop #5<br><strong>Hình 2.48</strong> Hình từ Chapter 2: It's all just code — Vòng lặp #5</figcaption>
</figure>

<figure id="fig-02-049" data-figs="2.49">
  <img src="/figs-vi/ch02/fig-02-049.jpg" alt="Fig. 2.49" />
  <figcaption><strong>Fig. 2.49</strong> Figure from Chapter 2: It's all just code — Loop #5<br><strong>Hình 2.49</strong> Hình từ Chapter 2: It's all just code — Vòng lặp #5</figcaption>
</figure>

```
int result = 0; // this variable will hold the final result int x = 6; // declare a variable x and while (x > 3) { // execute these statements as long as result = result + x; // add x x = x - 1; // subtract } for (int z = 1; z < 3; z = z + 1) { // start the loop by // keep looping as long as // after each loop, result = result + z; // } // The next statement will update a TextBlock with text that says // myLabel.Text = "The result is " + result; set it to 6 x is greater than 3 to the result variable 1 from the value of x declaring a variable z and setting it to 1 z is less than 3 add 1 to z The result is 18 add the value of z to result This loop runs twice-first with z set to 1, and then a second time with z set to 2. Once it hits 3, it's no longer less than 3, so the loop stops.
```

<figure id="fig-02-050" data-figs="2.50">
  <img src="/figs-vi/ch02/fig-02-050.jpg" alt="Fig. 2.50" />
  <figcaption><strong>Fig. 2.50</strong> Figure from Chapter 2: It's all just code — Loop #5<br><strong>Hình 2.50</strong> Hình từ Chapter 2: It's all just code — Vòng lặp #5</figcaption>
</figure>

<Parallel>
<template #en>

Loop #1 This loop executes once Loop #2 This loop runs forever Here are a few loops. Write down if each loop will repeat forever or eventually end. If it's going to end, how many times will it loop?

Loop #3 This loop executes 7 times Loop #4 Another infinite loop Loop #5 This loop executes 8 times

</template>
<template #vi>

Vòng lặp #1 Chạy đúng một lần Vòng lặp #2 Chạy mãi mãi Dưới đây là vài vòng lặp. Hãy ghi lại xem mỗi vòng chạy mãi hay sẽ kết thúc. Nếu kết thúc, nó lặp bao nhiêu lần?

Vòng lặp #3 Chạy 7 lần Vòng lặp #4 Một vòng lặp vô hạn khác Vòng lặp #5 Chạy 8 lần

</template>
</Parallel>

<figure id="fig-02-051" data-figs="2.51">
  <img src="/figs-vi/ch02/fig-02-051.jpg" alt="Fig. 2.51" />
  <figcaption><strong>Fig. 2.51</strong> Figure from Chapter 2: It's all just code — Loop #5<br><strong>Hình 2.51</strong> Hình từ Chapter 2: It's all just code — Vòng lặp #5</figcaption>
</figure>

<Parallel>
<template #en>

Take the time to really figure this one out. Here's a perfect opportunity to try out the debugger on your own! Set a breakpoint on the statement q = p - q;. Add watches for the variables p and q and step through the loop.

</template>
<template #vi>

Dành thời gian suy nghĩ kỹ cái này. Đây là cơ hội tuyệt vời để tự thử trình gỡ lỗi! Đặt điểm ngắt ở lệnh q = p - q;. Thêm Watch cho p và q rồi chạy từng bước qua vòng lặp.

</template>
</Parallel>

<h2><span class="hh-en">Q: Is every statement always in a class?</span> <span class="hh-vi">Hỏi: Mọi lệnh có luôn nằm trong một lớp không?</span></h2>

<Parallel>
<template #en>

A: Yes. Any time a C# program does something, it's because statements were executed. Those statements are a part of classes, and those classes are a part of namespaces. Even when it looks like something is not a statement in a class-like when you use the designer to set a property on a control on your page-if you search through your code you'll find that the IDE added or changed statements inside a class somewhere.

</template>
<template #vi>

Đ: Đúng. Bất cứ khi nào chương trình C# làm việc gì, đó là do các lệnh được thực thi. Những lệnh đó thuộc về các lớp, và các lớp thuộc về namespace. Ngay cả khi trông có vẻ không phải lệnh trong lớp — như khi bạn dùng designer để đặt thuộc tính cho điều khiển trên trang — nếu tìm trong code, bạn sẽ thấy IDE đã thêm hoặc đổi lệnh ở đâu đó trong một lớp.

</template>
</Parallel>

<h2><span class="hh-en">Q: Are there any namespaces I'm not allowed to use? Are there any I have to use?</span> <span class="hh-vi">Hỏi: Có namespace nào mình không được dùng không? Có cái nào bắt buộc phải dùng không?</span></h2>

<Parallel>
<template #en>

A: Yes, there are a few namespaces that will technically work, but which you should avoid. Notice how all of the using lines at the top of your C# class files always said System? That's because there's a System namespace that's used by the Windows Store API and the .NET Framework. It's where you find all of your important tools to add power to your programs, like System.Linq, which lets you manipulate sequences of data, and System.IO, which lets you work with files and data streams. But for the most part, you can choose any name you want for a namespace (as long as it only has letters, numbers, and underscores). When you create a new program, the IDE will automatically choose a namespace for you based on the program's name.

</template>
<template #vi>

Đ: Đúng, có vài namespace về mặt kỹ thuật vẫn chạy được nhưng bạn nên tránh. Chú ý các dòng using ở đầu tệp lớp C# luôn là System? Đó là vì có một namespace System được Windows Store API và .NET Framework dùng. Nơi đó chứa mọi công cụ quan trọng tăng sức mạnh cho chương trình, như System.Linq để thao tác chuỗi dữ liệu, hay System.IO để làm việc với tệp và luồng dữ liệu. Nhưng phần lớn bạn có thể đặt tên bất kỳ cho namespace (miễn chỉ gồm chữ cái, số và dấu gạch dưới). Khi tạo chương trình mới, IDE tự chọn namespace dựa theo tên chương trình.

</template>
</Parallel>

<h2><span class="hh-en">Q: I still don't get why I need this partial class stuff.</span> <span class="hh-vi">Hỏi: Mình vẫn chưa hiểu vì sao cần cái partial class đó.</span></h2>

<Parallel>
<template #en>

A: Partial classes are how you can spread the code for one class between more than one file. The IDE does that when it creates a page-it keeps the code you edit in one file (like MainPage. xaml), and the code it modifies automatically for you in another file (MainPage.xaml.cs). You don't need to do that with a namespace, though. One namespace can span two, three, or a dozen or more files. Just put the namespace declaration at the top of the file, and everything within the curly brackets after the declaration is inside the same namespace. One more thing: you can have more than one class in a file. And you can have more than one namespace in a file. You'll learn a lot more about classes in the next few chapters.

</template>
<template #vi>

Đ: Lớp một phần (partial class) là cách bạn chia code của một lớp sang nhiều tệp. IDE làm vậy khi tạo trang: nó giữ code bạn chỉnh sửa ở một tệp (như MainPage. xaml) và code nó tự sửa ở tệp khác (MainPage.xaml.cs). Với namespace thì không cần làm thế. Một namespace có thể trải qua hai, ba hay chục tệp trở lên. Chỉ cần đặt khai báo namespace ở đầu tệp, mọi thứ trong dấu ngoặc nhọn sau khai báo đều thuộc cùng namespace. Thêm một điểm: bạn có thể có nhiều lớp trong một tệp, và cũng có thể có nhiều namespace trong một tệp. Bạn sẽ học thêm nhiều về lớp ở mấy chương tới.

</template>
</Parallel>

<Parallel>
<template #en>

Q: Let's say I drag something onto my page, so the IDE generates a bunch of code automatically. What happens to that code if I click Undo?

A: The best way to answer this question is to try it! Give it a shotdo something where the IDE generates some code for you. Drag a button on a page, change properties. Then try to undo it. What happens? For most simple things, you'll see that the IDE is smart enough to undo it itself. (For some more complex things, like working with databases, you might be given a warning message that you're about to make a change that the IDE can't undo. You won't see any of those in this book.)

</template>
<template #vi>

Hỏi: Giả sử mình kéo thứ gì đó lên trang, IDE tự sinh một loạt code. Chuyện gì xảy ra với đoạn code đó nếu mình nhấn Undo?

Đ: Cách trả lời tốt nhất là tự thử! Làm một thao tác khiến IDE sinh code cho bạn. Kéo một nút bấm lên trang, đổi thuộc tính. Rồi thử Undo. Chuyện gì xảy ra? Với hầu hết thao tác đơn giản, bạn sẽ thấy IDE đủ thông minh để tự hoàn tác. (Với vài thao tác phức tạp hơn như làm việc với cơ sở dữ liệu, IDE có thể hiện cảnh báo rằng thay đổi này không thể hoàn tác. Cuốn sách này không có trường hợp đó.)

</template>
</Parallel>

<h2><span class="hh-en">Q: So exactly how careful do I have to be with the code that's automatically generated by the IDE?</span> <span class="hh-vi">Hỏi: Vậy chính xác thì mình phải cẩn thận đến mức nào với code do IDE tự sinh?</span></h2>

<Parallel>
<template #en>

A: You should generally be pretty careful. It's really useful to know what the IDE is doing to your code, and once in a while you'll need to know what's in there in order to solve a serious problem. But in almost all cases, you'll be able to do everything you need to do through the IDE.

</template>
<template #vi>

Đ: Nhìn chung bạn nên khá cẩn thận. Biết IDE đang làm gì với code của mình là rất hữu ích, và đôi lúc bạn cần biết bên trong có gì để giải quyết vấn đề nghiêm trọng. Nhưng trong gần như mọi trường hợp, bạn vẫn làm được mọi việc cần thiết qua IDE.

</template>
</Parallel>

<figure id="fig-02-052" data-figs="2.52">
  <img src="/figs-vi/ch02/fig-02-052.jpg" alt="Fig. 2.52" />
  <figcaption><strong>Fig. 2.52</strong> Figure from Chapter 2: It's all just code — Q: So exactly how careful do I have to be with the code that's automatically generated by the IDE?<br><strong>Hình 2.52</strong> Hình từ Chapter 2: It's all just code — Hỏi: Vậy chính xác thì mình phải cẩn thận đến mức nào với code do IDE tự sinh?</figcaption>
</figure>

<Parallel>
<template #en>

- ¢ ¢ You tell your program to perform actions using statements. Statements are always part of classes, and every class is in a namespace.
- ¢ ¢ Every statement ends with a semicolon (;).
- ¢ ¢ When you use the visual tools in the Visual Studio IDE, it automatically adds or changes code in your program.
- ¢ ¢ Code blocks are surrounded by curly braces { }. Classes, while loops, if/else statements, and lots of other kinds of statements use those blocks.
- ¢ ¢ A conditional test is either true or false. You use conditional tests to determine when a loop ends, and which block of code to execute in an if/else statement.
- ¢ ¢ Any time your program needs to store some data, you use a variable. Use = to assign a variable, and == to test if two variables are equal.

</template>
<template #vi>

- ¢ ¢ Bạn bảo chương trình thực hiện hành động bằng các lệnh. Lệnh luôn thuộc về lớp, và mỗi lớp nằm trong một namespace.
- ¢ ¢ Mọi lệnh kết thúc bằng dấu chấm phẩy (;).
- ¢ ¢ Khi dùng công cụ trực quan trong Visual Studio IDE, IDE tự thêm hoặc đổi code trong chương trình.
- ¢ ¢ Khối code được bao bởi dấu ngoặc nhọn { }. Lớp, vòng while, lệnh if/else và nhiều loại lệnh khác dùng các khối này.
- ¢ ¢ Phép kiểm tra điều kiện hoặc đúng hoặc sai. Bạn dùng nó để xác định khi nào vòng lặp kết thúc, và khối code nào được chạy trong if/else.
- ¢ ¢ Bất cứ khi nào chương trình cần lưu dữ liệu, bạn dùng biến. Dùng = để gán biến, và == để kiểm tra hai biến có bằng nhau.

</template>
</Parallel>

<Parallel>
<template #en>

- ¢ ¢ A while loop runs everything within its block (defined by curly braces) as long as the conditional test is true.
- ¢ ¢ If the conditional test is false, the while loop code block won't run, and execution will move down to the code immediately after the loop block.

</template>
<template #vi>

- ¢ ¢ Vòng while chạy mọi thứ trong khối (giới hạn bởi dấu ngoặc nhọn) miễn là phép kiểm tra điều kiện còn đúng.
- ¢ ¢ Nếu điều kiện sai, khối code của while không chạy, và luồng thực thi chuyển xuống ngay đoạn code sau khối lặp.

</template>
</Parallel>

<figure id="fig-02-053" data-figs="2.53">
  <img src="/figs-vi/ch02/fig-02-053.jpg" alt="Fig. 2.53" />
  <figcaption><strong>Fig. 2.53</strong> Figure from Chapter 2: It's all just code — Q: So exactly how careful do I have to be with the code that's automatically generated by the IDE?<br><strong>Hình 2.53</strong> Hình từ Chapter 2: It's all just code — Hỏi: Vậy chính xác thì mình phải cẩn thận đến mức nào với code do IDE tự sinh?</figcaption>
</figure>

<figure id="fig-02-054" data-figs="2.54">
  <img src="/figs-vi/ch02/fig-02-054.jpg" alt="Fig. 2.54" />
  <figcaption><strong>Fig. 2.54</strong> Figure from Chapter 2: It's all just code — Q: So exactly how careful do I have to be with the code that's automatically generated by the IDE?<br><strong>Hình 2.54</strong> Hình từ Chapter 2: It's all just code — Hỏi: Vậy chính xác thì mình phải cẩn thận đến mức nào với code do IDE tự sinh?</figcaption>
</figure>

<h2><span class="hh-en">Pool Puzzle</span> <span class="hh-vi">Câu đố hồ bơi (Pool Puzzle)</span></h2>

<Parallel>
<template #en>

Your job is to take code snippets from the pool and place them into the blank lines in the code. You may not use the same snippet more than once, and you won't need to use all the snippets. Your goal is to make a class that will compile and run. Don't be fooled-this one's harder than it looks.

</template>
<template #vi>

Nhiệm vụ của bạn là lấy các mảnh code từ "hồ" và đặt vào các dòng trống trong code. Không được dùng cùng một mảnh hai lần, và bạn không cần dùng hết mọi mảnh. Mục tiêu là tạo một lớp biên dịch và chạy được. Đừng bị lừa — cái này khó hơn vẻ ngoài đấy.

</template>
</Parallel>

<figure id="fig-02-055" data-figs="2.55">
  <img src="/figs-vi/ch02/fig-02-055.jpg" alt="Fig. 2.55" />
  <figcaption><strong>Fig. 2.55</strong> Figure from Chapter 2: It's all just code — Pool Puzzle<br><strong>Hình 2.55</strong> Hình từ Chapter 2: It's all just code — Câu đố hồ bơi (Pool Puzzle)</figcaption>
</figure>

<h2><span class="hh-en">Output</span> <span class="hh-vi">Kết quả</span></h2>

<figure id="fig-02-056" data-figs="2.56">
  <img src="/figs-vi/ch02/fig-02-056.jpg" alt="Fig. 2.56" />
  <figcaption><strong>Fig. 2.56</strong> Figure from Chapter 2: It's all just code — Output<br><strong>Hình 2.56</strong> Hình từ Chapter 2: It's all just code — Kết quả</figcaption>
</figure>

<Parallel>
<template #en>

We included these Pool Puzzle exercises throughout the book to give your brain an extra-tough workout. If you're the kind of person who loves twisty little logic puzzles, then you'll love this one. If you're not, give it a shot anyway-but don't be afraid to look at the answer to figure out what's going on. And if you're stumped by a pool puzzle, definitely move on.

} int x = 0; string poem = ""; while ( \_\_\_\_\_\_\_\_\_\_ ) { \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_ if ( x &lt; 1 ) { \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_ } \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_ if ( \_\_\_\_\_\_\_\_\_\_ ) { \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_ \_\_\_\_\_\_\_\_\_\_\_ } if ( x == 1 ) { \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_ } if ( \_\_\_\_\_\_\_\_\_\_\_ ) { \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_ } \_\_\_\_\_\_\_\_\_\_\_\_ \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

</template>
<template #vi>

Chúng tôi đưa bài Câu đố hồ bơi (Pool Puzzle) này xuyên suốt sách để tập thêm cho não bạn. Nếu bạn là người mê mấy câu đố logic xoắn não, bạn sẽ rất thích cái này. Nếu không, vẫn cứ thử một lượt — nhưng đừng ngại xem đáp án để hiểu chuyện gì đang xảy ra. Và nếu bị bí với pool puzzle, cứ thoải mái bỏ qua nhé.

} int x = 0; string poem = ""; while ( __________ ) { _____________________________ if ( x &lt; 1 ) { ___________________________ } _____________________________ if ( __________ ) { ____________________________ ___________ } if ( x == 1 ) { ____________________________ } if ( ___________ ) { ____________________________ } ____________ __________________

</template>
</Parallel>

<figure id="fig-02-057" data-figs="2.57">
  <img src="/figs-vi/ch02/fig-02-057.jpg" alt="Fig. 2.57" />
  <figcaption><strong>Fig. 2.57</strong> Figure from Chapter 2: It's all just code — Output<br><strong>Hình 2.57</strong> Hình từ Chapter 2: It's all just code — Kết quả</figcaption>
</figure>

<figure id="fig-02-058" data-figs="2.58">
  <img src="/figs-vi/ch02/fig-02-058.jpg" alt="Fig. 2.58" />
  <figcaption><strong>Fig. 2.58</strong> Figure from Chapter 2: It's all just code — Output<br><strong>Hình 2.58</strong> Hình từ Chapter 2: It's all just code — Kết quả</figcaption>
</figure>

<Parallel>
<template #en>

Time to get some practice using if/else statements. Can you build this program?

</template>
<template #vi>

Đến lúc luyện dùng lệnh if/else rồi. Bạn có xây được chương trình này không?

</template>
</Parallel>

<h2><span class="hh-en">Here's the XAML code for the grid:</span> <span class="hh-vi">Đây là mã XAML của lưới:</span></h2>

<Parallel>
<template #en>

We added line breaks as usual to make it easier to read on the page.

</template>
<template #vi>

Chúng tôi thêm xuống dòng như thường để dễ đọc trên trang hơn.

</template>
</Parallel>

```
<Grid Background="{StaticResource ApplicationPageBackgroundThemeBrush}"> <Grid.RowDefinitions> <RowDefinition/> <RowDefinition/> </Grid.RowDefinitions> <Grid.ColumnDefinitions> <ColumnDefinition/> <ColumnDefinition/> </Grid.ColumnDefinitions> <Button x:Name="changeText" Content="Change the label if checked" HorizontalAlignment="Center" Click="changeText_Click"/> <CheckBox x:Name="enableCheckbox" Content="Enable label changing" HorizontalAlignment="Center" IsChecked="true" Grid.Column="1"/> <TextBlock x:Name="labelToChange" Grid.Row="1" TextWrapping="Wrap" Text="Press the button to set my text" HorizontalAlignment="Center" VerticalAlignment="Center" Grid.ColumnSpan="2"/> </Grid> If you double-clicked the button in the designer before you set its name, it may have created a Click event handler method called Button_Click_1() instead of changeText_Click().
```

<h2><span class="hh-en">And here's the C# code for the button's event handler method:</span> <span class="hh-vi">Và đây là mã C# cho trình xử lý sự kiện của nút bấm:</span></h2>

```
private void changeText_Click(object sender, RoutedEventArgs e) { if (enableCheckbox.IsChecked == true) { if (labelToChange.Text == "Right") { labelToChange.Text = "Left"; labelToChange.HorizontalAlignment = HorizontalAlignment.Left; } else { labelToChange.Text = "Right"; labelToChange.HorizontalAlignment = HorizontalAlignment.Right; } } else { labelToChange.Text = "Text changing is disabled"; labelToChange.HorizontalAlignment = HorizontalAlignment.Center; } }
```

<figure id="fig-02-059" data-figs="2.59">
  <img src="/figs-vi/ch02/fig-02-059.jpg" alt="Fig. 2.59" />
  <figcaption><strong>Fig. 2.59</strong> Figure from Chapter 2: It's all just code — And here's the C# code for the button's event handler method:<br><strong>Hình 2.59</strong> Hình từ Chapter 2: It's all just code — Và đây là mã C# cho trình xử lý sự kiện của nút bấm:</figcaption>
</figure>

<figure id="fig-02-060" data-figs="2.60">
  <img src="/figs-vi/ch02/fig-02-060.jpg" alt="Fig. 2.60" />
  <figcaption><strong>Fig. 2.60</strong> Figure from Chapter 2: It's all just code — And here's the C# code for the button's event handler method:<br><strong>Hình 2.60</strong> Hình từ Chapter 2: It's all just code — Và đây là mã C# cho trình xử lý sự kiện của nút bấm:</figcaption>
</figure>

<figure id="fig-02-061" data-figs="2.61">
  <img src="/figs-vi/ch02/fig-02-061.jpg" alt="Fig. 2.61" />
  <figcaption><strong>Fig. 2.61</strong> Figure from Chapter 2: It's all just code — And here's the C# code for the button's event handler method:<br><strong>Hình 2.61</strong> Hình từ Chapter 2: It's all just code — Và đây là mã C# cho trình xử lý sự kiện của nút bấm:</figcaption>
</figure>

<h2><span class="hh-en">Pool Puzzle Solution</span> <span class="hh-vi">Đáp án Câu đố hồ bơi</span></h2>

```
int x = 0; string poem = ""; while ( x < 4 ) { poem = poem + "a"; if ( x < 1 ) { poem = poem + " "; } poem = poem + "n"; if ( x > 1 ) { poem = poem + " oyster"; x = x + 2; } if ( x == 1 ) { poem = poem + "noys "; } if ( x < 1 ) { poem = poem + "oise "; } x = x + 1; } output.Text = poem;
```

<Parallel>
<template #en>

Did you get a different solution? Type it into the IDE and see if it works! There's more than one correct solution to the pool puzzle.

</template>
<template #vi>

Bạn ra đáp án khác à? Gõ vào IDE xem có chạy được không nhé! Câu đố hồ bơi có hơn một đáp án đúng.

</template>
</Parallel>

<h2><span class="hh-en">Windows Desktop apps are easy to build</span> <span class="hh-vi">Ứng dụng Windows Desktop dễ xây dựng</span></h2>

<Parallel>
<template #en>

Windows 8 brought Windows Store apps, and that gave everyone a totally new way to use software on Windows. But that's not the only kind of program that you can create with Visual Studio. You can use Visual Studio for Windows Desktop to build Windows Desktop applications that run in windows on your Windows 8 desktop.

</template>
<template #vi>

Windows 8 mang đến ứng dụng Windows Store, cho mọi người cách hoàn toàn mới để dùng phần mềm trên Windows. Nhưng đó không phải loại chương trình duy nhất bạn tạo được với Visual Studio. Bạn có thể dùng Visual Studio for Windows Desktop để xây ứng dụng Windows Desktop chạy trong cửa sổ trên desktop Windows 8.

</template>
</Parallel>

<figure id="fig-02-062" data-figs="2.62">
  <img src="/figs-vi/ch02/fig-02-062.jpg" alt="Fig. 2.62" />
  <figcaption><strong>Fig. 2.62</strong> Figure from Chapter 2: It's all just code — Windows Desktop apps are easy to build<br><strong>Hình 2.62</strong> Hình từ Chapter 2: It's all just code — Ứng dụng Windows Desktop dễ xây dựng</figcaption>
</figure>

<h2><span class="hh-en">Windows Desktop apps are an effective learning tool</span> <span class="hh-vi">Ứng dụng Windows Desktop là công cụ học tập hiệu quả</span></h2>

<Parallel>
<template #en>

We'll spend the next several chapters building programs using Visual Studio for Windows Desktop before coming back to Windows Store apps. The reason is that in many ways, Windows Desktop apps are simpler. They may not look as slick, and more importantly, they don't integrate with Windows 8 or provide the great, consistent user interface that you get with Windows Store apps. But there are a lot of important, fundamental concepts that you need to understand in order to build Windows Store apps effectively. Windows Desktop programming is a great tool for exploring those fundamental concepts. We'll return to programming Windows Store apps once we've laid down that foundation.

</template>
<template #vi>

Chúng ta sẽ dành mấy chương tới để xây chương trình bằng Visual Studio for Windows Desktop rồi mới quay lại ứng dụng Windows Store. Lý do là về nhiều mặt, ứng dụng Windows Desktop đơn giản hơn. Chúng có thể không bóng bẩy bằng, và quan trọng hơn, không tích hợp với Windows 8 hay mang lại giao diện nhất quán tuyệt vời như ứng dụng Windows Store. Nhưng có nhiều khái niệm nền tảng, cốt lõi mà bạn cần hiểu để xây ứng dụng Windows Store hiệu quả. Lập trình Windows Desktop là công cụ tuyệt vời để khám phá những khái niệm đó. Chúng ta sẽ quay lại ứng dụng Windows Store sau khi đặt xong nền tảng ấy.

</template>
</Parallel>

<figure id="fig-02-063" data-figs="2.63">
  <img src="/figs-vi/ch02/fig-02-063.jpg" alt="Fig. 2.63" />
  <figcaption><strong>Fig. 2.63</strong> Figure from Chapter 2: It's all just code — Windows Desktop apps are an effective learning tool<br><strong>Hình 2.63</strong> Hình từ Chapter 2: It's all just code — Ứng dụng Windows Desktop là công cụ học tập hiệu quả</figcaption>
</figure>

<Parallel>
<template #en>

Another great reason to learn Windows Desktop programming is that you get to see the same thing done more than one way. That's a really quick way to get concepts into your brain. Flip the page to see what we mean...

</template>
<template #vi>

Một lý do tuyệt vời khác để học lập trình Windows Desktop là bạn được thấy cùng một việc làm theo hơn một cách. Đó là cách cực nhanh để đưa khái niệm vào não. Lật trang để xem ý chúng tôi nhé...

</template>
</Parallel>

<h2><span class="hh-en">Rebuild your app for Windows Desktop</span> <span class="hh-vi">Xây lại ứng dụng cho Windows Desktop</span></h2>

<Parallel>
<template #en>

Start up Visual Studio 2012 for Windows Desktop and create a new project. This time, you'll see different options than before. Click on Visual C# and Windows, and create a new Windows Forms Application project.

</template>
<template #vi>

Khởi động Visual Studio 2012 for Windows Desktop và tạo dự án mới. Lần này bạn sẽ thấy các tùy chọn khác trước đó. Nhấp vào Visual C# và Windows, rồi tạo dự án Windows Forms Application.

</template>
</Parallel>

<figure id="fig-02-064" data-figs="2.64">
  <img src="/figs-vi/ch02/fig-02-064.jpg" alt="Fig. 2.64" />
  <figcaption><strong>Fig. 2.64</strong> Figure from Chapter 2: It's all just code — Rebuild your app for Windows Desktop<br><strong>Hình 2.64</strong> Hình từ Chapter 2: It's all just code — Xây lại ứng dụng cho Windows Desktop</figcaption>
</figure>

<figure id="fig-02-065" data-figs="2.65">
  <img src="/figs-vi/ch02/fig-02-065.jpg" alt="Fig. 2.65" />
  <figcaption><strong>Fig. 2.65</strong> Figure from Chapter 2: It's all just code — Rebuild your app for Windows Desktop<br><strong>Hình 2.65</strong> Hình từ Chapter 2: It's all just code — Xây lại ứng dụng cho Windows Desktop</figcaption>
</figure>

<Parallel>
<template #en>

Normally you should choose a better name than "Chapter 2 - Program 4," but we're specifically using a name with spaces and a hyphen for this project so you can see what it does to the namespace.

- Windows Forms Apps start with a form that you can resize. Your Windows Forms Application has a main window that you design using the designer in the IDE. 1

</template>
<template #vi>

Thông thường bạn nên đặt tên hay hơn "Chapter 2 - Program 4," nhưng ở đây chúng tôi cố tình dùng tên có dấu cách và dấu gạch ngang để bạn thấy nó ảnh hưởng thế nào tới namespace.

- Ứng dụng Windows Forms bắt đầu với một biểu mẫu có thể đổi kích thước. Windows Forms Application có cửa sổ chính bạn thiết kế bằng designer trong IDE. 1

</template>
</Parallel>

<Parallel>
<template #en>

Start by resizing it to 500×130. Find the handle on the form in the Designer window and drag to resize it. As you drag it, keep an eye on the changing numbers in the status bar in the IDE that show you the new size. Keep dragging until you see in the status bar.

</template>
<template #vi>

Bắt đầu bằng cách đổi kích thước thành 500×130. Tìm tay cầm trên biểu mẫu trong cửa sổ Designer và kéo để thay đổi kích thước. Vừa kéo, để ý các con số thay đổi trong thanh trạng thái của IDE hiển thị kích thước mới. Kéo cho tới khi thấy trên thanh trạng thái.

</template>
</Parallel>

<figure id="fig-02-066" data-figs="2.66">
  <img src="/figs-vi/ch02/fig-02-066.jpg" alt="Fig. 2.66" />
  <figcaption><strong>Fig. 2.66</strong> Figure from Chapter 2: It's all just code — Rebuild your app for Windows Desktop<br><strong>Hình 2.66</strong> Hình từ Chapter 2: It's all just code — Xây lại ứng dụng cho Windows Desktop</figcaption>
</figure>

<figure id="fig-02-067" data-figs="2.67">
  <img src="/figs-vi/ch02/fig-02-067.jpg" alt="Fig. 2.67" />
  <figcaption><strong>Fig. 2.67</strong> Figure from Chapter 2: It's all just code — Rebuild your app for Windows Desktop<br><strong>Hình 2.67</strong> Hình từ Chapter 2: It's all just code — Xây lại ứng dụng cho Windows Desktop</figcaption>
</figure>

<h2><span class="hh-en">Use the Properties window to set up the controls.</span> <span class="hh-vi">Dùng cửa sổ Properties để thiết lập điều khiển.</span></h2>

<Parallel>
<template #en>

Click on the Button control to select it. Then go to the Properties window and set its Text property:

Change the Text property for the CheckBox control and the Label control so they match the screenshot on the next page, and set the CheckBox's Checked property to True. Then select the Label control and set the

</template>
<template #vi>

Nhấp vào điều khiển Button để chọn. Rồi vào cửa sổ Properties và đặt thuộc tính Text:

Đổi thuộc tính Text của CheckBox và Label cho khớp ảnh chụp ở trang sau, và đặt thuộc tính Checked của CheckBox thành True. Rồi chọn Label và đặt

</template>
</Parallel>

<figure id="fig-02-068" data-figs="2.68">
  <img src="/figs-vi/ch02/fig-02-068.jpg" alt="Fig. 2.68" />
  <figcaption><strong>Fig. 2.68</strong> Figure from Chapter 2: It's all just code — Use the Properties window to set up the controls.<br><strong>Hình 2.68</strong> Hình từ Chapter 2: It's all just code — Dùng cửa sổ Properties để thiết lập điều khiển.</figcaption>
</figure>

<figure id="fig-02-069" data-figs="2.69">
  <img src="/figs-vi/ch02/fig-02-069.jpg" alt="Fig. 2.69" />
  <figcaption><strong>Fig. 2.69</strong> Figure from Chapter 2: It's all just code — Use the Properties window to set up the controls.<br><strong>Hình 2.69</strong> Hình từ Chapter 2: It's all just code — Dùng cửa sổ Properties để thiết lập điều khiển.</figcaption>
</figure>

<Parallel>
<template #en>

TextAlign control to MiddleCenter. Use the Properties window to set the names of your controls. Name the Button changeText, set the CheckBox control's name to enableCheckbox, and name the Label control labelToChange. Look at the code below carefully and see if you can see how those names are used in the code.

Change the AutoSize property on the Label control to False. Labels normally resize themselves based on their contents. Disabling AutoSize to true causes the drag handles to show up. Drag it so it's the entire width of the window.

</template>
<template #vi>

thuộc tính TextAlign thành MiddleCenter. Dùng cửa sổ Properties để đặt tên điều khiển. Đặt Button là changeText, CheckBox là enableCheckbox, Label là labelToChange. Nhìn kỹ code dưới đây xem bạn có thấy các tên này được dùng ra sao không.

Đổi thuộc tính AutoSize của Label thành False. Label thường tự co giãn theo nội dung. Tắt AutoSize sẽ hiện tay cầm kéo. Kéo để nó rộng bằng cả cửa sổ.

</template>
</Parallel>

<h2><span class="hh-en">Add the event handler method for your button.</span> <span class="hh-vi">Thêm trình xử lý sự kiện cho nút bấm.</span></h2>

<Parallel>
<template #en>

Double-click on the button to make the IDE add an event handler method. Here's the code:

Here's the code for the event handler method. Take a careful look-can you see what's different from the similar code you added for the exercise?

</template>
<template #vi>

Nhấp đúp vào nút để IDE thêm phương thức xử lý sự kiện. Đây là code:

Đây là code của phương thức xử lý sự kiện. Nhìn kỹ — bạn có thấy điểm khác với đoạn code tương tự bạn thêm cho bài tập trước không?

</template>
</Parallel>

<figure id="fig-02-070" data-figs="2.70">
  <img src="/figs-vi/ch02/fig-02-070.jpg" alt="Fig. 2.70" />
  <figcaption><strong>Fig. 2.70</strong> Figure from Chapter 2: It's all just code — Add the event handler method for your button.<br><strong>Hình 2.70</strong> Hình từ Chapter 2: It's all just code — Thêm trình xử lý sự kiện cho nút bấm.</figcaption>
</figure>

<figure id="fig-02-071" data-figs="2.71">
  <img src="/figs-vi/ch02/fig-02-071.jpg" alt="Fig. 2.71" />
  <figcaption><strong>Fig. 2.71</strong> Figure from Chapter 2: It's all just code — Add the event handler method for your button.<br><strong>Hình 2.71</strong> Hình từ Chapter 2: It's all just code — Thêm trình xử lý sự kiện cho nút bấm.</figcaption>
</figure>

<h2><span class="hh-en">Your desktop app knows where to start</span> <span class="hh-vi">Ứng dụng desktop biết bắt đầu từ đâu</span></h2>

<figure id="fig-02-072" data-figs="2.72">
  <img src="/figs-vi/ch02/fig-02-072.jpg" alt="Fig. 2.72" />
  <figcaption><strong>Fig. 2.72</strong> Figure from Chapter 2: It's all just code — Your desktop app knows where to start<br><strong>Hình 2.72</strong> Hình từ Chapter 2: It's all just code — Ứng dụng desktop biết bắt đầu từ đâu</figcaption>
</figure>

<Parallel>
<template #en>

When you created the new Windows Forms Application project, one of the files the IDE added was called Program.cs. Go to the Solution Explorer and double-click on it. It's got a class called Program, and inside that class is a method called Main(). That method is the entry point, which means that it's the very first thing that's run in your program.

Here's some code the IDE built for you automatically in the last chapter. You'll find it in Program.cs.

</template>
<template #vi>

Khi bạn tạo dự án Windows Forms Application mới, một trong các tệp IDE thêm là Program.cs. Vào Solution Explorer và nhấp đúp vào. Trong đó có lớp Program, bên trong có phương thức Main(). Đây là điểm vào (entry point), nghĩa là thứ đầu tiên được chạy trong chương trình.

Đây là một đoạn code IDE đã tự xây ở chương trước. Bạn sẽ thấy nó trong Program.cs.

</template>
</Parallel>

<h2><span class="hh-en">Desktop apps are different, and that's good for learning.</span> <span class="hh-vi">Ứng dụng desktop khác đi, và đó là lợi thế cho việc học.</span></h2>

<Parallel>
<template #en>

Windows Desktop applications are a lot less slick than Windows Store apps because it's much harder (but not impossible) to build the kinds of advanced user interfaces that Windows Store apps give you. And that's a good thing for now! Beacuse they're simple and straightforward, desktop apps are a great tool for learning the core C# concepts, and that will make it much easier for you to understand Windows Store apps when we return to them later.

</template>
<template #vi>

Ứng dụng Windows Desktop kém bóng bẩy hơn ứng dụng Windows Store vì khó hơn nhiều (nhưng không phải không thể) xây được loại giao diện nâng cao như Windows Store. Và với hiện tại, đó lại là chuyện tốt! Vì đơn giản và thẳng thắn, ứng dụng desktop là công cụ tuyệt vời để học các khái niệm cốt lõi của C#, giúp bạn hiểu ứng dụng Windows Store dễ hơn nhiều khi quay lại sau.

</template>
</Parallel>

<figure id="fig-02-073" data-figs="2.73">
  <img src="/figs-vi/ch02/fig-02-073.jpg" alt="Fig. 2.73" />
  <figcaption><strong>Fig. 2.73</strong> Figure from Chapter 2: It's all just code — Desktop apps are different, and that's good for learning.<br><strong>Hình 2.73</strong> Hình từ Chapter 2: It's all just code — Ứng dụng desktop khác đi, và đó là lợi thế cho việc học.</figcaption>
</figure>

```
using System; using System.Collections.Generic; using System.Linq; using System.Threading.Tasks; using System.Windows.Forms; namespace Chapter_2___Program_4 { static class Program { /// <summary> /// The main entry point for the application. /// </summary> [STAThread] static void Main() { Application.EnableVisualStyles(); Application.SetCompatibleTextRenderingDefault(false); Application.Run(new Form1()); } } } This statement creates and displays the form, and ends the program when the form's closed. I do declare! 1 2 3 4 5 The IDE generated this namespace based on the project name. We named ours "Chapter 2 - Program 4," so this is the namespace the IDE generated for us. We chose a name with spaces and a hyphen to show you how the IDE converts them to underscores in the namespace. Every time you run your program, it starts here, at the entry point. Lines that begin with two or more slashes are comments, which you can add anywhere you want. The slashes tell C# to ignore them.
```

<Parallel>
<template #en>

The first part of every class or method is called a declaration.

Remember, this is just a starting point for you to dig into the code. But before you do, you'll need to know what you're looking at.

These are some of the "nuts and bolts" of desktop apps. You'll play with them on the next few pages so you can see what's going on behind the scenes. But most of the work you do on desktop apps will be done by dragging controls out of the toolbox and onto a form-and, obviously, editing C# code.

</template>
<template #vi>

Phần đầu của mỗi lớp hoặc phương thức gọi là khai báo (declaration).

Nhớ rằng đây chỉ là điểm khởi đầu để bạn đào sâu vào code. Nhưng trước khi làm vậy, bạn cần biết mình đang nhìn vào cái gì.

Đây là một số "đinh vít" của ứng dụng desktop. Bạn sẽ nghịch chúng ở mấy trang tới để thấy chuyện gì diễn ra phía sau. Nhưng hầu hết công việc trên ứng dụng desktop vẫn là kéo điều khiển từ toolbox thả lên biểu mẫu — và tất nhiên là sửa mã C#.

</template>
</Parallel>

<h2><span class="hh-en">C# and .NET have lots of built-in features. 1</span> <span class="hh-vi">C# và .NET có rất nhiều tính năng dựng sẵn. 1</span></h2>

<Parallel>
<template #en>

You'll find lines like this at the top of almost every C# class file. System.Windows.Forms is a namespace. The using System.Windows.Forms line makes everything in that namespace available to your program. In this case, that namespace has lots of visual elements in it, like buttons and forms.

</template>
<template #vi>

Bạn sẽ thấy dòng như thế này ở đầu gần như mọi tệp lớp C#. System.Windows.Forms là một namespace. Dòng using System.Windows.Forms làm mọi thứ trong namespace đó sẵn sàng cho chương trình. Trong trường hợp này, namespace chứa nhiều thành phần trực quan như nút bấm và biểu mẫu.

</template>
</Parallel>

<h2><span class="hh-en">The IDE chose a namespace for your code. 2</span> <span class="hh-vi">IDE đã chọn một namespace cho code của bạn. 2</span></h2>

<Parallel>
<template #en>

Here's the namespace the IDE created for you-it chose a namespace based on your project's name. All of the code in your program lives in this namespace.

</template>
<template #vi>

Đây là namespace IDE đã tạo cho bạn — nó chọn dựa trên tên dự án. Toàn bộ code chương trình nằm trong namespace này.

</template>
</Parallel>

<h2><span class="hh-en">Your code is stored in a class. 3</span> <span class="hh-vi">Code của bạn được chứa trong một lớp. 3</span></h2>

<Parallel>
<template #en>

Your programs will use more and more namespaces like this one as you learn about C# and .NET's other built-in features throughout the book.

If you didn't specify the "using" line, you'd have to explicitly type out System. Windows.Forms every time you use anything in that namespace.

Namespaces let you use the same name in different programs, as long as those programs aren't also in the same namespace.

- This particular class is called Program. The IDE created it and added the code that starts the program and brings up the form called Form1.

</template>
<template #vi>

Chương trình sẽ dùng ngày càng nhiều namespace như thế khi bạn học C# và các tính năng dựng sẵn khác của .NET xuyên suốt sách.

Nếu không có dòng "using", bạn phải gõ đầy đủ System.Windows.Forms mỗi lần dùng bất cứ thứ gì trong namespace đó.

Namespace cho phép bạn dùng cùng một tên ở các chương trình khác nhau, miễn chúng không nằm trong cùng một namespace.

- Lớp cụ thể này tên Program. IDE tạo nó và thêm code khởi động chương trình, mở biểu mẫu Form1.

</template>
</Parallel>

<h2><span class="hh-en">This code has one method, and it 4</span> <span class="hh-vi">Đoạn code này có một phương thức, và nó 4</span></h2>

<Parallel>
<template #en>

- contains several statements. A namespace has classes in it, and classes have methods.

Inside each method is a set of statements. In this program, the statements handle starting up the form. You already know that methods are where the action happens-every method does something.

</template>
<template #vi>

- chứa nhiều lệnh. Một namespace có các lớp, và các lớp có các phương thức.

Bên trong mỗi phương thức là một tập lệnh. Trong chương trình này, các lệnh lo việc khởi động biểu mẫu. Bạn đã biết phương thức là nơi hành động diễn ra — mỗi phương thức đều làm một việc gì đó.

</template>
</Parallel>

<h2><span class="hh-en">Each desktop app has a special kind of method called the entry point. 5</span> <span class="hh-vi">Mỗi ứng dụng desktop có một loại phương thức đặc biệt gọi là điểm vào (entry point). 5</span></h2>

<Parallel>
<template #en>

Every desktop app must have exactly one method called Main. Even though your program has a lot of methods, only one can be the first one that gets executed, and that's your Main method. C# checks every class in your code for a method that reads static void Main(). Then, when the program is run, the first statement in this method gets executed, and everything else follows from that first statement.

- You can have multiple classes in a single namespace.

Technically, a program can have more than one Main() method, and you can tell C# which one is the entry point… but you won't need to do that now.

Every desktop app must have exactly one method called Main. That method is the entry point for your code.

When you run your code, the code in your Main() method is executed FIRST.

</template>
<template #vi>

Mỗi ứng dụng desktop phải có đúng một phương thức tên Main. Dù chương trình có nhiều phương thức, chỉ một cái được chạy đầu tiên, và đó là Main. C# kiểm tra mọi lớp trong code để tìm phương thức dạng static void Main(). Rồi khi chạy, lệnh đầu tiên trong phương thức này được thực thi, và mọi thứ tiếp nối từ đó.

- Bạn có thể có nhiều lớp trong một namespace.

Về mặt kỹ thuật, chương trình có thể có hơn một Main(), và bạn có thể bảo C# cái nào là điểm vào… nhưng giờ chưa cần đến.

Mỗi ứng dụng desktop phải có đúng một phương thức tên Main. Đó là điểm vào cho code của bạn.

Khi chạy, code trong Main() được thực thi ĐẦU TIÊN.

</template>
</Parallel>

<figure id="fig-02-074" data-figs="2.74">
  <img src="/figs-vi/ch02/fig-02-074.jpg" alt="Fig. 2.74" />
  <figcaption><strong>Fig. 2.74</strong> Figure from Chapter 2: It's all just code — Each desktop app has a special kind of method called the entry point. 5<br><strong>Hình 2.74</strong> Hình từ Chapter 2: It's all just code — Mỗi ứng dụng desktop có một loại phương thức đặc biệt gọi là điểm vào (entry point). 5</figcaption>
</figure>

<h2><span class="hh-en">You can change your program's entry point</span> <span class="hh-vi">Bạn có thể thay đổi điểm vào của chương trình</span></h2>

<Parallel>
<template #en>

As long as your program has an entry point, it doesn't matter which class your entry point method is in, or what that method does. There's nothing magical or mysterious about how it works, or how your desktop app runs. You can prove it to yourself by changing your program's entry point.

</template>
<template #vi>

Miễn chương trình có một điểm vào, không quan trọng điểm vào nằm trong lớp nào hay phương thức đó làm gì. Chẳng có gì thần bí hay bí ẩn về cách nó hoạt động hay cách ứng dụng desktop chạy. Bạn có thể tự chứng minh bằng cách đổi điểm vào của chương trình.

</template>
</Parallel>

<figure id="fig-02-075" data-figs="2.75">
  <img src="/figs-vi/ch02/fig-02-075.jpg" alt="Fig. 2.75" />
  <figcaption><strong>Fig. 2.75</strong> Figure from Chapter 2: It's all just code — You can change your program's entry point<br><strong>Hình 2.75</strong> Hình từ Chapter 2: It's all just code — Bạn có thể thay đổi điểm vào của chương trình</figcaption>
</figure>

<Parallel>
<template #en>

Go back to the program you just wrote. Edit Program.cs and change the name of the Main() method to NotMain(). Now try to build and run your program. What happens? Can you guess why it happened?

Right-click on the project in Properties and select "Add" and "Class…"

Now let's create a new entry point. Add a new class called AnotherClass.cs. You add a class to your program by right-clicking on the project name in the Solution Explorer and selecting "Add→Class…". Name your class file AnotherClass.cs. The IDE will add a class to your program called AnotherClass. Here's the file the IDE added:

</template>
<template #vi>

Quay lại chương trình vừa viết. Sửa Program.cs và đổi tên Main() thành NotMain(). Rồi thử build và chạy. Chuyện gì xảy ra? Bạn đoán được lý do không?

Nhấp chuột phải vào dự án trong Properties và chọn "Add" rồi "Class…"

Giờ ta tạo một điểm vào mới. Thêm lớp mới tên AnotherClass.cs. Bạn thêm lớp bằng cách nhấp chuột phải vào tên dự án trong Solution Explorer rồi chọn "Add→Class…". Đặt tên tệp AnotherClass.cs. IDE thêm vào chương trình một lớp tên AnotherClass. Đây là tệp IDE thêm:

</template>
</Parallel>

```
using System; using System.Collections.Generic; using System.Linq; using System.Text; using System.Threading.Tasks; namespace Chapter_2___Program_4 { class AnotherClass { } } These four standard using lines were added to the file. The IDE automatically named the class based on the filename. This class is in the same namespace that the IDE added when you first created the project.
```

<Parallel>
<template #en>

- Add a new using line to the top of the file: using System.Windows.Forms; Don't forget to end the line with a semicolon! 3
- Add this method to the AnotherClass class by typing it in between the curly brackets: 4

</template>
<template #vi>

- Thêm một dòng using mới vào đầu tệp: using System.Windows.Forms; Đừng quên dấu chấm phẩy cuối dòng! 3
- Thêm phương thức này vào lớp AnotherClass bằng cách gõ giữa cặp dấu ngoặc nhọn: 4

</template>
</Parallel>

```
class AnotherClass { public static void Main() { MessageBox.Show("Pow!"); } } MessageBox is a class that lives in the System.Windows.Forms namespace, which is why you had to add the using line in step #3. Show() is a method that's part of the MessageBox class.
```

<Parallel>
<template #en>

C# is case-sensitive! Make sure your upper- and lowercase letters match the example code.

Desktop apps use MessageBox.Show() to pop up windows with messages and alerts.

</template>
<template #vi>

C# phân biệt chữ hoa/thường! Đảm bảo chữ hoa chữ thường khớp với code mẫu.

Ứng dụng desktop dùng MessageBox.Show() để bật cửa sổ thông báo và cảnh báo.

</template>
</Parallel>

<figure id="fig-02-076" data-figs="2.76">
  <img src="/figs-vi/ch02/fig-02-076.jpg" alt="Fig. 2.76" />
  <figcaption><strong>Fig. 2.76</strong> Figure from Chapter 2: It's all just code — You can change your program's entry point<br><strong>Hình 2.76</strong> Hình từ Chapter 2: It's all just code — Bạn có thể thay đổi điểm vào của chương trình</figcaption>
</figure>

<h2><span class="hh-en">So what happened?</span> <span class="hh-vi">Vậy chuyện gì đã xảy ra?</span></h2>

<Parallel>
<template #en>

Instead of popping up the app you wrote, your program now shows this message box. When you made the new Main() method, you gave your program a new entry point. Now the first thing the program does is run the statements in that method-which means running that MessageBox.Show() statement. There's nothing else in that method, so once you click the OK button, the program runs out of statements to execute and then it ends.

- Figure out how to fix your program so it pops up the app again. 5

</template>
<template #vi>

Thay vì mở ứng dụng bạn viết, giờ chương trình hiện hộp thông báo này. Khi bạn tạo phương thức Main() mới, bạn đã cho chương trình một điểm vào mới. Giờ việc đầu tiên chương trình làm là chạy các lệnh trong phương thức đó — tức chạy lệnh MessageBox.Show(). Trong phương thức chẳng còn gì khác, nên sau khi bạn nhấn OK, chương trình hết lệnh để chạy và kết thúc.

- Tìm cách sửa chương trình để nó lại bật ứng dụng lên. 5

</template>
</Parallel>

<figure id="fig-02-077" data-figs="2.77">
  <img src="/figs-vi/ch02/fig-02-077.jpg" alt="Fig. 2.77" />
  <figcaption><strong>Fig. 2.77</strong> Figure from Chapter 2: It's all just code — So what happened?<br><strong>Hình 2.77</strong> Hình từ Chapter 2: It's all just code — Vậy chuyện gì đã xảy ra?</figcaption>
</figure>

<figure id="fig-02-078" data-figs="2.78">
  <img src="/figs-vi/ch02/fig-02-078.jpg" alt="Fig. 2.78" />
  <figcaption><strong>Fig. 2.78</strong> Figure from Chapter 2: It's all just code — So what happened?<br><strong>Hình 2.78</strong> Hình từ Chapter 2: It's all just code — Vậy chuyện gì đã xảy ra?</figcaption>
</figure>

<h2><span class="hh-en">When you change things in the IDE, you're also changing your code</span> <span class="hh-vi">Khi bạn thay đổi thứ gì đó trong IDE, bạn cũng đang thay đổi code của mình</span></h2>

<figure id="fig-02-079" data-figs="2.79">
  <img src="/figs-vi/ch02/fig-02-079.jpg" alt="Fig. 2.79" />
  <figcaption><strong>Fig. 2.79</strong> Figure from Chapter 2: It's all just code — When you change things in the IDE, you're also changing your code<br><strong>Hình 2.79</strong> Hình từ Chapter 2: It's all just code — Khi bạn thay đổi thứ gì đó trong IDE, bạn cũng đang thay đổi code của mình</figcaption>
</figure>

<h2><span class="hh-en">Wait, wait! What did that say?</span> <span class="hh-vi">Khoan, khoan! Nó vừa nói gì thế?</span></h2>

<Parallel>
<template #en>

Scroll back up for a minute. There it is, at the top of the Windows Form Designer-generated code section:

/// &lt;summary&gt; /// Required method for Designer support - do not modify /// the contents of this method with the code editor. /// &lt;/summary&gt;

There's nothing more attractive to a kid than a big sign that says, "Don't touch this!" Come on, you know you're tempted…let's go modify the contents of that method with the code editor! Add a button to your form called button1 (you'll need to switch back to the designer), and then go ahead and do this:

</template>
<template #vi>

Cuộn lên một lát. Nó nằm ngay đầu phần code do Windows Form Designer sinh:

/// &lt;summary&gt; /// Required method for Designer support - do not modify /// the contents of this method with the code editor. /// &lt;/summary&gt;

Chẳng có gì hấp dẫn với một đứa trẻ bằng tấm biển lớn "Đừng động vào đây!" Nhưng bạn biết mình đang muốn thử mà… thôi được, sửa nội dung phương thức đó bằng trình soạn code đi! Thêm một nút tên button1 vào biểu mẫu (bạn cần quay lại designer), rồi làm như sau:

</template>
</Parallel>

<h2><span class="hh-en">Change the code that sets the BUTTON1.TEXT property. What do you think it will do to the Properties window in the IDE?</span> <span class="hh-vi">Đổi đoạn code đặt thuộc tính BUTTON1.TEXT. Bạn nghĩ gì sẽ xảy ra với cửa sổ Properties trong IDE?</span></h2>

<Parallel>
<template #en>

Give it a shot-see what happens! Now go back to the form designer and check the Text property. Did it change?

</template>
<template #vi>

Thử xem — chuyện gì xảy ra! Rồi quay lại form designer và kiểm tra thuộc tính Text. Nó có đổi không?

</template>
</Parallel>

<h2><span class="hh-en">Stay in the designer, and use the Properties window to change the NAME property to something else.</span> <span class="hh-vi">Ở lại designer, dùng cửa sổ Properties để đổi thuộc tính NAME sang giá trị khác.</span></h2>

<Parallel>
<template #en>

See if you can find a way to get the IDE to change the Name property. It's in the Properties window at the very top, under "(Name)". What happened to

- the code? What about the comment in the code? 2
- 3

</template>
<template #vi>

Xem bạn có tìm được cách khiến IDE đổi thuộc tính Name không. Nó nằm ở đầu cửa sổ Properties, dưới "(Name)". Chuyện gì xảy ra với

- code? Còn chú thích trong code thì sao? 2
- 3

</template>
</Parallel>

<h2><span class="hh-en">Change the code that sets the LOCATION property to (0,0) and the Size property to make the button really big.</span> <span class="hh-vi">Đổi đoạn code đặt thuộc tính LOCATION thành (0,0) và thuộc tính Size để nút bấm thật to.</span></h2>

<Parallel>
<template #en>

Did it work?

</template>
<template #vi>

Có được không?

</template>
</Parallel>

<h2><span class="hh-en">Go back to the designer, and change the button's BACKCOLOR property to something else.</span> <span class="hh-vi">Quay lại designer, đổi thuộc tính BACKCOLOR của nút sang màu khác.</span></h2>

<Parallel>
<template #en>

Look closely at the Form1.Designer.cs code. Were any lines added?

Most comments only start with two slashes (//). But the IDE sometimes adds these three-slash comments.

These are XML comments, and you can use them to document your code. Flip to "Leftovers" section #2 in the Appendix of this book to learn more about them.

You don't have to save the form or run the program to see the changes. Just make the change in the code editor, and then click on the tab labeled "Form1.cs [Design]" to flip over to the form designer-the changes should show up immediately.

It's always easier to use the IDE to change your form's designer-generated code. But when you do, any change you make in the IDE ends up as a change to your project's code.

</template>
<template #vi>

Nhìn kỹ mã Form1.Designer.cs. Có dòng nào được thêm không?

Hầu hết chú thích chỉ bắt đầu bằng hai dấu gạch chéo (//). Nhưng đôi khi IDE thêm chú thích ba dấu gạch chéo.

Đó là chú thích XML, dùng để ghi tài liệu cho code. Lật sang mục #2 trong phụ lục "Leftovers" để tìm hiểu thêm.

Bạn không cần lưu biểu mẫu hay chạy chương trình để thấy thay đổi. Cứ sửa trong trình soạn code, rồi nhấp tab "Form1.cs [Design]" để sang designer — thay đổi sẽ hiện ngay.

Luôn dễ hơn khi dùng IDE để sửa code designer-generated của biểu mẫu. Nhưng dù làm cách nào, mọi thay đổi trong IDE cuối cùng cũng thành thay đổi trong code dự án của bạn.

</template>
</Parallel>

<Parallel>
<template #en>

Q: I don't quite get what the entry point is. Can you explain it one more time?

A: Your program has a whole lot of statements in it, but they're not all run at once. The program starts with the first statement in the program, executes it, and then goes on to the next one, and the next one, etc. Those statements are usually organized into a bunch of classes. So when you run your program, how does it know which statement to start with?

That's where the entry point comes in. The compiler will not build your code unless there is exactly one method called Main(), which we call the entry point. The program starts running with the first statement in Main().

</template>
<template #vi>

Hỏi: Mình vẫn chưa hiểu rõ điểm vào là gì. Giải thích thêm một lần nữa được không?

Đ: Chương trình có rất nhiều lệnh, nhưng không chạy tất cả cùng lúc. Chương trình bắt đầu từ lệnh đầu tiên, thực thi nó, rồi sang lệnh kế, lệnh kế tiếp, v.v. Các lệnh đó thường được tổ chức thành nhiều lớp. Vậy khi bạn chạy chương trình, làm sao nó biết bắt đầu từ lệnh nào?

Đó chính là vai trò của điểm vào. Trình biên dịch sẽ không build code trừ khi có đúng một phương thức tên Main() — gọi là điểm vào. Chương trình bắt đầu chạy từ lệnh đầu tiên trong Main().

</template>
</Parallel>

<figure id="fig-02-080" data-figs="2.80">
  <img src="/figs-vi/ch02/fig-02-080.jpg" alt="Fig. 2.80" />
  <figcaption><strong>Fig. 2.80</strong> Figure from Chapter 2: It's all just code — Go back to the designer, and change the button's BACKCOLOR property to something else.<br><strong>Hình 2.80</strong> Hình từ Chapter 2: It's all just code — Quay lại designer, đổi thuộc tính BACKCOLOR của nút sang màu khác.</figcaption>
</figure>

<Parallel>
<template #en>

Desktop apps aren't nearly as easy to animate as Windows Store apps, but it's definitely possible! Let's build something flashy to prove it. Start by creating a new Windows Forms Application.

</template>
<template #vi>

Ứng dụng desktop không dễ làm hoạt ảnh bằng ứng dụng Windows Store, nhưng chắc chắn làm được! Hãy xây một cái rực rỡ để chứng minh. Bắt đầu bằng cách tạo Windows Forms Application mới.

</template>
</Parallel>

<h2><span class="hh-en">Here's the form to build. 1</span> <span class="hh-vi">Đây là biểu mẫu cần xây. 1</span></h2>

<Parallel>
<template #en>

Here's a hint for this exercise: if you declare a variable inside a for loop-for (int c = 0; …)-then that variable's only valid inside the loop's curly brackets. So if you have two for loops that both use the variable, you'll either declare it in each loop or have one declaration outside the loop. And if the variable c is already declared outside of the loops, you can't use it in either one.

</template>
<template #vi>

Mẹo cho bài tập: nếu bạn khai báo biến bên trong vòng for — for (int c = 0; …) — thì biến đó chỉ hợp lệ bên trong dấu ngoặc nhọn của vòng lặp. Nên nếu có hai vòng for cùng dùng biến đó, bạn phải khai báo ở từng vòng hoặc khai báo một lần bên ngoài. Và nếu c đã được khai báo ngoài các vòng, bạn không thể dùng lại tên đó trong vòng nào.

</template>
</Parallel>

<h2><span class="hh-en">Make the form background go all psychedelic! 2</span> <span class="hh-vi">Làm nền biểu mẫu rực rỡ hết cả lên! 2</span></h2>

<Parallel>
<template #en>

When the button's clicked, make the form's background color cycle through a whole lot of colors! Create a loop that has a variable c go from 0 to 253. Here's the block of code that goes inside the curly brackets:

</template>
<template #vi>

Khi nút được nhấn, làm nền biểu mẫu chuyển qua thật nhiều màu! Tạo một vòng lặp với biến c đi từ 0 tới 253. Đây là khối code đặt bên trong dấu ngoặc nhọn:

</template>
</Parallel>

<figure id="fig-02-081" data-figs="2.81">
  <img src="/figs-vi/ch02/fig-02-081.jpg" alt="Fig. 2.81" />
  <figcaption><strong>Fig. 2.81</strong> Figure from Chapter 2: It's all just code — Make the form background go all psychedelic! 2<br><strong>Hình 2.81</strong> Hình từ Chapter 2: It's all just code — Làm nền biểu mẫu rực rỡ hết cả lên! 2</figcaption>
</figure>

<figure id="fig-02-082" data-figs="2.82">
  <img src="/figs-vi/ch02/fig-02-082.jpg" alt="Fig. 2.82" />
  <figcaption><strong>Fig. 2.82</strong> Figure from Chapter 2: It's all just code — Make the form background go all psychedelic! 2<br><strong>Hình 2.82</strong> Hình từ Chapter 2: It's all just code — Làm nền biểu mẫu rực rỡ hết cả lên! 2</figcaption>
</figure>

<Parallel>
<template #en>

this.BackColor = Color.FromArgb(c, 255 - c, c);

Application.DoEvents();

This line tells the program to stop your loop momentarily and do the other things it needs to do, like refresh the form, check for mouse clicks, etc. Try taking out this line and see what happens. The form doesn't redraw itself, because it's waiting until the loop is done before it deals with those events.

For now, you'll use Application.DoEvents() to make sure your form stays responsive while it's in a loop, but it's kind of a hack. You shouldn't use this code outside of a toy program like this. Later on in the book, you'll learn about a much better way to let your programs do more than one thing at a time!

- Make it slower.

Slow down the flashing by adding this line after the Application.DoEvents() line:

System.Threading.Thread.Sleep(3);

</template>
<template #vi>

this.BackColor = Color.FromArgb(c, 255 - c, c);

Application.DoEvents();

Dòng này bảo chương trình tạm dừng vòng lặp để làm những việc cần làm khác, như vẽ lại biểu mẫu, kiểm tra chuột nhấp… Thử bỏ dòng này đi xem sao. Biểu mẫu không tự vẽ lại, vì nó đợi vòng lặp kết thúc mới xử lý các sự kiện đó.

Hiện tại bạn dùng Application.DoEvents() để giữ biểu mẫu phản hồi trong lúc lặp, nhưng đó kiểu như "mẹo chữa cháy". Đừng dùng code này ngoài một chương trình đồ chơi như thế này. Về sau trong sách, bạn sẽ học cách tốt hơn nhiều để chương trình làm được nhiều việc cùng lúc!

- Làm chậm lại.

Giảm tốc độ nhấp nháy bằng cách thêm dòng này sau Application.DoEvents():

System.Threading.Thread.Sleep(3);

</template>
</Parallel>

<h2><span class="hh-en">I'm tickled pink!</span> <span class="hh-vi">Mình vui sướng lắm luôn!</span></h2>

<Parallel>
<template #en>

The .NET Framework has a bunch of predefined colors like Blue and Red, but it also lets you make your own colors using the Color. FromArgb() method, by specifying three numbers: a red value, a green value, and a blue value.

This statement inserts a 3 millisecond delay in the loop. It's a part of the .NET Framework, and it's in the System.Threading namespace.

</template>
<template #vi>

.NET Framework có sẵn nhiều màu như Blue, Red, nhưng cũng cho phép bạn tự tạo màu qua Color.FromArgb() bằng cách chỉ ba số: giá trị đỏ, xanh lá, xanh dương.

Lệnh này chèn độ trễ 3 mili-giây vào vòng lặp. Nó thuộc .NET Framework, nằm trong namespace System.Threading.

</template>
</Parallel>

<figure id="fig-02-083" data-figs="2.83">
  <img src="/figs-vi/ch02/fig-02-083.jpg" alt="Fig. 2.83" />
  <figcaption><strong>Fig. 2.83</strong> Figure from Chapter 2: It's all just code — I'm tickled pink!<br><strong>Hình 2.83</strong> Hình từ Chapter 2: It's all just code — Mình vui sướng lắm luôn!</figcaption>
</figure>

<figure id="fig-02-084" data-figs="2.84">
  <img src="/figs-vi/ch02/fig-02-084.jpg" alt="Fig. 2.84" />
  <figcaption><strong>Fig. 2.84</strong> Figure from Chapter 2: It's all just code — I'm tickled pink!<br><strong>Hình 2.84</strong> Hình từ Chapter 2: It's all just code — Mình vui sướng lắm luôn!</figcaption>
</figure>

<figure id="fig-02-085" data-figs="2.85">
  <img src="/figs-vi/ch02/fig-02-085.jpg" alt="Fig. 2.85" />
  <figcaption><strong>Fig. 2.85</strong> Figure from Chapter 2: It's all just code — I'm tickled pink!<br><strong>Hình 2.85</strong> Hình từ Chapter 2: It's all just code — Mình vui sướng lắm luôn!</figcaption>
</figure>

<Parallel>
<template #en>

When the IDE added this method, it added an extra return before the curly bracket. Sometimes we'll put the bracket on the same line like this to save space-but C# doesn't care about extra space, so this is perfectly valid.

Consistency is generally really important to make it easy for people to read code. But we're purposefully showing you different ways, because you'll need to get used to reading Sometimes we won't show you the entire code in the solution, just the bits that changed. All of the logic in the FlashyThing project is in this button1\_Click() method that the IDE added when private void button1\_Click(object sender, EventArgs e) { while (Visible) { for (int c = 0; c &lt; 254 &amp;&amp; Visible; c++) { this.BackColor = Color.FromArgb(c, 255 - c, c); Application.DoEvents(); System.Threading.Thread.Sleep(3); } for (int c = 254; c &gt;= 0 &amp;&amp; Visible; c--) { this.BackColor = Color.FromArgb(c, 255 - c, c); Application.DoEvents(); System.Threading.Thread.Sleep(3); } } } you double-clicked the button in the form designer. We fixed the extra delay by using the &amp;&amp; operator to make each of the for loops also check Visible. That way the loop ends as soon as Visible turns false. The outer loop keeps running as long as the form is visible. As soon as it's closed, Visible is false, and the while will stop looping. The first for loop makes the colors cycle one way, and the second for loop reverses them so they look smooth. Can you figure out what's causing that delay? Can you fix it so the program ends immediately when you close the window? We used &amp;&amp; Visible instead of &amp;&amp; Visible == true. It's just like saying "if it's visible" instead of "if it's true that it's visible"-they mean the same thing. code from different people using different styles.

</template>
<template #vi>

Khi IDE thêm phương thức này, nó chèn thêm một return trước dấu ngoặc nhọn. Đôi khi chúng tôi đặt dấu ngoặc cùng dòng như thế để tiết kiệm chỗ — nhưng C# chẳng bận tâm khoảng trắng thừa, nên thế này hoàn toàn hợp lệ.

Tính nhất quán nhìn chung rất quan trọng để người dễ đọc code. Nhưng ở đây chúng tôi cố tình trình bày nhiều cách khác nhau, vì bạn cần quen đọc code từ nhiều người với phong cách khác nhau. Đôi khi chúng tôi không đưa toàn bộ code trong lời giải, chỉ phần thay đổi. Toàn bộ logic của dự án FlashyThing nằm trong phương thức button1_Click() mà IDE thêm khi private void button1_Click(object sender, EventArgs e) { while (Visible) { for (int c = 0; c &lt; 254 &amp;&amp; Visible; c++) { this.BackColor = Color.FromArgb(c, 255 - c, c); Application.DoEvents(); System.Threading.Thread.Sleep(3); } for (int c = 254; c &gt;= 0 &amp;&amp; Visible; c--) { this.BackColor = Color.FromArgb(c, 255 - c, c); Application.DoEvents(); System.Threading.Thread.Sleep(3); } } } bạn nhấp đúp vào nút trong form designer. Chúng tôi sửa độ trễ bằng toán tử &amp;&amp; để mỗi vòng for cũng kiểm tra Visible. Nhờ vậy vòng lặp dừng ngay khi Visible thành false. Vòng ngoài chạy miễn biểu mẫu còn hiện. Vừa đóng cửa sổ, Visible là false và while dừng. Vòng for đầu chuyển màu một chiều, vòng for hai đảo ngược để mượt. Bạn có đoán được nguyên nhân gây trễ không? Có thể sửa để chương trình thoát ngay khi đóng cửa sổ không? Chúng tôi dùng &amp;&amp; Visible thay vì &amp;&amp; Visible == true. Cũng như nói "nếu nó hiện" thay vì "nếu đúng là nó hiện" — ý nghĩa như nhau.

</template>
</Parallel>

<Parallel>
<template #en>

The delay happens because the for loops need to finish before the while loop can check if Visible is still true. You can fix it by adding &amp;&amp; Visible to the conditional test in each for loop.

Was your code a little different than ours? There's more than one way to solve any programming problem (e.g., you could have used while loops instead of for loops). If your program works, then you got the exercise right!

</template>
<template #vi>

Độ trễ xảy ra vì các vòng for phải chạy xong thì vòng while mới kiểm tra Visible có còn đúng không. Bạn sửa bằng cách thêm &amp;&amp; Visible vào điều kiện của từng vòng for.

Code của bạn có hơi khác của chúng tôi không? Mỗi bài toán lập trình đều có hơn một lời giải (ví dụ bạn có thể dùng while thay vì for). Nếu chương trình chạy được thì bạn đã làm đúng bài tập rồi!

</template>
</Parallel>
