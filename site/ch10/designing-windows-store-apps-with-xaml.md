---
title: "Chapter 10: Designing Windows Store apps with XAML"
description: "Chương 10: Thiết kế ứng dụng Windows Store với XAML"
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">C# Lab 2: Cuộc tìm kiếm</span><span class=\"nav-en\">C# Lab 2: The Quest</span></span>"
  link: "/ch09/csharp-lab-2-the-quest"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu</span><span class=\"nav-en\">Chapter 11: XAML, File I/O, and Data Contract Serialization</span></span>"
  link: "/ch11/xaml-file-io-and-serialization"
---

<h1><span class="hh-en">Chapter 10: Designing Windows Store apps with XAML</span> <span class="hh-vi">Chương 10: Thiết kế ứng dụng Windows Store với XAML</span></h1>

<h2><span class="hh-en">Taking your apps to the next level</span> <span class="hh-vi">Đưa ứng dụng lên tầm cao mới</span></h2>

<figure id="fig-10-001" data-figs="10.1">
  <img src="/figs-vi/ch10/fig-10-001.jpg" alt="Fig. 10.1" />
  <figcaption><strong>Fig. 10.1</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Taking your apps to the next level<br><strong>Hình 10.1</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Đưa ứng dụng lên tầm cao mới</figcaption>
</figure>

<figure id="fig-10-002" data-figs="10.2">
  <img src="/figs-vi/ch10/fig-10-002.jpg" alt="Fig. 10.2" />
  <figcaption><strong>Fig. 10.2</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Taking your apps to the next level<br><strong>Hình 10.2</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Đưa ứng dụng lên tầm cao mới</figcaption>
</figure>

<h2><span class="hh-en">You're ready for a whole new world of app development.</span> <span class="hh-vi">Bạn đã sẵn sàng cho một thế giới phát triển ứng dụng hoàn toàn mới.</span></h2>

<Parallel>
<template #en>

Using WinForms to build Windows Desktop apps is a great way to learn important C# concepts, but there's so much more you can do with your programs. In this chapter, you'll use XAML to design your Windows Store apps, you'll learn how to build pages to fit any device, integrate your data into your pages with data binding, and use Visual Studio to cut through the mystery of XAML pages by exploring the objects created by your XAML code.

</template>
<template #vi>

Dùng WinForms xây ứng dụng Windows Desktop là cách tuyệt để học khái niệm C#, nhưng làm được nhiều hơn thế. Chương này bạn dùng XAML thiết kế ứng dụng Windows Store, học xây trang phù hợp mọi thiết bị, tích hợp dữ liệu qua liên kết dữ liệu, và dùng Visual Studio giải mã XAML bằng cách khám phá đối tượng do code XAML tạo ra.

</template>
</Parallel>

<h2><span class="hh-en">Brian's running Windows 8</span> <span class="hh-vi">Brian đang dùng Windows 8</span></h2>

<Parallel>
<template #en>

Too bad Brian's old-fashioned, old-style desktop app looks so outdated! He's sick of poking at tiny checkboxes in the desktop. Brian wants his excuse generator to be an app. Can we give him one?

</template>
<template #vi>

Tiếc là ứng dụng desktop lỗi thời của Brian trông cũ quá! Anh chán việc nhấp mấy ô checkbox bé xíu trên desktop. Brian muốn trình tạo lý do thành một ứng dụng. Ta đáp ứng được không?

</template>
</Parallel>

<figure id="fig-10-003" data-figs="10.3">
  <img src="/figs-vi/ch10/fig-10-003.jpg" alt="Fig. 10.3" />
  <figcaption><strong>Fig. 10.3</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Brian's running Windows 8<br><strong>Hình 10.3</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Brian đang dùng Windows 8</figcaption>
</figure>

<figure id="fig-10-004" data-figs="10.4">
  <img src="/figs-vi/ch10/fig-10-004.jpg" alt="Fig. 10.4" />
  <figcaption><strong>Fig. 10.4</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Brian's running Windows 8<br><strong>Hình 10.4</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Brian đang dùng Windows 8</figcaption>
</figure>

<Parallel>
<template #en>

Want to get these ideas into your brain fast? Then do these things before starting this chapter!

Windows Store apps are more complex than WinForms programs. That's why WinForms are a really effective teaching tool, but not nearly as effective for building killer apps. It's useful to take a step back and think about how you're learning, because that will help you learn more effectively. Let's do that now.

</template>
<template #vi>

Muốn đưa mấy ý này vào nhanh? Làm các việc sau trước khi bắt đầu chương! / Ứng dụng Windows Store phức tạp hơn WinForms. Đó là lý do WinForms là công cụ dạy học rất hiệu quả, nhưng không mạnh bằng để xây ứng dụng "đỉnh". Lùi lại suy nghĩ về cách học sẽ giúp học hiệu quả hơn. Giờ làm thế.

</template>
</Parallel>

<figure id="fig-10-005" data-figs="10.5">
  <img src="/figs-vi/ch10/fig-10-005.jpg" alt="Fig. 10.5" />
  <figcaption><strong>Fig. 10.5</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Brian's running Windows 8<br><strong>Hình 10.5</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Brian đang dùng Windows 8</figcaption>
</figure>

<Parallel>
<template #en>

You've laid down a good foundation of core knowledge about C#, objects, collections, and other .NET tools. Now we'll get back to building Windows Store apps with XAML. Over the next few pages, we're going to use the IDE to explore the objects that WinForms programs create and manage. Try to stay aware of what's different-and, just as importantly, what's the same-when exploring those objects, and then when you use the IDE to explore the objects that make up a Windows Store app built with XAML.

</template>
<template #vi>

Bạn đã đặt nền tảng tốt về C#, đối tượng, tập hợp và công cụ .NET. Giờ trở lại xây ứng dụng Windows Store bằng XAML. Mấy trang tới dùng IDE khám phá đối tượng WinForms tạo và quản lý. Cố nhận ra cái khác — và quan trọng không kém, cái GIỐNG NHAU — khi khám phá mấy đối tượng ấy, rồi khi dùng IDE xem các đối tượng tạo nên ứng dụng Windows Store bằng XAML.

</template>
</Parallel>

<h2><span class="hh-en">Before you continue on with this chapter, do these things:</span> <span class="hh-vi">Trước khi tiếp tục chương này, hãy làm mấy việc sau:</span></h2>

<Parallel>
<template #en>

We spent Chapter 1 and much of Chapter 2 introducing you to building Windows Store apps with XAML and the .NET Framework for Windows Store. We're going to build on knowledge from those chapters. If you want the best learning experience, we recommend that you do a few things:

- ≥ ≥ Switching gears from WinForms back to XAML is totally fine for some people, but for others it's really jarring. This will help you get these ideas into your brain faster!
- ≥ ≥ Go back to Chapter 1 and build the Save the Humans game again from scratch. This time, make sure you type in all of the code.
- ≥ ≥ And actually read the code! There are still some things in it that we haven't covered yet, but you should recognize enough of it to start to lay down a good mental foundation.

</template>
<template #vi>

Chương 1 và phần lớn Chương 2 giới thiệu xây ứng dụng Windows Store bằng XAML và .NET for Windows Store. Ta tiếp tục từ đó. Để học tốt nhất, nên:

- ≥ ≥ Chuyển từ WinForms sang XAML với người này rất xuôi, người kia lại hụt hẫng. Việc này giúp ý tưởng vào nhanh hơn!
- ≥ ≥ Về Chương 1 xây lại trò Save the Humans từ đầu. Lần này gõ hết mọi dòng code.
- ≥ ≥ Và đọc code thật! Vẫn có chỗ chưa học, nhưng đủ nhận ra để đặt nền tảng tư duy.

</template>
</Parallel>

<Parallel>
<template #en>

- ≥ ≥ Try to piece together how the game works. Don't give yourself a hard time, though. Like we said, there's still a lot we haven't covered yet.
- ≥ ≥ Pay special attention to what you do with the Basic Page template and how you swap it in for the default MainPage.xaml, because you'll be doing that several times in this chapter.
- ≥ ≥ Redo the XAML projects in Chapter 2, too. Even the exercise. Now you're ready!

</template>
<template #vi>

- ≥ ≥ Thử ghép xem game hoạt động ra sao, nhưng đừng ép mình quá. Như đã nói, còn nhiều thứ chưa học.
- ≥ ≥ Chú ý cách dùng mẫu Basic Page và thay thế MainPage.xaml mặc định, vì chương này làm thế vài lần.
- ≥ ≥ Làm lại các dự án XAML trong Chương 2, cả bài tập. Giờ sẵn sàng rồi!

</template>
</Parallel>

<figure id="fig-10-006" data-figs="10.6">
  <img src="/figs-vi/ch10/fig-10-006.jpg" alt="Fig. 10.6" />
  <figcaption><strong>Fig. 10.6</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Before you continue on with this chapter, do these things:<br><strong>Hình 10.6</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Trước khi tiếp tục chương này, hãy làm mấy việc sau:</figcaption>
</figure>

<Parallel>
<template #en>

You haven't covered 100% of what WinForms apps can do. In fact, WinForms has a graphics engine called GDI+ that's capable of surprisingly good graphics, printing, and user interaction (but it's lot more work than doing the same thing in XAML). One of the most important ways to learn programming principles is to see the same thing done in more than one way. We covered GDI+ graphics in previous editions of Head First C#, which we've made available on the Head First Labs website as a free PDF. Go have a look! http://www.headfirstlabs.com/hfcsharp

</template>
<template #vi>

Bạn chưa học 100% WinForms làm được. Thực ra WinForms có engine đồ họa GDI+ mạnh hơn tưởng tượng: vẽ, in, tương tác (nhưng tốn công hơn XAML). Một cách quan trọng học lập trình là thấy cùng việc làm bằng nhiều cách. Chúng tôi trình bày GDI+ trong các ấn bản Head First C# trước, nay phát miễn phí trên Head First Labs: http://www.headfirstlabs.com/hfcsharp

</template>
</Parallel>

<figure id="fig-10-007" data-figs="10.7">
  <img src="/figs-vi/ch10/fig-10-007.jpg" alt="Fig. 10.7" />
  <figcaption><strong>Fig. 10.7</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Before you continue on with this chapter, do these things:<br><strong>Hình 10.7</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Trước khi tiếp tục chương này, hãy làm mấy việc sau:</figcaption>
</figure>

<Parallel>
<template #en>

Scavenger Hunt!

You've learned a whole bunch of important C# concepts since you built Save the Humans in Chapter 1, and you've gotten plenty of practice using them. Now it's time to put on your detective hat and test your sleuthing skills. See if you can find all of these C# items in the Save the Humans code. We got you started with one of the answers. Can you find the rest?

(Some of these items have more than one correct answer.)

- [ ] Use a string as a key to look up an object in a Dictionary.
- [ ] Use an object initializer.
- [ ] Add two different types of object to the same collection.
- [ ] Call a static method.
- [ ] Use an event handler method.
- [ ] Use the as keyword to downcast an object.

</template>
<template #vi>

Săn tìm! / Từ khi xây Save the Humans ở Chương 1, bạn học nhiều khái niệm C# và luyện khá nhiều. Giờ đội mũ thám tử, thử tài điều tra: tìm các mục C# này trong code Save the Humans. Chúng tôi làm mẫu một đáp án. Tìm nốt nhé?

(Một số mục có hơn một đáp án đúng.)

- [ ] Dùng string làm khóa tra đối tượng trong Dictionary.
- [ ] Dùng object initializer.
- [ ] Thêm hai kiểu đối tượng khác nhau vào cùng tập hợp.
- [ ] Gọi phương thức static.
- [ ] Dùng phương thức xử lý sự kiện.
- [ ] Dùng as để ép xuống đối tượng.

</template>
</Parallel>

<Parallel>
<template #en>

- [ ] Pass a reference to an object into a method.
- Instantiate an object and one of its methods.

A new StoryBoard object is instantiated in the AnimateEnemy() method, and its Begin() method is called.

- [ ] Use an enum to assign a value.

</template>
<template #vi>

- [ ] Truyền tham chiếu đối tượng vào phương thức.
- Khởi tạo đối tượng và gọi một phương thức.

Đối tượng StoryBoard mới được tạo trong AnimateEnemy(), gọi Begin().

- [ ] Dùng enum gán giá trị.

</template>
</Parallel>

<figure id="fig-10-008" data-figs="10.8">
  <img src="/figs-vi/ch10/fig-10-008.jpg" alt="Fig. 10.8" />
  <figcaption><strong>Fig. 10.8</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Before you continue on with this chapter, do these things:<br><strong>Hình 10.8</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Trước khi tiếp tục chương này, hãy làm mấy việc sau:</figcaption>
</figure>

<figure id="fig-10-009" data-figs="10.9">
  <img src="/figs-vi/ch10/fig-10-009.jpg" alt="Fig. 10.9" />
  <figcaption><strong>Fig. 10.9</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Before you continue on with this chapter, do these things:<br><strong>Hình 10.9</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Trước khi tiếp tục chương này, hãy làm mấy việc sau:</figcaption>
</figure>

<Parallel>
<template #en>

You've learned a whole bunch of important C# concepts since you built Save the Humans in Chapter 1, and you've gotten plenty of practice using them. Now it's time to put on your detective hat and test your sleuthing skills. See if you can find all of these C# items in the Save the Humans code. We got you started with one of the answers. Can you find the rest?

(Some of these items have more than one correct answer.) These are the ones we found; you may have found others!

Use a string as a key to look up an object in a Dictionary.

</template>
<template #vi>

Từ khi xây Save the Humans ở Chương 1, bạn học nhiều khái niệm C# và luyện khá nhiều. Giờ đội mũ thám tử, thử tài điều tra: tìm các mục C# này trong code Save the Humans. Chúng tôi làm mẫu một. Tìm nốt nhé?

(Một số có hơn một đáp án.) Đây là mấy cái chúng tôi tìm; bạn có thể tìm cái khác!

Dùng string làm khóa tra đối tượng trong Dictionary.

</template>
</Parallel>

<figure id="fig-10-010" data-figs="10.10">
  <img src="/figs-vi/ch10/fig-10-010.jpg" alt="Fig. 10.10" />
  <figcaption><strong>Fig. 10.10</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Before you continue on with this chapter, do these things:<br><strong>Hình 10.10</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Trước khi tiếp tục chương này, hãy làm mấy việc sau:</figcaption>
</figure>

<Parallel>
<template #en>

In the second line of the AddEnemy() method, the string "EnemyTemplate" is used to look up a ControlTemplate object in the Resources dictionary.

Use an object initializer.

The From, To, and Duration properties of the DoubleAnimation object are initialized with an object initializer in the AnimateEnemy() method.

</template>
<template #vi>

Ở dòng hai AddEnemy(), chuỗi "EnemyTemplate" tra đối tượng ControlTemplate trong Resources dictionary.

Dùng object initializer.

Các thuộc tính From, To, Duration của DoubleAnimation khởi tạo bằng object initializer trong AnimateEnemy().

</template>
</Parallel>

<Parallel>
<template #en>

Add two different types of object to the same collection.

A StackPanel object (human) and a Rectangle object (target) are added to the playArea.Children collection in the StartGame() method.

Call a static method.

The static SetLeft() and SetTop() methods on the Canvas class are called in the target\_PointerEntered() event handler method.

</template>
<template #vi>

Thêm hai kiểu đối tượng vào cùng tập hợp.

StackPanel (human) và Rectangle (target) thêm vào playArea.Children trong StartGame().

Gọi phương thức static.

SetLeft() và SetTop() static của Canvas gọi trong handler target_PointerEntered().

</template>
</Parallel>

<h2><span class="hh-en">Use an event handler method.</span> <span class="hh-vi">Dùng phương thức xử lý sự kiện.</span></h2>

<Parallel>
<template #en>

The Properties window is used to create an event handler method for the PointerPressed event of the "human" StackPanel.

</template>
<template #vi>

Cửa sổ Properties tạo handler cho sự kiện PointerPressed của StackPanel "human".

</template>
</Parallel>

<h2><span class="hh-en">Use the as keyword to downcast an object.</span> <span class="hh-vi">Dùng as để ép xuống đối tượng.</span></h2>

<Parallel>
<template #en>

The Resources dictionary has the type &lt;object, object&gt;, so the return value of Resources["EnemyTemplate"] is downcast to the specific type ControlTemplate.

</template>
<template #vi>

Resources dictionary kiểu &lt;object, object&gt;, nên giá trị Resources["EnemyTemplate"] ép xuống ControlTemplate.

</template>
</Parallel>

<h2><span class="hh-en">Pass a reference to an object into a method.</span> <span class="hh-vi">Truyền tham chiếu đối tượng vào phương thức.</span></h2>

<Parallel>
<template #en>

A reference to a ContentControl object is passed as the first parameter to the AnimateEnemy() method.

</template>
<template #vi>

Tham chiếu ContentControl truyền làm tham số đầu của AnimateEnemy().

</template>
</Parallel>

<h2><span class="hh-en">Instantiate an object and one of its methods.</span> <span class="hh-vi">Khởi tạo đối tượng và gọi một phương thức.</span></h2>

<Parallel>
<template #en>

A new StoryBoard object is instantiated in the AnimateEnemy() method, and its Begin() method is called.

- Use an enum to assign a value.

The Visibility enum is used in the EndTheGame() method to set startButton.Visibility to the value Visibility.Collapsed.

</template>
<template #vi>

StoryBoard mới tạo trong AnimateEnemy(), gọi Begin().

- Dùng enum gán giá trị.

Enum Visibility dùng trong EndTheGame() đặt startButton.Visibility = Visibility.Collapsed.

</template>
</Parallel>

<figure id="fig-10-011" data-figs="10.11">
  <img src="/figs-vi/ch10/fig-10-011.jpg" alt="Fig. 10.11" />
  <figcaption><strong>Fig. 10.11</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Instantiate an object and one of its methods.<br><strong>Hình 10.11</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Khởi tạo đối tượng và gọi một phương thức.</figcaption>
</figure>

<h2><span class="hh-en">Windows Forms use an object graph set up by the IDE</span> <span class="hh-vi">Windows Forms dùng đồ thị đối tượng do IDE thiết lập</span></h2>

<Parallel>
<template #en>

When you create a Windows Desktop program, the IDE sets up your form and generates a bunch of code in the Form1.Designer.cs file. But what's actually in that file? There's no mystery there. You already know that each control that's on your form is an object, and you know that you can store references to objects in fields. So somewhere in that generated code is a field declaration for each object, code to instantiate it, and code to display it on the form. Let's go find those lines so we can see exactly what's going on with your forms.

</template>
<template #vi>

Khi tạo ứng dụng Windows Desktop, IDE thiết lập form và sinh loạt code trong Form1.Designer.cs. Thực ra trong đó có gì? Chẳng bí ẩn: mỗi điều khiển trên form là đối tượng, và bạn lưu tham chiếu đối tượng trong trường. Nên đâu đó trong code sinh có khai báo trường cho từng đối tượng, code khởi tạo và code hiển thị. Tìm mấy dòng ấy xem form hoạt động thế nào.

</template>
</Parallel>

<Parallel>
<template #en>

Open up the Simple Text Editor project you built in Chapter 9 and open Form1.Designer.cs. Scroll to the bottom and find the field declarations. You should see one declaration for each control:

- Expand the Windows Form Designer-generated code section and find the code that instantiates the controls: 2

The IDE may have

</template>
<template #vi>

Mở dự án Simple Text Editor Chương 9, mở Form1.Designer.cs. Cuộn xuống cuối tìm khai báo trường, thấy một khai báo cho mỗi điều khiển:

- Mở rộng phần "Windows Form Designer generated code" tìm code khởi tạo điều khiển: 2 / IDE có thể

</template>
</Parallel>

```
generated these lines in a different order, but there should be one line for each control on the form.
```

<Parallel>
<template #en>

Controls like the TableLayoutPanel and FlowLayoutPanel that contain other controls have a public property called Controls. It's a ControlCollection object, which in a lot of ways is very similar to a List&lt;Control&gt; object. Every control on your form is a subclass of Control, and adding it to a panel's Controls collection causes it to draw itself inside that panel. Scroll down and find where the Open and Save buttons are added to the FlowLayoutPanel:

The FlowLayoutPanel is in a cell in the TableLayoutPanel. Find where it and the TextBox are added:

</template>
<template #vi>

Điều khiển chứa điều khiển khác như TableLayoutPanel, FlowLayoutPanel có thuộc tính public Controls. Đó là ControlCollection, giống List&lt;Control&gt;. Mọi điều khiển trên form là lớp con Control, thêm vào Controls của panel thì tự vẽ trong panel. Cuộn tìm chỗ Open, Save thêm vào FlowLayoutPanel:

FlowLayoutPanel nằm trong ô của TableLayoutPanel. Tìm chỗ nó và TextBox được thêm:

</template>
</Parallel>

```
Your Form object is also a container, and it contains the TableLayoutPanel:
```

<figure id="fig-10-012" data-figs="10.12">
  <img src="/figs-vi/ch10/fig-10-012.jpg" alt="Fig. 10.12" />
  <figcaption><strong>Fig. 10.12</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Windows Forms use an object graph set up by the IDE<br><strong>Hình 10.12</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Windows Forms dùng đồ thị đối tượng do IDE thiết lập</figcaption>
</figure>

<figure id="fig-10-013" data-figs="10.13">
  <img src="/figs-vi/ch10/fig-10-013.jpg" alt="Fig. 10.13" />
  <figcaption><strong>Fig. 10.13</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Windows Forms use an object graph set up by the IDE<br><strong>Hình 10.13</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Windows Forms dùng đồ thị đối tượng do IDE thiết lập</figcaption>
</figure>

<h2><span class="hh-en">Use the IDE to explore the object graph</span> <span class="hh-vi">Dùng IDE khám phá đồ thị đối tượng</span></h2>

<figure id="fig-10-014" data-figs="10.14">
  <img src="/figs-vi/ch10/fig-10-014.jpg" alt="Fig. 10.14" />
  <figcaption><strong>Fig. 10.14</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Use the IDE to explore the object graph<br><strong>Hình 10.14</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Dùng IDE khám phá đồ thị đối tượng</figcaption>
</figure>

<Parallel>
<template #en>

Go back to your Simple Text Editor project and put a breakpoint on the call to InitializeComponent() in the form's constructor, then start debugging the program. When it hits the breakpoint, press F10 to step over the method. Then go to the Watch window and enter this to explore the object graph.

</template>
<template #vi>

Về Simple Text Editor đặt breakpoint ở InitializeComponent() trong hàm khởi tạo form, bắt đầu debug. Khi dừng, nhấn F10 step over. Vào Watch nhập biểu thức khám phá đồ thị đối tượng.

</template>
</Parallel>

<figure id="fig-10-015" data-figs="10.15">
  <img src="/figs-vi/ch10/fig-10-015.jpg" alt="Fig. 10.15" />
  <figcaption><strong>Fig. 10.15</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Use the IDE to explore the object graph<br><strong>Hình 10.15</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Dùng IDE khám phá đồ thị đối tượng</figcaption>
</figure>

<Parallel>
<template #en>

Click + next to "this" to expand it to see all of the fields that the IDE generated to hold references to the form's controls.

Add a watch for tableLayoutPanel1.Controls and expand Results View to see the objects it contains:

</template>
<template #vi>

Nhấp + cạnh "this" mở rộng xem mọi trường IDE sinh chứa tham chiếu điều khiển. / Thêm watch tableLayoutPanel1.Controls, mở Results View xem đối tượng bên trong:

</template>
</Parallel>

<figure id="fig-10-016" data-figs="10.16">
  <img src="/figs-vi/ch10/fig-10-016.jpg" alt="Fig. 10.16" />
  <figcaption><strong>Fig. 10.16</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Use the IDE to explore the object graph<br><strong>Hình 10.16</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Dùng IDE khám phá đồ thị đối tượng</figcaption>
</figure>

<Parallel>
<template #en>

The System.Windows.Form class doesn't actually have a Controls property. It inherits that property from its superclass, ContainerControl, which inherits it from ScrollableControl, which inherits it from Control. Keep expanding in the Watch window to move up the inheritance hierarchy to System.Windows. Forms.Control. (That's where Form inherits its Controls collection.) Expand at the Controls collection's Results View. You'll see an object for each control on the form!

Expand "base" to see the properties an object inherits from its base class:

</template>
<template #vi>

Lớp System.Windows.Form thật ra không có Controls: kế thừa từ ContainerControl ← ScrollableControl ← Control. Cứ mở rộng trong Watch để đi lên hệ thống kế thừa tới System.Windows.Forms.Control (nơi Form lấy Controls). Mở Results View thấy một đối tượng cho mỗi điều khiển!

Mở "base" xem thuộc tính kế thừa từ lớp cơ sở:

</template>
</Parallel>

<figure id="fig-10-017" data-figs="10.17">
  <img src="/figs-vi/ch10/fig-10-017.jpg" alt="Fig. 10.17" />
  <figcaption><strong>Fig. 10.17</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Use the IDE to explore the object graph<br><strong>Hình 10.17</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Dùng IDE khám phá đồ thị đối tượng</figcaption>
</figure>

<Parallel>
<template #en>

you are here 4 497 That's your last look at WinForms apps for a few chapters! We'll come back to them a couple more times, though, because they do make really good tools for learning and exploring C#.

</template>
<template #vi>

you are here 4 497 Đây là lần nhìn cuối vào WinForms trong vài chương! Nhưng ta trở lại vài lần nữa, vì nó là công cụ học và khám phá C# rất tốt.

</template>
</Parallel>

<h2><span class="hh-en">Windows Store apps use XAML to create UI objects</span> <span class="hh-vi">Ứng dụng Windows Store dùng XAML tạo đối tượng giao diện</span></h2>

<figure id="fig-10-018" data-figs="10.18">
  <img src="/figs-vi/ch10/fig-10-018.jpg" alt="Fig. 10.18" />
  <figcaption><strong>Fig. 10.18</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Windows Store apps use XAML to create UI objects<br><strong>Hình 10.18</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Ứng dụng Windows Store dùng XAML tạo đối tượng giao diện</figcaption>
</figure>

<Parallel>
<template #en>

When you use XAML to build the user interface for a Windows Store app, you're building out an object graph. And just like with WinForms, you can explore it with IDE's Watch window. Open the "fun with if-else statements" program from Chapter 2. Then open MainPage.xaml.cs, place a breakpoint in the constructor on the call to InitializeComponent(), and use the IDE to explore the app's UI objects.

</template>
<template #vi>

Khi dùng XAML xây giao diện ứng dụng Windows Store, bạn dựng đồ thị đối tượng. Như WinForms, khám phá bằng Watch của IDE. Mở chương trình "fun with if-else statements" Chương 2, mở MainPage.xaml.cs, đặt breakpoint ở InitializeComponent() trong hàm khởi tạo, dùng IDE xem đối tượng UI.

</template>
</Parallel>

<Parallel>
<template #en>

1 Start debugging, then press F10 to step over the method. Visual Studio 2012 for Windows 8 has a slightly different window layout than VS2012 for Desktop because it has more features, including multiple watch windows (which comes in handy when you need to watch many things). Choose Debug→Windows→Watch→Watch 1 to display one of the watch windows and watch this:

</template>
<template #vi>

1 Bắt đầu debug, nhấn F10 step over. Visual Studio 2012 for Windows 8 bố cục hơi khác VS2012 Desktop vì nhiều tính năng hơn, gồm nhiều cửa sổ Watch. Chọn Debug→Windows→Watch→Watch 1 để hiện và xem this:

</template>
</Parallel>

<figure id="fig-10-019" data-figs="10.19">
  <img src="/figs-vi/ch10/fig-10-019.jpg" alt="Fig. 10.19" />
  <figcaption><strong>Fig. 10.19</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Windows Store apps use XAML to create UI objects<br><strong>Hình 10.19</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Ứng dụng Windows Store dùng XAML tạo đối tượng giao diện</figcaption>
</figure>

<figure id="fig-10-020" data-figs="10.20">
  <img src="/figs-vi/ch10/fig-10-020.jpg" alt="Fig. 10.20" />
  <figcaption><strong>Fig. 10.20</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Windows Store apps use XAML to create UI objects<br><strong>Hình 10.20</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Ứng dụng Windows Store dùng XAML tạo đối tượng giao diện</figcaption>
</figure>

<Parallel>
<template #en>

&lt;/Grid&gt;

The XAML that defines the controls on a page is turned into a Page object with fields and properties that contain references to UI controls.

3 Add some of the labelToChange properties to the Watch window:

The app automatically sets the properties based on your XAML:

</template>
<template #vi>

&lt;/Grid&gt; / XAML định nghĩa điều khiển trên trang biến thành đối tượng Page với trường, thuộc tính chứa tham chiếu điều khiển UI.

3 Thêm vài labelToChange vào Watch: / Ứng dụng tự đặt thuộc tính theo XAML:

</template>
</Parallel>

<figure id="fig-10-021" data-figs="10.21">
  <img src="/figs-vi/ch10/fig-10-021.jpg" alt="Fig. 10.21" />
  <figcaption><strong>Fig. 10.21</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Windows Store apps use XAML to create UI objects<br><strong>Hình 10.21</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Ứng dụng Windows Store dùng XAML tạo đối tượng giao diện</figcaption>
</figure>

```
<TextBlock x:Name="labelToChange" Grid.Row="1" TextWrapping="Wrap" Text="Press the button to set my text" HorizontalAlignment="Center" VerticalAlignment="Center" Grid.ColumnSpan="2"/>
```

<Parallel>
<template #en>

But try putting labelToChange.Grid or labelToChange.ColumnSpan into the Watch window.

The control is a Windows.UI.Controls.TextBlock object, and that object doesn't have those properties. Can you guess what's going on with those XAML properties?

</template>
<template #vi>

Nhưng thử đưa labelToChange.Grid hay labelToChange.ColumnSpan vào Watch. / Điều khiển là Windows.UI.Controls.TextBlock, không có mấy thuộc tính đó. Đoán xem chuyện gì với thuộc tính XAML ấy?

</template>
</Parallel>

<figure id="fig-10-022" data-figs="10.22">
  <img src="/figs-vi/ch10/fig-10-022.jpg" alt="Fig. 10.22" />
  <figcaption><strong>Fig. 10.22</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Windows Store apps use XAML to create UI objects<br><strong>Hình 10.22</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Ứng dụng Windows Store dùng XAML tạo đối tượng giao diện</figcaption>
</figure>

<Parallel>
<template #en>

Now start your program again and press F10 to step over the call to InitializeComponent(). Go back to the Watch window and expand this &gt;&gt; base &gt;&gt; base to traverse back up the inheritance hierarchy.

</template>
<template #vi>

Chạy lại nhấn F10 step over InitializeComponent(). Về Watch mở rộng this >> base >> base đi ngược hệ kế thừa.

</template>
</Parallel>

<figure id="fig-10-023" data-figs="10.23">
  <img src="/figs-vi/ch10/fig-10-023.jpg" alt="Fig. 10.23" />
  <figcaption><strong>Fig. 10.23</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Windows Store apps use XAML to create UI objects<br><strong>Hình 10.23</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Ứng dụng Windows Store dùng XAML tạo đối tượng giao diện</figcaption>
</figure>

<Parallel>
<template #en>

Take a little time and explore the objects that your XAML generated. We'll dig into some of these objects later on in the book. For now, just poke around and get a sense of how many objects are behind your app.

</template>
<template #vi>

Dành chút khám phá đối tượng XAML sinh ra. Sách đi sâu hơn về sau. Còn giờ cứ nghịch để cảm nhận có bao nhiêu đối tượng đứng sau ứng dụng.

</template>
</Parallel>

<h2><span class="hh-en">Redesign the Go Fish! form as a Windows Store app page</span> <span class="hh-vi">Thiết kế lại biểu mẫu Go Fish! thành trang Windows Store</span></h2>

<Parallel>
<template #en>

The Go Fish! game that you built in Chapter 8 would make a great Windows Store app. Open Visual Studio 2012 for Windows 8 and create a new Windows Store project (just like you did for Save the Humans). Over the next few pages, you'll redesign it in XAML as a page that adjusts to different sized devices. Instead of using Windows Desktop controls on a form, you'll use Windows Store app controls on a page.

</template>
<template #vi>

Trò Go Fish! Chương 8 sẽ thành ứng dụng Windows Store tuyệt. Mở Visual Studio 2012 for Windows 8 tạo dự án mới (như Save the Humans). Mấy trang tới thiết kế lại bằng XAML thành trang tự co giãn theo thiết bị. Thay điều khiển Windows Desktop trên form bằng điều khiển Windows Store trên trang.

</template>
</Parallel>

<figure id="fig-10-024" data-figs="10.24">
  <img src="/figs-vi/ch10/fig-10-024.jpg" alt="Fig. 10.24" />
  <figcaption><strong>Fig. 10.24</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Redesign the Go Fish! form as a Windows Store app page<br><strong>Hình 10.24</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Thiết kế lại biểu mẫu Go Fish! thành trang Windows Store</figcaption>
</figure>

<figure id="fig-10-025" data-figs="10.25">
  <img src="/figs-vi/ch10/fig-10-025.jpg" alt="Fig. 10.25" />
  <figcaption><strong>Fig. 10.25</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Redesign the Go Fish! form as a Windows Store app page<br><strong>Hình 10.25</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Thiết kế lại biểu mẫu Go Fish! thành trang Windows Store</figcaption>
</figure>

<Parallel>
<template #en>

Here's how those controls will look on the app's main page:

</template>
<template #vi>

Đây là dạng mấy điều khiển ấy trên trang chính:

</template>
</Parallel>

<figure id="fig-10-026" data-figs="10.26">
  <img src="/figs-vi/ch10/fig-10-026.jpg" alt="Fig. 10.26" />
  <figcaption><strong>Fig. 10.26</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Redesign the Go Fish! form as a Windows Store app page<br><strong>Hình 10.26</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Thiết kế lại biểu mẫu Go Fish! thành trang Windows Store</figcaption>
</figure>

<figure id="fig-10-027" data-figs="10.27">
  <img src="/figs-vi/ch10/fig-10-027.jpg" alt="Fig. 10.27" />
  <figcaption><strong>Fig. 10.27</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Redesign the Go Fish! form as a Windows Store app page<br><strong>Hình 10.27</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Thiết kế lại biểu mẫu Go Fish! thành trang Windows Store</figcaption>
</figure>

<Parallel>
<template #en>

The controls will be contained in a grid, with rows and columns that expand or contract based on the size of the display. This will allow the game to shrink or grow to fit the screen. You can use the Device window in the IDE to test different screen configurations.

</template>
<template #vi>

Điều khiển nằm trong lưới, hàng cột giãn/co theo kích thước màn hình, giúp game co giãn vừa màn. Dùng cửa sổ Device trong IDE thử cấu hình màn hình khác nhau.

</template>
</Parallel>

<figure id="fig-10-028" data-figs="10.28">
  <img src="/figs-vi/ch10/fig-10-028.jpg" alt="Fig. 10.28" />
  <figcaption><strong>Fig. 10.28</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Redesign the Go Fish! form as a Windows Store app page<br><strong>Hình 10.28</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Thiết kế lại biểu mẫu Go Fish! thành trang Windows Store</figcaption>
</figure>

<figure id="fig-10-029" data-figs="10.29">
  <img src="/figs-vi/ch10/fig-10-029.jpg" alt="Fig. 10.29" />
  <figcaption><strong>Fig. 10.29</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Redesign the Go Fish! form as a Windows Store app page<br><strong>Hình 10.29</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Thiết kế lại biểu mẫu Go Fish! thành trang Windows Store</figcaption>
</figure>

<figure id="fig-10-030" data-figs="10.30">
  <img src="/figs-vi/ch10/fig-10-030.jpg" alt="Fig. 10.30" />
  <figcaption><strong>Fig. 10.30</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Redesign the Go Fish! form as a Windows Store app page<br><strong>Hình 10.30</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Thiết kế lại biểu mẫu Go Fish! thành trang Windows Store</figcaption>
</figure>

<h2><span class="hh-en">Page layout starts with controls</span> <span class="hh-vi">Bố cục trang bắt đầu từ điều khiển</span></h2>

<Parallel>
<template #en>

XAML and WinForms have one thing in common: they both rely on controls to lay out your page. The Go Fish! page has two buttons, a ListBox to show the hand, a TextBox for the user to enter the name, and four TextBlock labels. It also has two ScrollViewer controls with a white background to display the game progress and books.

</template>
<template #vi>

XAML và WinForms có một điểm chung: đều dựa vào điều khiển để bố cục. Trang Go Fish! có hai nút, ListBox hiện bài trên tay, TextBox nhập tên, bốn nhãn TextBlock, cùng hai ScrollViewer nền trắng hiện tiến trình và các book.

</template>
</Parallel>

<figure id="fig-10-031" data-figs="10.31">
  <img src="/figs-vi/ch10/fig-10-031.jpg" alt="Fig. 10.31" />
  <figcaption><strong>Fig. 10.31</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Page layout starts with controls<br><strong>Hình 10.31</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Bố cục trang bắt đầu từ điều khiển</figcaption>
</figure>

<Parallel>
<template #en>

The Basic Page template includes a grid that has two rows. The top row contains the header with the app name. The second row holds the contents, which are defined by this grid. This whole grid will be contained in row 1 of the Basic Page (it only has one column, column #0).

</template>
<template #vi>

Mẫu Basic Page gồm lưới hai hàng: hàng trên tiêu đề tên ứng dụng, hàng hai nội dung do lưới này định nghĩa. Toàn bộ lưới nằm trong hàng 1 của Basic Page (chỉ một cột, cột #0).

</template>
</Parallel>

```
<Grid Grid.Row="1" Margin="120,0,60,60"> <TextBlock Text="Your Name" Margin="0,0,0,20" Style="{StaticResource SubheaderTextStyle}"/> left margin is always 120 pixels. 1 Here's the opening tag for the grid.
```

<Parallel>
<template #en>

The margins indent the grid so it's aligned with the page. The We'll use a StackPanel to put the TextBox for the player's name and the Start button in one cell:

</template>
<template #vi>

Margin thụt lưới cho căn trang. Ta dùng StackPanel đặt TextBox tên người chơi và nút Start trong một ô:

</template>
</Parallel>

```
<StackPanel Orientation="Horizontal" Grid.Row="1"> <TextBox x:Name="playerName" FontSize="24"
```

```
Width="500" MinWidth="300" /> <Button x:Name="startButton" Margin="20,0" Content="Start the game!"/> </StackPanel> 2
```

<figure id="fig-10-032" data-figs="10.32">
  <img src="/figs-vi/ch10/fig-10-032.jpg" alt="Fig. 10.32" />
  <figcaption><strong>Fig. 10.32</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Page layout starts with controls<br><strong>Hình 10.32</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Bố cục trang bắt đầu từ điều khiển</figcaption>
</figure>

<Parallel>
<template #en>

This adds a 20-pixel space between the TextBox and the Button. When the Margin property only has two numbers, they specify horizontal (left/right) and vertical (top/bottom) margins.

Each label on the page ("Your name," "Game progress," etc.) is a TextBlock with a small margin above it and SubHeaderTextStyle applied:

</template>
<template #vi>

Tạo khoảng cách 20 pixel giữa TextBox và Button. Margin có hai số chỉ lề ngang (trái/phải) và dọc (trên/dưới). / Mỗi nhãn ("Your name," "Game progress"...) là TextBlock margin nhỏ phía trên, áp SubHeaderTextStyle:

</template>
</Parallel>

<figure id="fig-10-033" data-figs="10.33">
  <img src="/figs-vi/ch10/fig-10-033.jpg" alt="Fig. 10.33" />
  <figcaption><strong>Fig. 10.33</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Page layout starts with controls<br><strong>Hình 10.33</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Bố cục trang bắt đầu từ điều khiển</figcaption>
</figure>

```
<TextBlock Text="Game progress" Style="{StaticResource SubheaderTextStyle}" Margin="0,20,0,20" Grid.Row="2"/>
```

<Parallel>
<template #en>

A ScrollViewer control displays the game progress, with scrollbars that appear if the text is too big for the window:

</template>
<template #vi>

ScrollViewer hiện tiến trình, thanh cuộn xuất hiện khi chữ quá dài:

</template>
</Parallel>

```
<ScrollViewer Grid.Row="3" FontSize="24" Background="White" Foreground="Black" />
```

<Parallel>
<template #en>

Here's another TextBlock and ScrollViewer to display the books. The default vertical and horizontal alignment for the ScrollViewer is Stretch, and that's going to be really useful. We'll set up the rows and columns so the ScrollViewer controls expand to fit any screen size.

</template>
<template #vi>

Thêm TextBlock và ScrollViewer nữa hiện các book. Căn dọc/ngang mặc định của ScrollViewer là Stretch, rất hữu ích. Ta thiết lập hàng cột để ScrollViewer giãn vừa mọi màn hình.

</template>
</Parallel>

```
<TextBlock Text="Books" Style="{StaticResource SubheaderTextStyle}" Margin="0,20,0,20" Grid.Row="4"/> <ScrollViewer FontSize="24" Background="White" Foreground="Black" Grid.Row="5" Grid.RowSpan="2" />
```

<Parallel>
<template #en>

We used a small 40-pixel column to add space, so the ListBox and Button controls need to go in the third column. The ListBox spans rows 2 through 6, so we gave it Grid.Row="1" and Grid.RowSpan="5"-this will also let the ListBox grow to fill the page.

Remember, rows and columns start at zero, so a control in the third column has Grid.Column="2".

</template>
<template #vi>

Dùng cột nhỏ 40 pixel tạo khoảng cách, nên ListBox và Button vào cột ba. ListBox trải hàng 2–6, nên đặt Grid.Row="1" và Grid.RowSpan="5" — cũng giúp ListBox giãn đầy trang.

Nhớ hàng cột bắt đầu từ 0, điều khiển ở cột ba có Grid.Column="2".

</template>
</Parallel>

```
<TextBlock Text="Your hand" Style="{StaticResource SubheaderTextStyle}" Grid.Row="0" Grid.Column="2" Margin="0,0,0,20"/>
```

```
<ListBox x:Name="cards" Background="White" FontSize="24" Height="Auto"
```

```
Margin="0,0,0,20" Grid.Row="1" Grid.RowSpan="5" Grid.Column="2"/>
```

<Parallel>
<template #en>

The "Ask for a card" button has its horizontal and vertical alignment set to Stretch so that it fills up the cell. The 20-pixel margin at the bottom of the ListBox adds a small gap.

</template>
<template #vi>

Nút "Ask for a card" căn ngang dọc Stretch lấp đầy ô. Margin 20 pixel dưới ListBox tạo khe nhỏ.

</template>
</Parallel>

```
<Button x:Name="askForACard" Content="Ask for a card" HorizontalAlignment="Stretch" VerticalAlignment="Stretch" Grid.Row="6" Grid.Column="2"/>
```

<figure id="fig-10-034" data-figs="10.34">
  <img src="/figs-vi/ch10/fig-10-034.jpg" alt="Fig. 10.34" />
  <figcaption><strong>Fig. 10.34</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Page layout starts with controls<br><strong>Hình 10.34</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Bố cục trang bắt đầu từ điều khiển</figcaption>
</figure>

<h2><span class="hh-en">Rows and columns can resize to match the page size</span> <span class="hh-vi">Hàng và cột tự đổi kích thước theo trang</span></h2>

<figure id="fig-10-035" data-figs="10.35">
  <img src="/figs-vi/ch10/fig-10-035.jpg" alt="Fig. 10.35" />
  <figcaption><strong>Fig. 10.35</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Rows and columns can resize to match the page size<br><strong>Hình 10.35</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Hàng và cột tự đổi kích thước theo trang</figcaption>
</figure>

<Parallel>
<template #en>

Grids are very effective tools for laying out pages because they help you design pages that can be displayed on many different devices. Heights or widths that end in * adjust automatically to different screen geometries. The Go Fish! page has three columns. The first and third have widths of 5* and 2*, so they will grow or shrink proportionally and always keep a 5:2 ratio. The second column has a fixed width of 20 pixels to keep them separated. Here's how the rows and columns for the page are laid out (including the controls that live inside them):

&lt;ColumnDefinition Width="40"/&gt;

</template>
<template #vi>

Lưới rất hiệu quả bố cục trang cho nhiều thiết bị: chiều cao/rộng tận cùng * tự điều chỉnh theo màn hình. Trang Go Fish! có ba cột: cột 1 và 3 rộng 5* và 2* co giãn tỷ lệ luôn giữ 5:2, cột giữa cố định 20 pixel ngăn cách. Đây là bố cục hàng cột (kèm điều khiển):

&lt;ColumnDefinition Width="40"/&gt;

</template>
</Parallel>

<Parallel>
<template #en>

|                                                | &lt;ColumnDefinition Width="5*"/&gt;                                                                                                                                                                                        | &lt;ColumnDefinition Width="2*"/&gt;                                                                                                                                                                                               |
|------------------------------------------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| &lt;RowDefinition Height="Auto"/&gt;                 | &lt;TextBlock/&gt; Row="1" means the second row, because row numbers start at 0.                                                                                                                                            | &lt;TextBlock Grid.Column= "1"/&gt;                                                                                                                                                                                                |
| &lt;RowDefinition Height="Auto"/&gt;                 | &lt;StackPanel Grid.Row="1"&gt; &lt;TextBlock/&gt; &lt;Button/&gt; &lt;/StackPanel&gt;                                                                                                                                                        | &lt;ListBox Grid.Column="1" Grid.RowSpan="5"/&gt; This ListBox spans five rows, including the fourth row-which will grow to fill any free space. This makes the ListBox expand to fill up the entire right- hand side of the page. |
| &lt;RowDefinition Height="Auto"/&gt;                 | &lt;TextBlock Grid.Row="2"/&gt;                                                                                                                                                                                             | &lt;ListBox Grid.Column="1" Grid.RowSpan="5"/&gt; This ListBox spans five rows, including the fourth row-which will grow to fill any free space. This makes the ListBox expand to fill up the entire right- hand side of the page. |
| &lt;RowDefinition/&gt;                               | &lt;ScrollViewer Grid.Row="3"/&gt; This row is set to the default height of 1*, and the ScrollViewer in it is set to the default vertical and horizontal alignmnet of "Stretch" so it grows or shrinks to fill up the page. | &lt;ListBox Grid.Column="1" Grid.RowSpan="5"/&gt; This ListBox spans five rows, including the fourth row-which will grow to fill any free space. This makes the ListBox expand to fill up the entire right- hand side of the page. |
| &lt;RowDefinition Height="Auto"/&gt;                 | &lt;TextBlock Grid.Row="4"/&gt;                                                                                                                                                                                             | &lt;ListBox Grid.Column="1" Grid.RowSpan="5"/&gt; This ListBox spans five rows, including the fourth row-which will grow to fill any free space. This makes the ListBox expand to fill up the entire right- hand side of the page. |
| &lt;RowDefinition Height="Auto" MinHeight="150"/&gt; | &lt;ScrollViewer Grid.Row="5" Grid.RowSpan="2"&gt; This ScrollViewer has a row span of "2" to span these two rows. We gave the sixth row (which is                                                                          | &lt;ListBox Grid.Column="1" Grid.RowSpan="5"/&gt; This ListBox spans five rows, including the fourth row-which will grow to fill any free space. This makes the ListBox expand to fill up the entire right- hand side of the page. |
| &lt;RowDefinition Height="Auto"/&gt;                 | row number 5 in XAML because numbering starts at 0) a minimum height of 150 to make sure the ScrollViewer doesn't get any smaller than that.                                                                          | &lt;Button Grid.Row="6" Grid.Column="2" /&gt;                                                                                                                                                                                      |

</template>
<template #vi>

| | &lt;ColumnDefinition Width="5*"/&gt; | &lt;ColumnDefinition Width="2*"/&gt; |
|---|---|---|
| &lt;RowDefinition Height="Auto"/&gt; | &lt;TextBlock/&gt; Row="1" là hàng hai vì bắt đầu từ 0. | &lt;TextBlock Grid.Column="1"/&gt; |
| &lt;RowDefinition Height="Auto"/&gt; | &lt;StackPanel Grid.Row="1"&gt; &lt;TextBlock/&gt; &lt;Button/&gt; &lt;/StackPanel&gt; | &lt;ListBox Grid.Column="1" Grid.RowSpan="5"/&gt; ListBox trải năm hàng, gồm hàng bốn sẽ giãn lấp khoảng trống. |
| &lt;RowDefinition Height="Auto"/&gt; | &lt;TextBlock/&gt; &lt;ScrollViewer/&gt; | &lt;ScrollViewer Grid.Column="1"/&gt; |
| &lt;RowDefinition Height="*"/&gt; | &lt;ScrollViewer/&gt; | |
| &lt;RowDefinition Height="Auto"/&gt; | &lt;TextBlock/&gt; &lt;ScrollViewer/&gt; | |
| &lt;RowDefinition Height="Auto"/&gt; | &lt;TextBlock/&gt; &lt;Button/&gt; | &lt;Button Grid.Column="1"/&gt; |

</template>
</Parallel>

<Parallel>
<template #en>

XAML row and column numbering start at 0, so this Button's row is 6 and its column is 2 (to skip the middle column). Its vertical and horizontal alignment are set to Stretch so the button takes up the entire cell. The row has a height of Auto so its height is based on the contents (the button plus its margin).

Here's how the row and column definitions make the page layout work:

</template>
<template #vi>

Đánh số hàng cột XAML bắt đầu 0, nên Button này ở hàng 6 cột 2 (bỏ qua cột giữa). Căn dọc ngang Stretch lấp đầy ô. Hàng cao Auto nên chiều cao theo nội dung (nút + margin). Đây là cách định nghĩa hàng cột tạo bố cục:

</template>
</Parallel>

<figure id="fig-10-036" data-figs="10.36">
  <img src="/figs-vi/ch10/fig-10-036.jpg" alt="Fig. 10.36" />
  <figcaption><strong>Fig. 10.36</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Rows and columns can resize to match the page size<br><strong>Hình 10.36</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Hàng và cột tự đổi kích thước theo trang</figcaption>
</figure>

<figure id="fig-10-037" data-figs="10.37">
  <img src="/figs-vi/ch10/fig-10-037.jpg" alt="Fig. 10.37" />
  <figcaption><strong>Fig. 10.37</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Rows and columns can resize to match the page size<br><strong>Hình 10.37</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Hàng và cột tự đổi kích thước theo trang</figcaption>
</figure>

<h2><span class="hh-en">Use the grid system to lay out app pages</span> <span class="hh-vi">Dùng hệ lưới bố cục trang ứng dụng</span></h2>

<Parallel>
<template #en>

Ever notice how different Windows Store apps have a similar look? That's because they use a grid system to give every app what Microsoft designers call a "consistent silhouette." The grid consists of squares called units and subunits-and you've already seen them, because they're built into the IDE.

If you didn't use these buttons at the bottom of the designer to turn on the grid lines, snapping, and snapping to grid lines back in Chapter 1, use them now.

</template>
<template #vi>

Bạn để ý các ứng dụng Windows Store trông khá giống nhau không? Vì dùng hệ lưới tạo "hình dáng nhất quán" theo Microsoft. Lưới gồm ô vuông gọi là unit và subunit — bạn đã thấy, có sẵn trong IDE.

Nếu chưa dùng nút dưới designer bật đường lưới, snap ở Chương 1, bật ngay.

</template>
</Parallel>

<figure id="fig-10-038" data-figs="10.38">
  <img src="/figs-vi/ch10/fig-10-038.jpg" alt="Fig. 10.38" />
  <figcaption><strong>Fig. 10.38</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Use the grid system to lay out app pages<br><strong>Hình 10.38</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Dùng hệ lưới bố cục trang ứng dụng</figcaption>
</figure>

<Parallel>
<template #en>

In the Go Fish! app, you use the Margin property in the &lt;Grid&gt; that contained all of your controls to create the spacing. The Margin property consists of either one number (a thickness value for left, top, right, and bottom), two numbers (where the first is left and right, and the second is top and bottom), or four comma-separated numbers specifying left, top, right, and bottom thickness.

Your Go Fish! app's main page has a left margin of 120 pixels (6 units), top margin of 0 pixels, and right and bottom margins of 60 pixels (3 units):

</template>
<template #vi>

Trong Go Fish!, dùng Margin trong &lt;Grid&gt; chứa điều khiển tạo khoảng cách. Margin là một số (đều bốn phía), hai số (ngang, dọc), hoặc bốn số cách dấu phẩy (trái, trên, phải, dưới).

Trang chính có lề trái 120 pixel (6 unit), trên 0, phải và dưới 60 pixel (3 unit):

</template>
</Parallel>

```
<Grid Grid.Row="1" Margin="120,0,60,60">
```

<Parallel>
<template #en>

It also has a 1-unit margin above and below each label:

The page uses margins to add 1 unit of padding between items and text, and a column to add 2 units of padding between the ScrollViewers and ListBox.

Style="{StaticResource SubheaderTextStyle}"

</template>
<template #vi>

Còn margin 1 unit trên dưới mỗi nhãn: / Trang dùng margin thêm 1 unit giữa mục và chữ, cột thêm 2 unit giữa ScrollViewer và ListBox. / Style="{StaticResource SubheaderTextStyle}"

</template>
</Parallel>

<figure id="fig-10-039" data-figs="10.39">
  <img src="/figs-vi/ch10/fig-10-039.jpg" alt="Fig. 10.39" />
  <figcaption><strong>Fig. 10.39</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Use the grid system to lay out app pages<br><strong>Hình 10.39</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Dùng hệ lưới bố cục trang ứng dụng</figcaption>
</figure>

```
<TextBlock Text="Books" Margin="0,20,0,20" Grid.Row="4"/>
```

<h2><span class="hh-en">Q:What does setting the row height or column width to "Auto" do?</span> <span class="hh-vi">Hỏi: Đặt chiều cao hàng hay độ rộng cột thành "Auto" làm gì?</span></h2>

<Parallel>
<template #en>

A: When you set a row's Height property or a column's Width property to Auto, that causes the row or column to expand or contract so that it exactly fits its contents. You can try this out yourself to see how it works. Create a new Blank App, edit the grid in MainPage.xaml, and add a bunch of rows and columns with heights and widths set to Auto. You won't see anything in the designer because the rows and columns are empty and collapsed down to zero height. Add controls with different heights to the cells, and you'll see the rows and columns expand to fit the controls.

Q:So how is that different from setting the row height or column width to 1*, 2*, or 5*?

A:Using the * for the row height or column width causes the rows or columns to expand proportionally to fill the entire grid. If you have three columns with widths of 3*, 3*, and 4*, the 3* columns will have a width of 30% of the total grid width minus the fixed and auto columns, and the 4* column will have 40% of that total.

</template>
<template #vi>

Đ: Đặt Height hàng hay Width cột = Auto làm hàng/cột co giãn vừa khít nội dung. Tự thử: tạo Blank App, sửa lưới MainPage.xaml thêm hàng cột Auto. Designer chưa thấy gì vì rỗng co về 0. Thêm điều khiển cao thấp khác nhau, hàng cột giãn vừa.

Hỏi: Khác gì với 1*, 2*, 5*?

Đ: Dùng * làm hàng cột giãn tỷ lệ lấp đầy lưới. Ba cột 3*, 3*, 4* thì hai cột 3* chiếm 30% tổng sau trừ cột cố định/auto, cột 4* chiếm 40%.

</template>
</Parallel>

<Parallel>
<template #en>

This is one reason why the default width or height of 1* makes sense. If all of the rows or columns have that default setting, then they will evenly distribute themselves as the grid grows or shrinks.

Q:"Pixels." You keep using that word. I do not think it means what you think it means.

A: Many XAML developers use the term pixel, but you're right-technically you aren't using the same kind of pixels you see on your screen. The technical term for the numbers in the Margin, Height, Width, and other properties is device-independent unit. Windows Store apps need to work on many different screen sizes and shapes, so no matter how big or small a device your app is displayed on, each device-independent unit will always be a 1/96th of an inch. Five of these device-independent units combine to make a page layout subunit, and four subunits make a page layout unit. It's a little confusing talking about units for page layout versus device-independent unit, so we'll keep using the word pixel to mean deviceindependent unit.

</template>
<template #vi>

Đó là lý do mặc định 1* hợp lý: nếu tất cả đều 1*, chúng chia đều khi lưới co giãn.

Hỏi: "Pixel." Bạn cứ dùng từ đó, tôi không nghĩ nó là cái bạn nghĩ.

Đ: Nhiều dev XAML gọi pixel, nhưng đúng ra không phải pixel màn hình. Tên kỹ thuật là device-independent unit (đơn vị độc lập thiết bị). Ứng dụng Windows Store chạy nhiều kích cỡ, nên mỗi đơn vị luôn bằng 1/96 inch dù màn to nhỏ. Năm đơn vị thành một subunit bố cục, bốn subunit thành một unit. Hơi rối, nên ta vẫn gọi pixel ý là device-independent unit.

</template>
</Parallel>

<Parallel>
<template #en>

You can specify any XAML height or width in different units by adding in (inches), cm (centimeters), or pt (points, where a typographer's point is 1/72nd of an inch). Try laying out a page using inches or centimeters. Then take a physical ruler and hold it up to your screen to prove to yourself that Windows resizes your app properly.

Q:Is there an easy way to make sure that my app looks good on many different monitors?

A: Yes, the IDE gives you useful tools for doing that.The IDE's XAML page designer gives you a few different ways to see how your page will look on different devices. You can use the Device window to show your page in different resolutions or split modes. And later on, we'll show you how to run your app in a simulator that lets you interact with your app in simulated devices that have various sizes and shapes.

</template>
<template #vi>

Chỉ định chiều cao/rộng XAML bằng in (inch), cm, pt (1/72 inch). Thử bố cục bằng inch hay cm rồi đứng thước lên màn hình tự kiểm chứng Windows co giãn đúng.

Hỏi: Có cách dễ đảm bảo app đẹp trên nhiều màn không?

Đ: Có, IDE có công cụ. Designer XAML cho xem trang trên thiết bị khác nhau qua cửa sổ Device (độ phân giải, chế độ tách). Sau nữa chỉ chạy trong simulator tương tác với thiết bị giả lập nhiều cỡ.

</template>
</Parallel>

<Parallel>
<template #en>

When a row or column has a height or width of Auto, that tells it to grow or shrink to exactly fit its contents.

You can read more about laying out app pages in the Dev Center: http://msdn.microsoft.com/en-us/library/windows/apps/hh872191.aspx Use XAML to redesign each of these Windows Desktop forms as Windows Store apps. Create a new Windows Store Blank App project for each of them, add a new Basic Page item for each of these apps (just like you did for Save the Humans), and modify each page by updating the grid and adding controls. You don't need to get them working. Just create the XAML so they match the screenshots.

</template>
<template #vi>

Hàng hay cột Auto co giãn khít nội dung. / Đọc thêm bố cục trang tại Dev Center: http://msdn.microsoft.com/en-us/library/windows/apps/hh872191.aspx Dùng XAML thiết kế lại từng biểu mẫu Windows Desktop thành ứng dụng Windows Store. Tạo Blank App mới, thêm Basic Page (như Save the Humans), sửa lưới thêm điều khiển. Không cần chạy được, chỉ tạo XAML khớp ảnh chụp.

</template>
</Parallel>

<figure id="fig-10-040" data-figs="10.40">
  <img src="/figs-vi/ch10/fig-10-040.jpg" alt="Fig. 10.40" />
  <figcaption><strong>Fig. 10.40</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Q:What does setting the row height or column width to "Auto" do?<br><strong>Hình 10.40</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Hỏi: Đặt chiều cao hàng hay độ rộng cột thành "Auto" làm gì?</figcaption>
</figure>

<figure id="fig-10-041" data-figs="10.41">
  <img src="/figs-vi/ch10/fig-10-041.jpg" alt="Fig. 10.41" />
  <figcaption><strong>Fig. 10.41</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Q:What does setting the row height or column width to "Auto" do?<br><strong>Hình 10.41</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Hỏi: Đặt chiều cao hàng hay độ rộng cột thành "Auto" làm gì?</figcaption>
</figure>

<Parallel>
<template #en>

Find the right spot in each Basic Page XAML to add your new Grid or StackPanel to contain the rest of the controls for the page. You'll add them to the second row (Grid.Row="1") of a newly added Blank Page.

</template>
<template #vi>

Tìm chỗ hợp lý trong Basic Page XAML thêm Grid hay StackPanel chứa điều khiển. Thêm vào hàng hai (Grid.Row="1") của Blank Page mới.

</template>
</Parallel>

```
Find this comment and add your new grid above it. Here's the <Grid> for this page. We collapsed it in the IDE.
```

<figure id="fig-10-042" data-figs="10.42">
  <img src="/figs-vi/ch10/fig-10-042.jpg" alt="Fig. 10.42" />
  <figcaption><strong>Fig. 10.42</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Q:What does setting the row height or column width to "Auto" do?<br><strong>Hình 10.42</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Hỏi: Đặt chiều cao hàng hay độ rộng cột thành "Auto" làm gì?</figcaption>
</figure>

<h2><span class="hh-en">XAML is flexible about tag order</span> <span class="hh-vi">XAML linh hoạt về thứ tự thẻ</span></h2>

<Parallel>
<template #en>

We asked you to add the XAML code for your page layout below the row definitions because it's an easy location to find in your XAML file. Some developers like to keep the XAML code in the same order that it's displayed on the page. They might put it underneath the closing &lt;/Grid&gt; tag for the grid that contains the back button and page title instead. We encourage you to experiment with this, because it's good to get a feel for what seems most intuitive for you.

Use StackPanels to design this form. It's broken into two groups. Group headers have GroupHeaderTextStyle applied, a 40-pixel margin between groups, and a 20-pixel margin after the group header. The labels above the items have BodyTextStyle applied, and a 10-pixel margin above the item. There's a 20-pixel margin between items.

</template>
<template #vi>

Ta bảo thêm code XAML dưới định nghĩa hàng vì dễ tìm. Một số dev thứ tự theo cách hiện trên trang, đặt dưới thẻ đóng &lt;/Grid&gt; chứa nút Back và tiêu đề. Cứ thử để tìm cách trực quan nhất với bạn.

Dùng StackPanel thiết kế biểu mẫu này, chia hai nhóm. Tiêu đề nhóm SubheaderTextStyle, margin 40 giữa nhóm, 20 sau tiêu đề. Nhãn trên mục BodyTextStyle, margin 10 trên mục, 20 giữa các mục.

</template>
</Parallel>

<figure id="fig-10-043" data-figs="10.43">
  <img src="/figs-vi/ch10/fig-10-043.jpg" alt="Fig. 10.43" />
  <figcaption><strong>Fig. 10.43</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — XAML is flexible about tag order<br><strong>Hình 10.43</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — XAML linh hoạt về thứ tự thẻ</figcaption>
</figure>

<figure id="fig-10-044" data-figs="10.44">
  <img src="/figs-vi/ch10/fig-10-044.jpg" alt="Fig. 10.44" />
  <figcaption><strong>Fig. 10.44</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — XAML is flexible about tag order<br><strong>Hình 10.44</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — XAML linh hoạt về thứ tự thẻ</figcaption>
</figure>

<Parallel>
<template #en>

Use a Grid to design this form. It has eight rows with height set to Auto so they expand to fit their contents. Use StackPanels to put multiple controls in the same row.

</template>
<template #vi>

Dùng Grid thiết kế biểu mẫu này. Tám hàng Auto giãn vừa nội dung. Dùng StackPanel đặt nhiều điều khiển cùng một hàng.

</template>
</Parallel>

<figure id="fig-10-045" data-figs="10.45">
  <img src="/figs-vi/ch10/fig-10-045.jpg" alt="Fig. 10.45" />
  <figcaption><strong>Fig. 10.45</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — XAML is flexible about tag order<br><strong>Hình 10.45</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — XAML linh hoạt về thứ tự thẻ</figcaption>
</figure>

<Parallel>
<template #en>

Get your pages to look just like these screenshots by adding dummy data to the controls that would normally be filled in using the methods and properties in your classes.

</template>
<template #vi>

Làm trang giống ảnh chụp bằng thêm dữ liệu giả vào điều khiển mà bình thường điền qua phương thức, thuộc tính của lớp.

</template>
</Parallel>

<figure id="fig-10-046" data-figs="10.46">
  <img src="/figs-vi/ch10/fig-10-046.jpg" alt="Fig. 10.46" />
  <figcaption><strong>Fig. 10.46</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — XAML is flexible about tag order<br><strong>Hình 10.46</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — XAML linh hoạt về thứ tự thẻ</figcaption>
</figure>

<Parallel>
<template #en>

you are here 4 When you use the IDE's "New Item..." option to add a Basic Page to your project, you might see an error message in the designer because it's expecting the project to be built. Rebuild the solution to make the error go away.

</template>
<template #vi>

you are here 4 Khi dùng "New Item..." thêm Basic Page, designer có thể báo lỗi vì dự án chưa build. Rebuild solution là hết.

</template>
</Parallel>

<figure id="fig-10-047" data-figs="10.47">
  <img src="/figs-vi/ch10/fig-10-047.jpg" alt="Fig. 10.47" />
  <figcaption><strong>Fig. 10.47</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — XAML is flexible about tag order<br><strong>Hình 10.47</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — XAML linh hoạt về thứ tự thẻ</figcaption>
</figure>

<Parallel>
<template #en>

Use XAML to redesign each of these Windows Desktop forms as Windows Store apps. Create a new Windows Store Blank App project for each of them, add a new Basic Page item for each of these apps (just like you did for Save the Humans), and modify each page by updating the grid and adding controls. You don't need to get them working. Just create the XAML so they match the screenshots.

</template>
<template #vi>

Dùng XAML thiết kế lại từng biểu mẫu Windows Desktop thành ứng dụng Windows Store. Tạo Blank App mới, thêm Basic Page, sửa lưới thêm điều khiển. Không cần chạy được, chỉ XAML khớp ảnh.

</template>
</Parallel>

```
<StackPanel Grid.Row="1" Margin="120,0"> <TextBlock Text="Worker Bee Assignments" Style="{StaticResource GroupHeaderTextStyle}"/> <StackPanel Orientation="Horizontal" Margin="0,20,0,0"> <StackPanel Margin="0,0,20,0"> <TextBlock Text="Job" Margin="0,0,0,10" Style="{StaticResource BodyTextStyle}"/> <ComboBox SelectedIndex="0"> <ComboBoxItem Content="Baby bee tutoring"/> <ComboBoxItem Content="Egg care"/> <ComboBoxItem Content="Hive maintenance"/> <ComboBoxItem Content="Honey manufacturing"/> <ComboBoxItem Content="Nectar collector"/> <ComboBoxItem Content="Sting patrol"/> </ComboBox> </StackPanel> <StackPanel> <TextBlock Text="Shifts" Margin="0,0,0,10" Style="{StaticResource BodyTextStyle}"/> <TextBox/> </StackPanel> <Button Content="Assign this job to a bee" Margin="20,20,0,0" Style="{StaticResource TextButtonStyle}" /> </StackPanel> <Button Content="Work the next shift" Margin="0,20,0,0" /> <TextBlock Text="Shift report" Margin="0,40,0,20" Style="{StaticResource GroupHeaderTextStyle}"/> <ScrollViewer BorderThickness="2" BorderBrush="White" Height="250" Content=" Report for shift #20&#13; Worker #1 will be done with 'Nectar collector' after this shift&#13; Worker #2 finished the job&#13; Worker #2 is not working&#13; Worker #3 is doing 'Sting patrol' for 3 more shifts&#13; Worker #4 is doing 'Baby bee tutoring' for 6 more shifts "/> </StackPanel> Here's the dummy data we used to populate the shift report. The Content property ignores line breaks-we added them to make the solution easier to read. This is the header for the second group, with a 40 pixel margin above and 20 pixel margin below. Here's the margin we gave you. Leaving off the right and bottom margin causes them to mirror the top and left (120 and 0). Does your XAML code look different from ours? There are many ways to display very similar (or even identical) pages in XAML.
```

```
<Grid Grid.Row="1" Margin="120,0"> <Grid.RowDefinitions> <RowDefinition Height="Auto"/><RowDefinition Height="Auto"/> <RowDefinition Height="Auto"/><RowDefinition Height="Auto"/> <RowDefinition Height="Auto"/><RowDefinition Height="Auto"/> <RowDefinition Height="Auto"/><RowDefinition Height="Auto"/> </Grid.RowDefinitions> <TextBlock Text="Lumberjack name" Margin="0,0,0,10" Style="{StaticResource BodyTextStyle}"/> <TextBox Grid.Row="1"/> <TextBlock Grid.Row="2" Text="Breakfast line" Margin="0,20,0,10" Style="{StaticResource BodyTextStyle}"/> <ListBox Grid.Row="3"> <ListBoxItem Content="1. Ed"/> <ListBoxItem Content="2. Billy"/> <ListBoxItem Content="3. Jones"/> <ListBoxItem Content="4. Fred"/> <ListBoxItem Content="5. Johansen"/> <ListBoxItem Content="6. Bobby, Jr."/> </ListBox> <TextBlock Grid.Row="4" Text="Feed a lumberjack" Margin="0,20,0,10" Style="{StaticResource BodyTextStyle}"/> <StackPanel Grid.Row="5" Orientation="Horizontal"> <TextBox Text="2" Margin="0,0,20,0"/> <ComboBox SelectedIndex="0" Margin="0,0,20,0"> <ComboBoxItem Content="Crispy"/> <ComboBoxItem Content="Soggy"/> <ComboBoxItem Content="Browned"/> <ComboBoxItem Content="Banana"/> </ComboBox> <Button Content="Add flapjacks" Style="{StaticResource TextButtonStyle}"/> </StackPanel> <ScrollViewer Grid.Row="6" Margin="0,20,0,0" Content="Ed has 7 flapjacks" BorderThickness="2" BorderBrush="White"/> <StackPanel Grid.Row="7" Orientation="Horizontal" Margin="0,40,0,0"> <Button Content="Add Lumberjack" Margin="0,0,20,0" /> <Button Content="Next Lumberjack" /> </StackPanel> We removed line breaks to make the row definitions fit on this page. Just to be 100% clear, we asked you to add these dummy items as part of the exercise, to make the form look like it's being used. You're about to learn how to bind controls like this ListBox to properties in your classes. More dummy content...
```

<figure id="fig-10-048" data-figs="10.48">
  <img src="/figs-vi/ch10/fig-10-048.jpg" alt="Fig. 10.48" />
  <figcaption><strong>Fig. 10.48</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — XAML is flexible about tag order<br><strong>Hình 10.48</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — XAML linh hoạt về thứ tự thẻ</figcaption>
</figure>

<Parallel>
<template #en>

What do you think of this page layout? Would it make more sense to move the Add and Next buttons into a standard Windows 8 app bar?

&lt;/Grid&gt;

</template>
<template #vi>

Bạn nghĩ bố cục này thế nào? Chuyển nút Add và Next vào app bar chuẩn Windows 8 hợp hơn không?

&lt;/Grid&gt;

</template>
</Parallel>

<h2><span class="hh-en">Data binding connects your XAML pages to your classes</span> <span class="hh-vi">Liên kết dữ liệu nối trang XAML với lớp của bạn</span></h2>

<Parallel>
<template #en>

Your TextBlocks, ScrollViewers, TextBoxes, and other controls are built for displaying data. When you were using WinForms, you had to use properties to display text or add list items. That will work with XAML too, but there's another way: you can use data binding to automatically populate the controls on your page with data. Even better, you can also use data binding to have your controls update properties in your classes.

</template>
<template #vi>

TextBlocks, ScrollViewers, TextBoxes và điều khiển khác dùng để hiện dữ liệu. Với WinForms bạn dùng thuộc tính ghi chữ hay thêm mục danh sách. XAML cũng làm được, nhưng có cách khác: liên kết dữ liệu tự điền dữ liệu vào điều khiển. Hay hơn, liên kết dữ liệu còn cho điều khiển cập nhật thuộc tính trong lớp của bạn.

</template>
</Parallel>

<figure id="fig-10-049" data-figs="10.49">
  <img src="/figs-vi/ch10/fig-10-049.jpg" alt="Fig. 10.49" />
  <figcaption><strong>Fig. 10.49</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Data binding connects your XAML pages to your classes<br><strong>Hình 10.49</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Liên kết dữ liệu nối trang XAML với lớp của bạn</figcaption>
</figure>

<h2><span class="hh-en">Context, path, and binding</span> <span class="hh-vi">Ngữ cảnh, đường dẫn và liên kết</span></h2>

<Parallel>
<template #en>

Data binding in XAML is a relationship between the source property of an object that feeds data to a control and the target property of the control that displays the data. To set up data binding, the control's data context must be set to a reference to the data object. The binding for the control must be set to a binding path, which is the property on the object to bind to. Once these things are set, the control will automatically read the source property and display the data as its content.

The binding path for this TextBlock control is the Cash property. It will display the value of Cash for whatever object it's bound to.

To set up data binding in XAML, set the property that you want to bind to {Binding Path}:

</template>
<template #vi>

Liên kết dữ liệu trong XAML là quan hệ giữa thuộc tính nguồn của đối tượng cung cấp dữ liệu và thuộc tính đích của điều khiển hiển thị. Để thiết lập, DataContext của điều khiển phải trỏ tới đối tượng dữ liệu, Binding phải là đường dẫn (thuộc tính trên đối tượng). Xong là điều khiển tự đọc và hiển thị.

Đường dẫn của TextBlock này là Cash, hiện giá trị Cash của đối tượng nó liên kết.

Để liên kết trong XAML, đặt thuộc tính muốn liên kết thành {Binding Path}:

</template>
</Parallel>

```
<TextBlock x:Name="walletTextBlock" Text="{Binding Cash}"/>
```

<Parallel>
<template #en>

Then you just need an object to bind to-in this case, a Guy object named joe whose Cash property is set to the decimal value 325.50. Giving the TextBlock's DataContext a reference to the Guy object sets up the context.

Guy joe = new Guy("Joe", 47, 325.50M); walletTextBlock.DataContext = joe;

</template>
<template #vi>

Rồi cần đối tượng để liên kết — ở đây Guy tên joe có Cash = 325.50. Gán DataContext của TextBlock tới Guy thiết lập ngữ cảnh.

Guy joe = new Guy("Joe", 47, 325.50M); walletTextBlock.DataContext = joe;

</template>
</Parallel>

<Parallel>
<template #en>

The data context for this TextBlock is a reference to a Guy object. The TextBlock will read any bound properties from the Guy object.

Now your binding is set up! You've set the data context to an instance of Guy, you've set the binding path to the Cash property. The TextBlock sees its binding is set to Cash, then looks for a property called Cash on its data object.

You can actually leave out the path and just set the property to {Binding}. In this case, it will call the Guy object's ToString() method.

</template>
<template #vi>

DataContext của TextBlock là tham chiếu Guy. TextBlock đọc mọi thuộc tính liên kết từ Guy.

Liên kết xong rồi! Đặt data context là instance Guy, đường dẫn Cash. TextBlock thấy Cash thì tìm thuộc tính Cash trên đối tượng.

Thực ra bỏ đường dẫn, chỉ ghi {Binding} cũng được — khi đó gọi ToString() của Guy.

</template>
</Parallel>

<h2><span class="hh-en">Two-way binding can get or set the source property</span> <span class="hh-vi">Liên kết hai chiều đọc và ghi thuộc tính nguồn</span></h2>

<Parallel>
<template #en>

Binding can read data from the data object. It can also use two-way binding to modify the source property:

&lt;TextBox x:Name="ageTextBox" Text="{Binding Age, Mode=TwoWay}"/&gt;

This TextBox's binding path is the Age property, and the binding is set to two-way mode. When the page is displayed, the TextBox will show the value of the Age property of whatever object it's bound to. If you change the value in the TextBox, the control will call the Age property's set accessor to update the value.

</template>
<template #vi>

Binding đọc dữ liệu từ đối tượng, cũng dùng hai chiều để sửa thuộc tính nguồn:

&lt;TextBox x:Name="ageTextBox" Text="{Binding Age, Mode=TwoWay}"/&gt;

Đường dẫn Age, chế độ TwoWay. Khi hiện trang, TextBox hiện Age của đối tượng. Sửa chữ trong TextBox, điều khiển gọi set của Age cập nhật.

</template>
</Parallel>

<figure id="fig-10-050" data-figs="10.50">
  <img src="/figs-vi/ch10/fig-10-050.jpg" alt="Fig. 10.50" />
  <figcaption><strong>Fig. 10.50</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Two-way binding can get or set the source property<br><strong>Hình 10.50</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Liên kết hai chiều đọc và ghi thuộc tính nguồn</figcaption>
</figure>

<h2><span class="hh-en">Bind to collections with ObservableCollection</span> <span class="hh-vi">Liên kết tập hợp với ObservableCollection</span></h2>

<Parallel>
<template #en>

Some controls like TextBlock or TextBox display a string. Other controls like ScrollViewer display content from an object. But you've also seen controls that display a collection: ListBox and ComboBox. That's why .NET comes with ObservableCollection&lt;T&gt;, a collection class that's built specifically for data binding. It works a lot like List&lt;T&gt; (you'll see it in action on the next page).

</template>
<template #vi>

TextBlock hay TextBox hiện chuỗi; ScrollViewer hiện nội dung đối tượng. Còn điều khiển hiện tập hợp: ListBox, ComboBox. Nên .NET có ObservableCollection&lt;T&gt; thiết kế riêng cho liên kết dữ liệu, hoạt động như List&lt;T&gt; (sẽ thấy trang sau).

</template>
</Parallel>

<figure id="fig-10-051" data-figs="10.51">
  <img src="/figs-vi/ch10/fig-10-051.jpg" alt="Fig. 10.51" />
  <figcaption><strong>Fig. 10.51</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Bind to collections with ObservableCollection<br><strong>Hình 10.51</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Liên kết tập hợp với ObservableCollection</figcaption>
</figure>

<h2><span class="hh-en">Use code for binding (without using any XAML at all!)</span> <span class="hh-vi">Liên kết bằng code (chẳng cần XAML!)</span></h2>

<Parallel>
<template #en>

If you examine a control, you won't actually see a property called Binding. There's no direct way in C# to get a reference to a property on an object, just the whole object. When you create the XAML code for a data binding, it sets up the binding using an instance of a Binding object that stores the name of the target property as a string. Here's code-behind that creates a Guy object, then sets up binding for a TextBlock called walletTextBlock so its Text property is bound to the Guy object's Cash property.

</template>
<template #vi>

Soi điều khiển sẽ không thấy thuộc tính Binding. C# không lấy trực tiếp tham chiếu tới thuộc tính, chỉ có cả đối tượng. Khi tạo XAML liên kết, nó dùng instance Binding lưu tên thuộc tính đích dạng chuỗi. Code-behind tạo Guy rồi liên kết TextBlock walletTextBlock.Text với Cash của Guy.

</template>
</Parallel>

```
Guy joe = new Guy("Joe", 47, 325.50M); Binding cashBinding = new Binding(); cashBinding.Path = new PropertyPath("Cash"); cashBinding.Source = joe; walletTextBlock.SetBinding(TextBlock.TextProperty, cashBinding); There's a class called DependencyProperty, and the TextBlock class has a whole bunch of static properties that are instances of it. One of them is called TextProperty.
```

<Parallel>
<template #en>

Data binding is built to cause you as few headaches as possible. If you set the binding path to a property that isn't in the data context, it won't display or set any data, but it also won't cause your program to break.

When you bind the ListBox's ItemsSource property to an ObservableCollection, it displays all of the items in the collection.

</template>
<template #vi>

Liên kết dữ liệu thiết kế ít gây đau đầu: đường dẫn sai thuộc tính thì không hiện/ghi gì, nhưng cũng không làm sập chương trình.

Gắn ItemsSource của ListBox vào ObservableCollection, nó hiện mọi mục trong tập hợp.

</template>
</Parallel>

<h2><span class="hh-en">XAML controls can contain text...and more</span> <span class="hh-vi">Điều khiển XAML chứa được chữ... và nhiều hơn</span></h2>

<Parallel>
<template #en>

Let's talk a little more about XAML markup (that's what the M in XAML stands for, and it refers to the tags that define the page) and code-behind (the code in the .cs file that's joined with the markup).

When you use a Grid or StackPanel control, you add the controls that they contain between the opening and closing tags. You can also use the same thing for other kinds of controls. For controls like TextBlock and TextBox, you can set the Text property by adding text and a closing tag:

</template>
<template #vi>

Nói thêm về markup XAML (chữ M trong XAML — các thẻ định nghĩa trang) và code-behind (code .cs ghép với markup).

Dùng Grid hay StackPanel, bạn đặt điều khiển con giữa thẻ mở và đóng. Với TextBlock, TextBox đặt Text bằng chữ giữa thẻ:

</template>
</Parallel>

```
<TextBlock>This is the text to display</TextBlock>
```

```
the Text property.
```

<Parallel>
<template #en>

When you do this, you'll use &lt;LineBreak/&gt; instead of &amp;#13; to add line breaks. What you're really doing here is specifying the Unicode character U+0013, which is interpreted as a line break. You can also specify it in hex: &amp;#xD; gives you a line break, &amp;#xA3; gives you a £ character (remember Charmap?).

</template>
<template #vi>

Khi đó dùng &lt;LineBreak/&gt; thay &amp;#13; để xuống dòng. Thực ra bạn chỉ định ký tự Unicode U+0013, được hiểu là xuống dòng. Cũng gõ hex: &amp;#xD; xuống dòng, &amp;#xA3; ra £ (nhớ Charmap?).

</template>
</Parallel>

```
<TextBlock>First line<LineBreak/>Second line</TextBlock>
```

<Parallel>
<template #en>

Try adding that TextBlock to a XAML page, then use Edit Text to edit it and press Shift-Enter to add a break. The IDE will add this:

</template>
<template #vi>

Thử thêm TextBlock ấy vào trang XAML, dùng Edit Text sửa nhấn Shift-Enter thêm xuống dòng. IDE thêm:

</template>
</Parallel>

```
<TextBlock> <Run Text="First line"/> <LineBreak/> <Run Text="Second line"/> </TextBlock>
```

<Parallel>
<template #en>

All three of those options may look the same on the screen, but they create different object graphs. Each &lt;Run&gt; tag is turned into its own string object, and each of those strings can be given its own name:

</template>
<template #vi>

Ba cách trên trông giống nhau trên màn hình nhưng tạo đồ thị đối tượng khác nhau. Mỗi thẻ &lt;Run&gt; thành một đối tượng chuỗi riêng, đặt tên riêng được:

</template>
</Parallel>

```
<Run Text="First line" x:Name="firstLine" />
```

<Parallel>
<template #en>

You can use this to modify that string in your C# code behind the XAML form:

</template>
<template #vi>

Dùng thế sửa chuỗi từ code-behind C#:

</template>
</Parallel>

```
firstLine.Text = "This is new text for the first line";
```

<Parallel>
<template #en>

Content controls like ScrollViewer have a Content property (instead of a Text property) that doesn't have to be text-it can contain any control. And there are many content controls. One useful one is Border, which you can use to add a background and border to controls like TextBlock that don't have one:

</template>
<template #vi>

Điều khiển nội dung như ScrollViewer có Content (không phải Text), không nhất thiết là chữ — chứa điều khiển bất kỳ. Có nhiều content control; một cái hữu ích là Border thêm nền và viền cho TextBlock vốn không có:

</template>
</Parallel>

```
<Border Background="Blue" BorderBrush="Green" BorderThickness="3"> </Border>
```

<Parallel>
<template #en>

ScrollViewer inherits from ContentControl, which is the same control you used to create your enemy in Save the Humans. Your ContentControl contained a Grid, which contained three Ellipses.

This is just like using

</template>
<template #vi>

ScrollViewer kế thừa ContentControl — chính điều khiển bạn dùng tạo kẻ thù trong Save the Humans. ContentControl chứa Grid, Grid chứa ba Ellipse.

Giống như dùng

</template>
</Parallel>

<figure id="fig-10-052" data-figs="10.52">
  <img src="/figs-vi/ch10/fig-10-052.jpg" alt="Fig. 10.52" />
  <figcaption><strong>Fig. 10.52</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — XAML controls can contain text...and more<br><strong>Hình 10.52</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Điều khiển XAML chứa được chữ... và nhiều hơn</figcaption>
</figure>

<h2><span class="hh-en">Q:My page had a Grid that contained another Grid, which contained a StackPanel. Is there a limit to how many controls can live inside other controls?</span> <span class="hh-vi">Hỏi: Trang mình có Grid chứa Grid khác chứa StackPanel. Có giới hạn số điều khiển lồng nhau không?</span></h2>

<Parallel>
<template #en>

A: No. You can nest controls inside of other controls, and those controls can in turn contain additional controls. In fact, later on in the book you'll learn about how to build up your own controls by starting with a container and adding content to it. You can put a Grid into any content control-you already did this once when you created the enemy out of a Grid and three Ellipse controls in Save the Humans. That's one of the strengths of using XAML to design your apps: it gives you the ability to create complex pages out of simple controls.

</template>
<template #vi>

Đ: Không. Bạn lồng điều khiển trong điều khiển, rồi lại lồng nữa. Sau này học tự xây điều khiển từ container thêm nội dung. Cho Grid vào bất kỳ content control — bạn đã làm khi tạo kẻ thù từ Grid + ba Ellipse. Đó là sức mạnh XAML: tạo trang phức tạp từ điều khiển đơn giản.

</template>
</Parallel>

<h2><span class="hh-en">Q:If I can lay out the same page using either a Grid or a StackPanel, which one should I use?</span> <span class="hh-vi">Hỏi: Nếu bố cục được bằng Grid hay StackPanel thì chọn cái nào?</span></h2>

<Parallel>
<template #en>

A:It depends a lot on the situation. There is no "right" answer: sometimes it makes more sense to use a StackPanel, sometimes it makes sense to use a Grid, and sometimes it makes sense to combine them. And those aren't the only options, either. You used a Canvas in Save the Humans, which is a container control that allows you to use the Canvas.Left and Canvas.Top properties to position controls at specific coordinates. All three of these controls are subclasses of Panel, and among the behaviors they inherit from that base class is the ability to host multiple other controls.

</template>
<template #vi>

Đ: Tùy tình huống, không có đáp án "đúng": lúc StackPanel hợp, lúc Grid hợp, lúc ghép cả hai. Còn lựa chọn khác: Save the Humans dùng Canvas, container định vị điều khiển theo tọa độ Canvas.Left, Canvas.Top. Cả ba kế thừa Panel, cùng có khả năng chứa nhiều điều khiển con.

</template>
</Parallel>

<h2><span class="hh-en">Q: Does that mean there are controls that can only host a single control?</span> <span class="hh-vi">Hỏi: Vậy có điều khiển chỉ chứa được một điều khiển con không?</span></h2>

<Parallel>
<template #en>

A: Yes. Try adding a ScrollViewer to a page. Then nest two other controls inside it. Here's what you'll see:

That's because this XAML sets the Content property on the ScrollViewer object, and that property is of type object. If you replace the ScrollViewer tags with Grid tags:

This will work just fine, because the contained controls are added to a collection called Children. (Your code in Save the Humans used the Children collection to add enemies.)

Q: Why do some controls like TextBlock have a Text property instead of a Content property?

A:Because those controls can only host text, so they have a string property called Text instead of an object property called Content. This is called the default property of the control. The default property of a Grid or StackPanel is its Children collection.

</template>
<template #vi>

Đ: Có. Thử thêm ScrollViewer vào trang rồi lồng hai điều khiển. Bạn thấy: / Vì XAML đặt Content của ScrollViewer kiểu object. Thay thẻ ScrollViewer bằng Grid: / Chạy tốt vì điều khiển con thêm vào tập hợp Children. (Code Save the Humans dùng Children thêm kẻ thù.)

Hỏi: Sao TextBlock có Text thay vì Content?

Đ: Vì chỉ chứa chữ, nên có thuộc tính string Text thay vì object Content. Đó là thuộc tính mặc định; của Grid/StackPanel là Children.

</template>
</Parallel>

<Parallel>
<template #en>

Q: Should I be typing in my XAML code, or using the IDE's designer to drag controls out of the toolbox?

A: You should try both, and do what's most comfortable to you. A lot of developers rely heavily on the designer in the IDE, but many developers rarely use the designer at all because they find it faster to type the XAML. The IDE's IntelliSense makes it especially easy to type XAML.

Q: Remind me again why I had to learn WinForms? Why couldn't I just jump straight to XAML and Windows Store apps?

A: Because there are a lot of concepts that make XAML much easier to understand. Take the Children collection, for example. If you didn't understand collections, would the answer to the third question on this page make sense? Maybe. But it's a lot more obvious once you do understand collections. On the other hand, it's really easy to drag controls out of the toolbox and onto the form. There's a lot less depth to WinForms than there is to page design with XAML (which makes sense, since XAML is a much newer and more flexible technology). Spending several chapters on WinForms made it easy for you to get the hang of designing visual applications and building interesting projects. That, in turn, helped you get many of these concepts into your brain. You'll absorb XAML much faster now that you have them there. There's also a lot of value in seeing the same project done two different ways. That's why we're revisiting some of the projects from previous chapters: you'll understand more about both WinForms and Windows Store apps by seeing the same app done in both. WinForms is a great tool for learning and exploring C#, but XAML is a much more capable tool for building flexible and effective apps.

</template>
<template #vi>

Hỏi: Tự gõ XAML hay kéo điều khiển bằng designer?

Đ: Thử cả hai, chọn cái thoải mái. Nhiều dev dùng designer nhiều, nhiều người gõ XAML vì nhanh hơn; IntelliSense làm gõ XAML rất dễ.

Hỏi: Nhắc lại sao phải học WinForms? Sao không nhảy thẳng XAML, Windows Store?

Đ: Nhiều khái niệm giúp XAML dễ hiểu hơn. Như Children: nếu chưa hiểu tập hợp, câu trả lời câu ba có rõ không? Có thể, nhưng rõ hơn nhiều khi hiểu tập hợp. Mặt khác kéo điều khiển vào form rất dễ. WinForms ít sâu hơn thiết kế trang XAML (XAML mới và linh hoạt hơn). Vài chương WinForms giúp bạn quen thiết kế ứng dụng trực quan, đưa khái niệm vào đầu để hấp thụ XAML nhanh hơn. Thấy cùng dự án làm hai cách cũng rất giá trị. WinForms là công cụ học C# tuyệt, XAML mạnh hơn xây ứng dụng linh hoạt.

</template>
</Parallel>

<h2><span class="hh-en">Use data binding to build Sloppy Joe a better menu</span> <span class="hh-vi">Dùng liên kết dữ liệu xây thực đơn tốt hơn cho Sloppy Joe</span></h2>

<Parallel>
<template #en>

Remember Sloppy Joe from Chapter 4? Well, he's using Windows 8 now, and he wants a Window Store app for his sandwich menu. Let's build him one.

</template>
<template #vi>

Nhớ Sloppy Joe Chương 4? Giờ anh dùng Windows 8, muốn một ứng dụng Windows Store cho thực đơn bánh mì. Xây cho anh!

</template>
</Parallel>

<h2><span class="hh-en">Here's the page we're going to build.</span> <span class="hh-vi">Đây là trang ta sẽ xây.</span></h2>

<Parallel>
<template #en>

It uses one-way data binding to populate a ListView and a Run inside a TextBlock, and it uses two-way data binding for a TextBox, using one of its &lt;Run&gt; tags to do the actual binding.

</template>
<template #vi>

Dùng liên kết một chiều điền ListView và Run trong TextBlock, liên kết hai chiều cho TextBox, dùng một thẻ &lt;Run&gt; để liên kết thật.

</template>
</Parallel>

<figure id="fig-10-053" data-figs="10.53">
  <img src="/figs-vi/ch10/fig-10-053.jpg" alt="Fig. 10.53" />
  <figcaption><strong>Fig. 10.53</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Here's the page we're going to build.<br><strong>Hình 10.53</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Đây là trang ta sẽ xây.</figcaption>
</figure>

<Parallel>
<template #en>

TextBlo TextBlo

Here's a coding challenge. Based on what you've read so far, how much of the new and improved Sloppy Joe app can you build before you flip the page and see the code for it?

</template>
<template #vi>

TextBlo TextBlo / Thử thách code: dựa trên những gì đọc, bạn xây được bao nhiêu phiên bản mới của Sloppy Joe trước khi lật trang xem code?

</template>
</Parallel>

<figure id="fig-10-054" data-figs="10.54">
  <img src="/figs-vi/ch10/fig-10-054.jpg" alt="Fig. 10.54" />
  <figcaption><strong>Fig. 10.54</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Here's the page we're going to build.<br><strong>Hình 10.54</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Đây là trang ta sẽ xây.</figcaption>
</figure>

<h2><span class="hh-en">Create the new project and replace MainPage.xaml with a Basic Page. 1</span> <span class="hh-vi">Tạo dự án mới thay MainPage.xaml bằng Basic Page. 1</span></h2>

<figure id="fig-10-055" data-figs="10.55">
  <img src="/figs-vi/ch10/fig-10-055.jpg" alt="Fig. 10.55" />
  <figcaption><strong>Fig. 10.55</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Create the new project and replace MainPage.xaml with a Basic Page. 1<br><strong>Hình 10.55</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Tạo dự án mới thay MainPage.xaml bằng Basic Page. 1</figcaption>
</figure>

<Parallel>
<template #en>

Create a new Windows Store app. Then delete MainPage.xaml, and add a new Basic Page called MainPage.xaml to replace it. You'll need to rebuild the project after you replace the page. This is exactly the same thing you did with Save the Humans (flip back to Chapter 1 if you need a refresher).

</template>
<template #vi>

Tạo ứng dụng Windows Store mới, xóa MainPage.xaml, thêm Basic Page tên MainPage.xaml thay thế. Rebuild sau khi thay. Y hệt Save the Humans (lật Chương 1 nếu cần).

</template>
</Parallel>

<h2><span class="hh-en">Add the new and improved MenuMaker class. 2</span> <span class="hh-vi">Thêm lớp MenuMaker mới cải tiến. 2</span></h2>

<Parallel>
<template #en>

Just right-click on the project

</template>
<template #vi>

Chỉ cần chuột phải vào dự án

</template>
</Parallel>

```
using System.Collections.ObjectModel; class MenuMaker { private Random random = new Random(); private List<String> meats = new List<String>() { "Roast beef", "Salami", "Turkey", "Ham", "Pastrami" }; private List<String> condiments = new List<String>() { "yellow mustard", "brown mustard", "honey mustard", "mayo", "relish", "french dressing" }; private List<String> breads = new List<String>() { "rye", "white", "wheat", "pumpernickel", "italian bread", "a roll" }; public ObservableCollection<MenuItem> Menu { get; private set; } public DateTime GeneratedDate { get; private set; } public int NumberOfItems { get; set; } public MenuMaker() { Menu = new ObservableCollection<MenuItem>(); NumberOfItems = 10; UpdateMenu(); } private MenuItem CreateMenuItem() { string randomMeat = meats[random.Next(meats.Count)]; string randomCondiment = condiments[random.Next(condiments.Count)]; string randomBread = breads[random.Next(breads.Count)]; return new MenuItem(randomMeat, randomCondiment, randomBread); } public void UpdateMenu() { Menu.Clear(); for (int i = 0; i < NumberOfItems; i++) { Menu.Add(CreateMenuItem()); } GeneratedDate = DateTime.Now; } } Use DateTime to work with dates Take a closer look at how this works. It never actually creates a new MenuItem collection. It updates the current one by clearing it and adding new items. What happens if the The new CreateMenuItem() method returns MenuItem objects, not just strings. That will make it easier to change the way items are displayed if we want. You'll need this using line because ObservableCollection<T> is in this namespace. You'll use data binding to display data from these properties on your page. You'll also use two-way binding to update NumberOfItems. name in the Solution Explorer and add a new class, just like you did with other projects.
```

<Parallel>
<template #en>

You've come a long way since Chapter 4. Let's build a well-encapsulated class that lets you set the number of items with a property. You'll create an ObservableCollection of MenuItem in its constructor, which is updated every time the UpdateMenu() is called. That method will also update a DateTime property called GeneratedDate with a timestamp for the current menu. Add this MenuMaker class to your project:

NumberOfItems is set to a negative number?

You've already seen the DateTime type that lets you store a date. You can also use it to create and modify dates and times. It has a static property called Now that returns the current time. It also has methods like AddSeconds() for adding and converting seconds, milliseconds, days, etc., and properties like Hour and DayOfWeek to break down the date. How timely!

</template>
<template #vi>

Bạn tiến xa từ Chương 4. Xây lớp đóng gói tốt cho phép đặt số mục bằng thuộc tính. Trong hàm khởi tạo tạo ObservableCollection&lt;MenuItem&gt;, cập nhật mỗi khi UpdateMenu() gọi. Phương thức này cũng cập nhật DateTime GeneratedDate với thời điểm thực đơn hiện tại. Thêm MenuMaker:

NumberOfItems nhận số âm?

Bạn đã thấy DateTime lưu ngày, cũng tạo/sửa ngày giờ: static Now trả giờ hiện tại, AddSeconds() cộng giây/phút/ngày, Hour, DayOfWeek... Đúng lúc!

</template>
</Parallel>

<h2><span class="hh-en">Add the MenuItem class. 3</span> <span class="hh-vi">Thêm lớp MenuItem. 3</span></h2>

<Parallel>
<template #en>

You've already seen how you can build more flexible programs if you use classes instead of strings to store data. Here's a simple class to hold a menu item-add it to your project, too:

</template>
<template #vi>

Bạn thấy dùng lớp thay chuỗi lưu dữ liệu làm chương trình linh hoạt hơn. Thêm lớp đơn giản chứa một món thực đơn:

</template>
</Parallel>

```
class MenuItem { public string Meat { get; private set; } public string Condiment { get; private set; } public string Bread { get; private set; } public MenuItem(string meat, string condiment, string bread) { Meat = meat; Condiment = condiment; Bread = bread; } public override string ToString() { return Meat + " with " + Condiment + " on " + Bread; } } The three strings that make up the item are passed into the constructor and held in read-only automatic properties. Override the ToString() method so the MenuItem knows how to display itself.
```

<h2><span class="hh-en">Build the XAML page. 4</span> <span class="hh-vi">Xây trang XAML. 4</span></h2>

<Parallel>
<template #en>

Here's the screenshot. Can you build it using StackPanels? The TextBox has a width of 100. The bottom TextBlock has the style BodyTextStyle, and it has two &lt;Run&gt; tags (the second one just holds the date).

Don't add dummy data this time. We'll let data binding do that for us.

Can you build this page on your own just from the screenshot before you see the XAML?

</template>
<template #vi>

Đây là ảnh chụp. Xây được bằng StackPanel không? TextBox rộng 100. TextBlock dưới style BodyTextStyle, có hai thẻ &lt;Run&gt; (thứ hai chứa ngày).

Lần này đừng thêm dữ liệu giả. Để liên kết dữ liệu lo.

Xây được trang chỉ từ ảnh trước khi xem XAML không?

</template>
</Parallel>

<figure id="fig-10-056" data-figs="10.56">
  <img src="/figs-vi/ch10/fig-10-056.jpg" alt="Fig. 10.56" />
  <figcaption><strong>Fig. 10.56</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Build the XAML page. 4<br><strong>Hình 10.56</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Xây trang XAML. 4</figcaption>
</figure>

<h2><span class="hh-en">Add object names and data binding to the XAML. 5</span> <span class="hh-vi">Thêm tên đối tượng và liên kết dữ liệu vào XAML. 5</span></h2>

<Parallel>
<template #en>

Here's the XAML that gets added to MainPage.xaml. Make sure you add it to the outermost grid just above the XAML comment, just like you did in the Save the Humans main page. We named the button newMenu. Since we used data binding of the ListView, TextBlock, and TextBox, we didn't need to give them names. (Here's a shortcut. We didn't even really need to name the button, we did it just to get the IDE to automatically add an event handler named newMenu\_Click when we double-clicked it in the IDE. Try it out!)

</template>
<template #vi>

Đây là XAML thêm vào MainPage.xaml. Nhớ thêm vào lưới ngoài cùng ngay trên chú thích XAML, như trang chính Save the Humans. Đặt nút tên newMenu. Vì liên kết ListView, TextBlock, TextBox nên không cần đặt tên chúng. (Mẹo: thật ra chẳng cần tên nút, đặt chỉ để IDE tự thêm handler newMenu_Click khi nhấp đúp. Thử đi!)

</template>
</Parallel>

```
We need twoway data binding to both get and set the number of items with the TextBox. This is where <Run> tags come in handy. You can have a single TextBlock but only Here's that ListView control. Try swapping it out for ListBox to see how it changes your page. <StackPanel Grid.Row="1" Margin="120,0" x:Name="pageLayoutStackPanel"> <StackPanel Orientation="Horizontal" Margin="0,0,0,20"> <StackPanel Margin="0,0,20,0"> <TextBlock Style="{StaticResource BodyTextStyle}" Text="Number of items" Margin="0,0,0,10" /> <TextBox Width="100" HorizontalAlignment="Left" Text="{Binding NumberOfItems, Mode=TwoWay}" /> </StackPanel> <Button x:Name="newMenu" VerticalAlignment="Bottom" Click="newMenu_Click" Content="Make a new menu" Margin="0,0,20,0"/> </StackPanel> <ListView ItemsSource="{Binding Menu}" Margin="0,0,20,0" /> <TextBlock Style="{StaticResource CaptionTextStyle}"> <Run Text="This menu was generated on " /> <Run Text="{Binding GeneratedDate}"/> </TextBlock> </StackPanel>
```

<h2><span class="hh-en">Add the code-behind for the page to MainPage.xaml.cs. 6</span> <span class="hh-vi">Thêm code-behind vào MainPage.xaml.cs. 6</span></h2>

<Parallel>
<template #en>

The page constructor creates the menu collection and the MenuMaker instance, and sets the data contexts for the controls that use data binding. It also needs a MenuMaker field called menuMaker.

</template>
<template #vi>

Hàm khởi tạo trang tạo tập hợp menu, instance MenuMaker, đặt data context cho điều khiển dùng liên kết. Cần trường MenuMaker tên menuMaker.

</template>
</Parallel>

```
MenuMaker menuMaker = new MenuMaker(); public MainPage() { this.InitializeComponent(); pageLayoutStackPanel.DataContext = menuMaker; } Your main page's class in MainPage. xaml.cs gets a MenuMaker field, which is used as the data context for the StackPanel that contains all of the bound controls.
```

<Parallel>
<template #en>

You just need to set the data context for the outer StackPanel. It will pass that data context on to all of the controls contained inside it.

</template>
<template #vi>

Chỉ cần đặt data context cho StackPanel ngoài; nó truyền xuống mọi điều khiển bên trong.

</template>
</Parallel>

```
Finally, double-click on the button to generate a method stub for its Click event handler. Here's the code for it-it just updates the menu: private void newMenu_Click(object sender, RoutedEventArgs e) { menuMaker.UpdateMenu(); }
```

<Parallel>
<template #en>

There's an easy way to rename an event handler so that it updates XAML and C# code at the same time. Flip to leftover #8 in the appendix to learn more about the refactoring tools in the IDE. bind part of its text.

Now run your program! Try changing the TextBox to different values. Set it to 3, and it generates a menu with three items:

</template>
<template #vi>

Có cách đổi tên handler cập nhật cả XAML lẫn C#: lật leftover #8 phụ lục xem công cụ refactoring. / Giờ chạy! Thử đổi TextBox sang số khác. Đặt 3, sinh thực đơn ba món:

</template>
</Parallel>

<figure id="fig-10-057" data-figs="10.57">
  <img src="/figs-vi/ch10/fig-10-057.jpg" alt="Fig. 10.57" />
  <figcaption><strong>Fig. 10.57</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Add the code-behind for the page to MainPage.xaml.cs. 6<br><strong>Hình 10.57</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Thêm code-behind vào MainPage.xaml.cs. 6</figcaption>
</figure>

<Parallel>
<template #en>

Now you can play with binding to see just how flexible it is. Try entering "xyz" or no data at all into the TextBox. Nothing happens! When you enter data into the TextBox, you're giving it a string. The TextBox is pretty smart about what it does with that string. It knows that its binding path is NumberOfItems, so it looks in its data context to see if there are any properties with that name, and then does its best to convert the string to whatever that property's type is.

Keep your eye on the generated date. It's not updating, even though the menu updates. Hmm, maybe there's still something we need to do.

</template>
<template #vi>

Giờ chơi với binding xem linh hoạt thế nào. Nhập "xyz" hay để trống: chẳng gì xảy ra! Gõ vào TextBox là chuỗi. TextBox khá thông minh: biết đường dẫn NumberOfItems, tìm thuộc tính đó trong data context, cố chuyển chuỗi sang kiểu thuộc tính.

Để mắt ngày sinh: không cập nhật dù menu đổi. Hmm, có lẽ còn việc cần làm.

</template>
</Parallel>

<figure id="fig-10-058" data-figs="10.58">
  <img src="/figs-vi/ch10/fig-10-058.jpg" alt="Fig. 10.58" />
  <figcaption><strong>Fig. 10.58</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Add the code-behind for the page to MainPage.xaml.cs. 6<br><strong>Hình 10.58</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Thêm code-behind vào MainPage.xaml.cs. 6</figcaption>
</figure>

<h2><span class="hh-en">Use static resources to declare your objects in XAML</span> <span class="hh-vi">Dùng tài nguyên tĩnh khai báo đối tượng trong XAML</span></h2>

<Parallel>
<template #en>

When you build a page with XAML, you're creating an object graph with objects like StackPanel, Grid, TextBlock, and Button. And you've seen that there's no magic or mystery to any of that-when you add a &lt;TextBox&gt; tag to your XAML, then your page object will have a TextBox field with a reference to an instance of TextBox. And if you give it a name using the x:Name property, your code-behind C# code can use that name to access the TextBox.

You can do exactly the same thing to create instances of almost any class and store them as fields in your page by adding a static resource to your XAML. And data binding works particularly well with static resources, especially when you combine it with the visual designer in the IDE. Let's go back to your program for Sloppy Joe and move the MenuMaker to a static resource.

</template>
<template #vi>

Khi xây trang bằng XAML, bạn tạo đồ thị đối tượng StackPanel, Grid, TextBlock, Button. Chẳng có ma thuật: thêm &lt;TextBox&gt; thì đối tượng Page có trường TextBox trỏ tới instance. Đặt tên bằng x:Name thì code-behind dùng tên đó.

Cũng làm được với hầu hết lớp bằng thêm static resource vào XAML, lưu làm trường. Liên kết dữ liệu làm việc rất tốt với static resource, nhất là kết hợp designer. Về Sloppy Joe chuyển MenuMaker sang static resource.

</template>
</Parallel>

<Parallel>
<template #en>

Q:Hey, there's no Close button! How do I quit my app?

A: Windows Store apps don't have Close buttons by default, because you typically never quit most apps. Windows Store apps follow an application lifecycle with three states: not running, running, and suspended. Apps can be suspended if the user switches away or Windows enters a low power state. And if it needs to reclaim the memory, Windows can terminate it. Later in the book you'll learn how to make your app work with this lifecycle.

- Take a close look at the namespaces for your page. 2

</template>
<template #vi>

Hỏi: Này, không có nút Close! Thoát app sao?

Đ: Ứng dụng Windows Store mặc định không có nút Close vì thường không thoát. Chúng theo vòng đời ba trạng thái: không chạy, đang chạy, tạm ngưng (suspended). Bị tạm ngưng khi chuyển đi hoặc Windows tiết kiệm điện; cần nhớ có thể bị kết thúc. Sau sách học cách làm việc với vòng đời này.

- Nhìn kỹ namespace của trang. 2

</template>
</Parallel>

<Parallel>
<template #en>

Look at the top of the XAML code for your page, and you'll see that the page's opening tag has a set of xmlns properties. Each of these properties defines a namespace. Look for the one that starts with xmlns:local and has your project's namespace. It should look like this:

</template>
<template #vi>

Nhìn đầu XAML trang thấy thẻ mở có loạt xmlns, mỗi cái định nghĩa namespace. Tìm cái bắt đầu xmlns:local mang namespace dự án:

</template>
</Parallel>

<figure id="fig-10-059" data-figs="10.59">
  <img src="/figs-vi/ch10/fig-10-059.jpg" alt="Fig. 10.59" />
  <figcaption><strong>Fig. 10.59</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Use static resources to declare your objects in XAML<br><strong>Hình 10.59</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Dùng tài nguyên tĩnh khai báo đối tượng trong XAML</figcaption>
</figure>

<h2><span class="hh-en">Delete the MenuMaker field from the code-behind. 1</span> <span class="hh-vi">Xóa trường MenuMaker khỏi code-behind. 1</span></h2>

<Parallel>
<template #en>

You're going to be setting up the MenuMaker class and the data context in the XAML, so delete these lines from your C# code:

</template>
<template #vi>

Sắp thiết lập MenuMaker và data context trong XAML, nên xóa mấy dòng này khỏi C#:

</template>
</Parallel>

```
MenuMaker menuMaker = new MenuMaker(); public MainPage() { this.InitializeComponent(); pageLayoutStackPanel.DataContext = menuMaker; }
```

<h2><span class="hh-en">Add the static resource to your XAML and set the data context.</span> <span class="hh-vi">Thêm tài nguyên tĩnh vào XAML và đặt data context.</span></h2>

<Parallel>
<template #en>

Find the &lt;Page.Resources&gt; section of your page and type &lt;local: to pop up an IntelliSense window:

You can only add static resources if their classes have parameterless consructors. This makes sense! If the constructor has a parameter, how would the XAML page know what arguments to pass to it?

The window shows all of the classes in the namespace that you can use. Choose MenuMaker, and give it the name menuMaker:

</template>
<template #vi>

Tìm phần &lt;Page.Resources&gt; gõ &lt;local: hiện IntelliSense: / Chỉ thêm static resource được nếu lớp có hàm khởi tạo không tham số. Hợp lý! Có tham số thì XAML biết truyền gì?

Cửa sổ hiện lớp trong namespace. Chọn MenuMaker đặt tên menuMaker:

</template>
</Parallel>

```
<local:MenuMaker x:Name="menuMaker"/>
```

<Parallel>
<template #en>

Now your page has a static MenuMaker resource called menuMaker.

</template>
<template #vi>

Giờ trang có tài nguyên tĩnh MenuMaker tên menuMaker.

</template>
</Parallel>

<h2><span class="hh-en">Set the data context for your StackPanel and all of its children. 4</span> <span class="hh-vi">Đặt data context cho StackPanel và mọi con của nó. 4</span></h2>

<Parallel>
<template #en>

Then go to the outermost StackPanel and set its DataContext property:

</template>
<template #vi>

Rồi tới StackPanel ngoài cùng đặt DataContext:

</template>
</Parallel>

```
<StackPanel Grid.Row="1" Margin="120,0" DataContext="{StaticResource ResourceKey=menuMaker}">
```

<Parallel>
<template #en>

Your program will still work, just like before. But did you notice what happened in the IDE when you added the data context to the XAML? As soon as you added it, the IDE created an instance of MenuMaker and used its properties to populate all of the controls that were bound to it. You got a menu generated immediately, right there in the designer-before you even ran your program. Neat!

</template>
<template #vi>

Chương trình vẫn chạy như trước. Nhưng để ý IDE khi thêm data context vào XAML: vừa thêm, IDE tạo instance MenuMaker dùng thuộc tính điền điều khiển liên kết. Thực đơn hiện ngay trong designer trước cả khi chạy. Tuyệt!

</template>
</Parallel>

<figure id="fig-10-060" data-figs="10.60">
  <img src="/figs-vi/ch10/fig-10-060.jpg" alt="Fig. 10.60" />
  <figcaption><strong>Fig. 10.60</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Set the data context for your StackPanel and all of its children. 4<br><strong>Hình 10.60</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Đặt data context cho StackPanel và mọi con của nó. 4</figcaption>
</figure>

<h2><span class="hh-en">Use a data template to display objects</span> <span class="hh-vi">Dùng data template hiển thị đối tượng</span></h2>

<Parallel>
<template #en>

When you show items in a list, you're showing contents of ListViewItem (which you use for ListViews), ListBoxItem, or ComboBoxItem controls, which get bound to objects in an ObservableCollection. Each ListViewItem in the Sloppy Joe menu generator is bound to a MenuItem object in its Menu collection. The ListViewItem objects call the MenuMaker objects' ToString() methods by default, but you can use a data template that uses data binding to display data from the bound object's properties.

</template>
<template #vi>

Khi hiện mục danh sách, bạn hiện nội dung ListViewItem (cho ListView), ListBoxItem hay ComboBoxItem liên kết tới đối tượng trong ObservableCollection. Mỗi ListViewItem trong Sloppy Joe liên kết tới MenuItem. Mặc định gọi ToString(), nhưng dùng data template với liên kết để hiện thuộc tính của đối tượng.

</template>
</Parallel>

<h2><span class="hh-en">Modify the &lt;ListView&gt; tag to add a basic data template. It uses the basic {Binding} to call the item's ToString().</span> <span class="hh-vi">Sửa thẻ &lt;ListView&gt; thêm data template cơ bản dùng {Binding} gọi ToString().</span></h2>

```
<ListView ItemsSource="{Binding Menu}" Margin="0,0,20,0"> <ListView.ItemTemplate> <DataTemplate> <TextBlock Text="{Binding}"/> </DataTemplate> </ListView.ItemTemplate> </ListView> the ListView.ItemTemplate tag to contain the data template. Adding a {Binding} without a path just calls the ToString() method of the bound object. This is a really basic data template, and it looks just like the default one used to display the ListViewItems.
```

<Parallel>
<template #en>

Leave the ListView tag intact, but replace /&gt; with &gt; and add a closing &lt;/ListView&gt; tag at the bottom. Then add

</template>
<template #vi>

Giữ nguyên thẻ ListView, đổi /&gt; thành &gt; thêm thẻ đóng &lt;/ListView&gt; cuối. Rồi thêm

</template>
</Parallel>

<h2><span class="hh-en">Change your data template to add some color to your menu.</span> <span class="hh-vi">Đổi data template thêm màu sắc cho thực đơn.</span></h2>

```
<DataTemplate> <TextBlock> <Run Text="{Binding Meat}" Foreground="Blue"/><Run Text=" on "/> <Run Text="{Binding Bread}" FontWeight="Light"/><Run Text=" with "/> <Run Text="{Binding Condiment}" Foreground="Red" FontWeight="ExtraBold"/> </TextBlock> </DataTemplate> You can bind individual Run tags. You can change each tag's color, font, and other properties too. Replace the <DataTemplate>, but leave the rest of the ListView intact.
```

<h2><span class="hh-en">Go crazy! The data template can contain any controls you want.</span> <span class="hh-vi">Thả sức! Data template chứa điều khiển bất kỳ.</span></h2>

<figure id="fig-10-061" data-figs="10.61">
  <img src="/figs-vi/ch10/fig-10-061.jpg" alt="Fig. 10.61" />
  <figcaption><strong>Fig. 10.61</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Go crazy! The data template can contain any controls you want.<br><strong>Hình 10.61</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Thả sức! Data template chứa điều khiển bất kỳ.</figcaption>
</figure>

```
<DataTemplate> <StackPanel Orientation="Horizontal"> <StackPanel> <TextBlock Text="{Binding Bread}"/> <TextBlock Text="{Binding Bread}"/> <TextBlock Text="{Binding Bread}"/> </StackPanel> <Ellipse Fill="DarkSlateBlue" Height="Auto" Width="10" Margin="10,0"/> <Button Content="{Binding Condiment}" FontFamily="Segoe Script"/> </StackPanel> </DataTemplate> The DataTemplate object's Content property can only hold one object, so if you want multiple controls in your data template, you'll need a container like StackPanel.
```

<figure id="fig-10-062" data-figs="10.62">
  <img src="/figs-vi/ch10/fig-10-062.jpg" alt="Fig. 10.62" />
  <figcaption><strong>Fig. 10.62</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Go crazy! The data template can contain any controls you want.<br><strong>Hình 10.62</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Thả sức! Data template chứa điều khiển bất kỳ.</figcaption>
</figure>

<Parallel>
<template #en>

Q:So I can use a StackPanel or a Grid to lay out my page. I can use XAML static resources, or I can use fields in codebehind. I can set properties on controls, or I can use data binding. Why are there so many ways to do the same things?

A: Because C# and XAML are extremely flexible tools for building apps. That flexibility makes it possible to design very detailed pages that work on many different devices and displays. This gives you a very large toolbox that you can use to get your pages just right. So don't look at it as a confusing set of choices; look at it as many different options that you can choose from.

Q:I'm still not clear on how static resources work. What happens when I add a tag inside &lt;Page.Resources&gt;?

</template>
<template #vi>

Hỏi: Dùng StackPanel hay Grid bố cục, static resource hay trường code-behind, đặt thuộc tính hay liên kết dữ liệu — sao nhiều cách làm cùng việc?

Đ: Vì C# và XAML rất linh hoạt, cho thiết kế trang chi tiết chạy nhiều thiết bị. Nhiều công cụ để chỉnh trang cho chuẩn. Đừng coi là rối, hãy coi là nhiều lựa chọn.

Hỏi: Vẫn chưa rõ static resource hoạt động ra sao. Chuyện gì khi thêm thẻ trong &lt;Page.Resources&gt;?

</template>
</Parallel>

<Parallel>
<template #en>

A:When you add that tag, it udpates the Page object. Find the AppName resource that you changed to set the page header:

&lt;x:String x:Key="AppName"&gt;Welcome to Sloppy Joe's&lt;/x:String&gt;

Now go through the code that the IDE added as part of the Basic Page template to find where it uses the resource:

</template>
<template #vi>

Đ: Khi thêm thẻ đó, nó cập nhật đối tượng Page. Tìm tài nguyên AppName bạn đổi đặt tiêu đề:

&lt;x:String x:Key="AppName"&gt;Welcome to Sloppy Joe's&lt;/x:String&gt;

Rồi xem code IDE thêm trong Basic Page dùng tài nguyên ấy ở đâu:

</template>
</Parallel>

```
<TextBlock x:Name="pageTitle" Grid. Column="1" Text="{StaticResource AppName}" Style="{StaticResource PageHeaderTextStyle}"/>
```

<Parallel>
<template #en>

The page uses this static resource to set the text. So what's going on behind the scenes? You can use the IDE to see what's going on. Put a breakpoint in your button event handler, then run the code and press the button. Add this.Resources["AppName"] to the Watch window, and you'll see that it contains a reference to a string. And every static resource works the same way-when you add a static resource to the code, it creates an object and adds it to a collection called Resources.

Q: Can I use that {StaticResource} syntax in my own code, or is it just for templates like Blank Page?

A: Absolutely, you can set up resources and use them just like that. There's nothing special about the Blank Page template, or any other templates you'll use in this book. They just use regular XAML and C#, and they don't do anything that you can't do yourself.

</template>
<template #vi>

Trang dùng static resource đặt chữ. Phía sau thế nào? Đặt breakpoint trong handler nút, chạy nhấn nút. Thêm this.Resources["AppName"] vào Watch thấy tham chiếu chuỗi. Mọi static resource vậy cả: thêm vào code tạo đối tượng đưa vào tập hợp Resources.

Hỏi: Dùng cú pháp {StaticResource} trong code mình được không, hay chỉ cho mẫu Blank Page?

Đ: Hoàn toàn được. Blank Page và mẫu khác chẳng đặc biệt, chỉ dùng XAML, C# thường, không làm gì bạn không làm được.

</template>
</Parallel>

<Parallel>
<template #en>

- Q: I used x:Name to set my MenuMaker resource's name, but the AppName resource uses x:Key. What's the difference?

A: When you use the x:Key property in a static resource, it adds the resource to the Resources collection using that key, but it doesn't create a field (so you can't enter AppName into your C# code, you can only access it using the Resources collection). When you use the x:Name property, it adds it to the Resources collection, but it also adds a field to the Page object. That's how you were able to call the UpdateMenu() method on the MenuMaker static resource.

- Q: Does my binding path have to be a string property?

A: No, you can bind a property of any type. If it can be converted between the source and property types, then the binding will work. If not, the data will be ignored. And remember, not all properties on your controls are text, either. Let's say you've got a bool in your data context called EnableMyObject. You can bind it to any Boolean property, like IsEnabled. This will enable or disable the control based on the value of the EnableMyObject property:

</template>
<template #vi>

- Hỏi: Dùng x:Name đặt tên MenuMaker, còn AppName dùng x:Key. Khác nhau?

Đ: x:Key thêm tài nguyên vào Resources với khóa đó, không tạo trường (không gõ AppName trong C#, chỉ truy qua Resources). x:Name cũng thêm vào Resources, đồng thời thêm trường vào Page. Nhờ thế gọi được UpdateMenu() trên MenuMaker.

- Hỏi: Đường dẫn binding phải là thuộc tính string?

Đ: Không, liên kết được thuộc tính mọi kiểu, miễn chuyển đổi giữa kiểu nguồn và đích. Không thì dữ liệu bị bỏ qua. Nhớ không phải thuộc tính nào cũng là chữ: có bool EnableMyObject trong data context, liên kết tới IsEnabled bật/tắt điều khiển:

</template>
</Parallel>

<Parallel>
<template #en>

IsEnabled="{Binding EnableMyObject}"

Of course, if you bind it to a text property it'll just print True or False (which, if you think about it, makes perfect sense).

Q: Why did the IDE display the data in my form when I added the static resource and set the data context in XAML, but not when I did it in C#?

A: Because the IDE understands your XAML, which has all of the information that it needs to create the objects to render your page. As soon as you added the MenuMaker resource to your XAML code, the IDE created an instance of MenuMaker. But it couldn't do that from the new statement in its constructor, because there could be many other statements in the constructor, and they would need to be run. The IDE only runs the code-behind C# code when the program is executed. But if you add a static resource to the page the IDE will create it, just like it creates instances of TextBlock, StackPanel, and the other controls on your page. It sets the controls' properties to show them in the designer, so when you set up the data context and binding paths, those got set as well, and your menu items showed up in the IDE's designer.

</template>
<template #vi>

IsEnabled="{Binding EnableMyObject}" / Tất nhiên nếu liên kết vào thuộc tính chữ thì in True/False (cũng hợp lý).

Hỏi: Sao IDE hiện dữ liệu khi thêm static resource và data context trong XAML, mà không khi làm trong C#?

Đ: Vì IDE hiểu XAML, có đủ thông tin tạo đối tượng vẽ trang. Vừa thêm MenuMaker vào XAML, IDE tạo instance. Không làm được với lệnh new trong hàm khởi tạo vì hàm khởi tạo có thể có nhiều lệnh khác cần chạy; IDE chỉ chạy code-behind khi chương trình thực thi. Nhưng static resource thì IDE tạo như TextBlock, StackPanel, đặt thuộc tính để hiển thị trong designer, nên khi đặt data context và đường dẫn, mục menu hiện luôn.

</template>
</Parallel>

<Parallel>
<template #en>

The static resources in your page are instantiated when the page is first loaded and can be used at any time by the objects in the app.

The name "static resource" is a little misleading. Static resources are definitely created for each instance; they're not static fields!

</template>
<template #vi>

Static resource trong trang được khởi tạo lần đầu tải, dùng được mọi lúc. / Tên "static resource" hơi lừa: static resource được tạo cho từng instance, không phải trường static!

</template>
</Parallel>

<h2><span class="hh-en">INotifyPropertyChanged lets bound objects send updates</span> <span class="hh-vi">INotifyPropertyChanged cho đối tượng gửi cập nhật</span></h2>

<Parallel>
<template #en>

When the MenuMaker class updates its menu, the ListView that's bound to it gets updated. But the MenuMaker updates the GeneratedDate property at the same time. Why doesn't the TextBlock that's bound to it get updated too? The reason is that every time an ObservableCollection changes, it fires off an event to tell any bound control that its data has changed. This is just like how a Button control raises a Click event when it's clicked, or a Timer raises a Tick event when its interval elapses. Whenever you add, remove, or delete items from an ObservableCollection, it raises an event.

You can make your data objects notify their target properties and bound controls that data has changed, too. All you need to do is implement the INotifyPropertyChanged interface, which contains a single event called PropertyChanged. Just fire off that event whenever a property changes, and watch your bound controls update themselves automatically.

</template>
<template #vi>

Khi MenuMaker cập nhật menu, ListView liên kết được cập nhật. Đồng thời cập nhật GeneratedDate, sao TextBlock liên kết không đổi? Vì mỗi khi ObservableCollection đổi, nó bắn sự kiện báo điều khiển liên kết. Như Button bắn Click, Timer bắn Tick. Thêm/xóa/sửa mục là bắn sự kiện.

Bạn cũng cho đối tượng dữ liệu báo thay đổi cho điều khiển: triển khai INotifyPropertyChanged với một sự kiện PropertyChanged. Bắn sự kiện khi thuộc tính đổi, điều khiển tự cập nhật.

</template>
</Parallel>

<figure id="fig-10-063" data-figs="10.63">
  <img src="/figs-vi/ch10/fig-10-063.jpg" alt="Fig. 10.63" />
  <figcaption><strong>Fig. 10.63</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — INotifyPropertyChanged lets bound objects send updates<br><strong>Hình 10.63</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — INotifyPropertyChanged cho đối tượng gửi cập nhật</figcaption>
</figure>

<h2><span class="hh-en">Modify MenuMaker to notify you when the GeneratedDate property changes</span> <span class="hh-vi">Sửa MenuMaker thông báo khi GeneratedDate đổi</span></h2>

<Parallel>
<template #en>

INotifyPropertyChanged is in the System.ComponentModel namespace, so start by adding this using statement to the top of the MenuMaker class file:

</template>
<template #vi>

INotifyPropertyChanged nằm trong System.ComponentModel, thêm using đầu tệp MenuMaker:

</template>
</Parallel>

```
using System.ComponentModel;
```

<Parallel>
<template #en>

Update the MenuMaker class to implement INotifyPropertyChanged, and then use the IDE to automatically implement the interface:

This will be a little different than what you saw in Chapters 7 and 8. It won't add any methods or properties. Instead, it will add an event:

</template>
<template #vi>

Cập nhật MenuMaker triển khai INotifyPropertyChanged, dùng IDE tự triển khai giao diện: / Khác Chương 7, 8 một chút: không thêm phương thức hay thuộc tính, mà thêm một sự kiện:

</template>
</Parallel>

<figure id="fig-10-064" data-figs="10.64">
  <img src="/figs-vi/ch10/fig-10-064.jpg" alt="Fig. 10.64" />
  <figcaption><strong>Fig. 10.64</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Modify MenuMaker to notify you when the GeneratedDate property changes<br><strong>Hình 10.64</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Sửa MenuMaker thông báo khi GeneratedDate đổi</figcaption>
</figure>

```
public event PropertyChangedEventHandler PropertyChanged;
```

<Parallel>
<template #en>

Next, add this OnPropertyChanged() method, which you'll use to raise the PropertyChanged event.

</template>
<template #vi>

Thêm OnPropertyChanged() để bắn PropertyChanged:

</template>
</Parallel>

```
private void OnPropertyChanged(string propertyName) { PropertyChangedEventHandler propertyChangedEvent = PropertyChanged; if (propertyChangedEvent != null) { propertyChangedEvent(this, new PropertyChangedEventArgs(propertyName)); } This is a standard .NET pattern for raising events.
```

```
}
```

<Parallel>
<template #en>

Now all you need to do to notify a bound control that a property is changed is to call OnPropertyChanged() with the name of the property that's changing. We want the TextBlock that's bound to GeneratedDate to refresh its data every time the menu is updated, so all we need to do is add one line to the end of UpdateMenu():

</template>
<template #vi>

Giờ chỉ cần gọi OnPropertyChanged() kèm tên thuộc tính đổi. Muốn TextBlock GeneratedDate làm mới mỗi cập nhật menu, thêm một dòng cuối UpdateMenu():

</template>
</Parallel>

```
public void UpdateMenu() { Menu.Clear(); for (int i = 0; i < NumberOfItems; i++) { Menu.Add(CreateMenuItem()); } GeneratedDate = DateTime.Now; OnPropertyChanged("GeneratedDate"); }
```

<Parallel>
<template #en>

Now the date should change when you generate a menu.

</template>
<template #vi>

Giờ ngày sẽ đổi khi sinh thực đơn.

</template>
</Parallel>

<figure id="fig-10-065" data-figs="10.65">
  <img src="/figs-vi/ch10/fig-10-065.jpg" alt="Fig. 10.65" />
  <figcaption><strong>Fig. 10.65</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Modify MenuMaker to notify you when the GeneratedDate property changes<br><strong>Hình 10.65</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Sửa MenuMaker thông báo khi GeneratedDate đổi</figcaption>
</figure>

<h2><span class="hh-en">Don't forget to implement</span> <span class="hh-vi">Đừng quên triển khai</span></h2>

<Parallel>
<template #en>

INotifyPropertyChanged.

Data binding only works when the controls implement that interface.

If you leave : INotifyPropertyChanged out of the class declaration, your bound controls won't get updated-even if the data object fires PropertyChanged events.

</template>
<template #vi>

INotifyPropertyChanged. / Liên kết dữ liệu chỉ hoạt động khi điều khiển triển khai giao diện này. / Bỏ : INotifyPropertyChanged khỏi khai báo thì điều khiển không cập nhật dù đối tượng bắn PropertyChanged.

</template>
</Parallel>

<figure id="fig-10-066" data-figs="10.66">
  <img src="/figs-vi/ch10/fig-10-066.jpg" alt="Fig. 10.66" />
  <figcaption><strong>Fig. 10.66</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Don't forget to implement<br><strong>Hình 10.66</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Đừng quên triển khai</figcaption>
</figure>

<Parallel>
<template #en>

This is the first time you're raising events.

You've been writing event handler methods since Chapter 1, but this is the first time you're firing an event. You'll learn all about how this works and what's going on in Chapter 15. For now, all you need to know is that an interface can include an event, and that your OnPropertyChanged() method is following a standard C# pattern for raising events to other objects.

</template>
<template #vi>

Lần đầu bạn bắn sự kiện. / Từ Chương 1 bạn viết handler, nay mới tự bắn. Chương 15 nói kỹ. Hiện chỉ cần biết giao diện chứa được sự kiện, và OnPropertyChanged() theo mẫu C# chuẩn bắn sự kiện tới đối tượng khác.

</template>
</Parallel>

<figure id="fig-10-067" data-figs="10.67">
  <img src="/figs-vi/ch10/fig-10-067.jpg" alt="Fig. 10.67" />
  <figcaption><strong>Fig. 10.67</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Don't forget to implement<br><strong>Hình 10.67</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Đừng quên triển khai</figcaption>
</figure>

<Parallel>
<template #en>

Finish porting the Go Fish! game to a Windows Store app. You'll need to modify the XAML from earlier in this chapter to add data binding, copy all of the classes and enums from the Go Fish! game in Chapter 8 (or download them from our website), and update the Player and Game classes.

</template>
<template #vi>

Hoàn tất chuyển Go Fish! sang ứng dụng Windows Store. Sửa XAML thêm liên kết dữ liệu, chép lớp và enum từ Go Fish! Chương 8 (hoặc tải web), cập nhật Player và Game.

</template>
</Parallel>

<h2><span class="hh-en">Add the existing class files and change their namespace to match your app. 1</span> <span class="hh-vi">Thêm tệp lớp có sẵn đổi namespace khớp ứng dụng. 1</span></h2>

<Parallel>
<template #en>

Add these files to your project from the Chapter 8 Go Fish! code: Values.cs, Suits.cs, Card.cs, Deck.cs, CardComparer\_bySuit.cs, CardComparer\_byValue.cs, Game.cs, and Player.cs. You can use the Add Existing Item option in the Solution Explorer, but you'll need to change the namespace in each of them to match your new projects (just like you did with multipart projects earlier in the book).

Try building your project. You should get errors in Game.cs and Player.cs that look like this:

</template>
<template #vi>

Thêm tệp từ Go Fish! Chương 8: Values.cs, Suits.cs, Card.cs, Deck.cs, CardComparer_bySuit.cs, CardComparer_byValue.cs, Game.cs, Player.cs. Add Existing Item, đổi namespace từng tệp khớp dự án. / Thử build: Game.cs và Player.cs báo lỗi:

</template>
</Parallel>

<h2><span class="hh-en">Remove all references to WinForms classes and objects; add using lines to Game. 2</span> <span class="hh-vi">Xóa tham chiếu WinForms; thêm using vào Game. 2</span></h2>

<Parallel>
<template #en>

You're not in the WinForms world anymore, so delete using System.Windows.Forms; from the top of Game.cs and Player.cs. You'll also need to remove all mentions of TextBox. You'll need to modify the Game class to use INotifyPropertyChanged and ObservableCollection&lt;T&gt;, so add these using lines to the top of Game.cs:

</template>
<template #vi>

Không còn trong WinForms, xóa using System.Windows.Forms; đầu Game.cs, Player.cs, xóa mọi nhắc tới TextBox. Sửa Game dùng INotifyPropertyChanged và ObservableCollection&lt;T&gt;, thêm using đầu Game.cs:

</template>
</Parallel>

```
using System.ComponentModel; using System.Collections.ObjectModel;
```

<h2><span class="hh-en">Add an instance of Game as a static resource and set up the data context. 3</span> <span class="hh-vi">Thêm instance Game làm tài nguyên tĩnh và đặt data context. 3</span></h2>

<Parallel>
<template #en>

Modify your XAML to add an instance of Game as a static resource and use it as the data context for the grid that contains the Go Fish! page you built earlier in the chapter. Here's the XAML for the static resource: &lt;local:Game x:Name="game"/&gt; - and you're going to need a new constructor because you can only include resources that have parameterless constructors:

</template>
<template #vi>

Sửa XAML thêm instance Game làm static resource và data context cho lưới chứa trang Go Fish!: &lt;local:Game x:Name="game"/&gt; — cần hàm khởi tạo mới vì chỉ thêm resource có hàm khởi tạo không tham số:

</template>
</Parallel>

```
public Game() { PlayerName = "Ed"; Hand = new ObservableCollection<string>(); ResetGame(); }
```

<h2><span class="hh-en">Add public properties to the Game class for data binding. 4</span> <span class="hh-vi">Thêm thuộc tính public vào Game để liên kết dữ liệu. 4</span></h2>

<Parallel>
<template #en>

Here are the properties you'll be binding to properties of the controls in the page:

</template>
<template #vi>

Đây là các thuộc tính sẽ liên kết với thuộc tính điều khiển trên trang:

</template>
</Parallel>

```
public bool GameInProgress { get; private set; } public bool GameNotStarted { get { return !GameInProgress; } } public string PlayerName { get; set; } public ObservableCollection<string> Hand { get; private set; } public string Books { get { return DescribeBooks(); } } public string GameProgress { get; private set; }
```

<Parallel>
<template #en>

You'll need

</template>
<template #vi>

Bạn cần

</template>
</Parallel>

<h2><span class="hh-en">Use binding to enable or disable the TextBox, ListBox, and Buttons.</span> <span class="hh-vi">Dùng binding bật/tắt TextBox, ListBox, nút bấm.</span></h2>

<Parallel>
<template #en>

You want the "Your Name" TextBox and the "Start the game!" Button to be enabled only when the game is not started, and you want the "Your hand" ListBox and "Ask for a card" Button to be enabled only when the game is in progress. You'll add code to the Game class to set the GameInProgress property. Have a look at the GameNotStarted property. Figure out how it works, then add the following property bindings to the TextBox, ListBox, and two Buttons:

</template>
<template #vi>

Muốn TextBox "Your Name" và nút "Start the game!" chỉ bật khi chưa bắt đầu, ListBox "Your hand" và nút "Ask for a card" chỉ bật khi đang chơi. Thêm code vào Game đặt GameInProgress. Xem GameNotStarted, hiểu cách làm rồi thêm liên kết vào TextBox, ListBox, hai nút:

</template>
</Parallel>

```
IsEnabled="{Binding GameInProgress}" IsEnabled="{Binding GameNotStarted}" IsEnabled="{Binding GameNotStarted}" IsEnabled="{Binding GameInProgress}" two of each of these.
```

<h2><span class="hh-en">Modify the Player class so it tells the Game to display the game's progress. 6</span> <span class="hh-vi">Sửa Player để báo Game hiện tiến trình. 6</span></h2>

<Parallel>
<template #en>

The WinForms version of the Player class takes a TextBox as a parameter for its constructor. Change that to take a reference to the Game class and store it in a private field. (Look at the StartGame() method below to see how this new constructor is used when adding players.) Find the lines that use the TextBox reference and replace them with calls to the Game object's AddProgress() method.

</template>
<template #vi>

Player WinForms nhận TextBox trong hàm khởi tạo. Đổi thành tham chiếu Game lưu trong trường private. (Xem StartGame() cách dùng hàm khởi tạo khi thêm người chơi.) Thay dòng dùng TextBox bằng gọi AddProgress() của Game.

</template>
</Parallel>

<h2><span class="hh-en">Modify the Game class. 7</span> <span class="hh-vi">Sửa lớp Game. 7</span></h2>

<Parallel>
<template #en>

Change the PlayOneRound() method so that it's void instead of returning a Boolean, and have it use the AddProgress() method instead of the TextBox to display progress. If a player won, display that progress, reset the game, and return. Otherwise, refresh the Hand collection and describe the hands.

You'll also need to add/update these four methods, and figure out what they do and how they work.

</template>
<template #vi>

Đổi PlayOneRound() thành void thay vì trả bool, dùng AddProgress() thay TextBox hiện tiến trình. Có người thắng thì hiện, reset game, return; ngược lại làm mới Hand và mô tả bài. / Cũng thêm/cập nhật bốn phương thức này, tìm hiểu chúng làm gì.

</template>
</Parallel>

```
public void StartGame() { ClearProgress(); GameInProgress = true; OnPropertyChanged("GameInProgress"); OnPropertyChanged("GameNotStarted"); Random random = new Random(); players = new List<Player>(); players.Add(new Player(PlayerName, random, this)); players.Add(new Player("Bob", random, this)); players.Add(new Player("Joe", random, this)); Deal(); players[0].SortHand(); Hand.Clear(); foreach (String cardName in GetPlayerCardNames()) Hand.Add(cardName); if (!GameInProgress) AddProgress(DescribePlayerHands()); OnPropertyChanged("Books"); } public void ResetGame() { GameInProgress = false; OnPropertyChanged("GameInProgress"); OnPropertyChanged("GameNotStarted"); books = new Dictionary<Values, Player>(); stock = new Deck(); Hand.Clear(); } public void AddProgress(string progress) { GameProgress = progress + Environment.NewLine + GameProgress; OnPropertyChanged("GameProgress"); } public void ClearProgress() { GameProgress = String.Empty; OnPropertyChanged("GameProgress"); } You'll also need to implement the INotifyPropertyChanged interface and add the same OnPropertyChanged() method that you used in the MenuMaker class. The updated methods use it, and your modified PullOutBooks() method will also use it.
```

<figure id="fig-10-068" data-figs="10.68">
  <img src="/figs-vi/ch10/fig-10-068.jpg" alt="Fig. 10.68" />
  <figcaption><strong>Fig. 10.68</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Modify the Game class. 7<br><strong>Hình 10.68</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Sửa lớp Game. 7</figcaption>
</figure>

```
class Player { private string name; public string Name { get { return name; } } private Random random; private Deck cards; private Game game; public Player(String name, Random random, Game game) { this.name = name; this.random = random; this.game = game; this.cards = new Deck(new Card[] { }); game.AddProgress(name + " has just joined the game"); } public Deck DoYouHaveAny(Values value) { Deck cardsIHave = cards.PullOutValues(value); game.AddProgress(Name + " has " + cardsIHave.Count + " " + Card.Plural(value)); return cardsIHave; } public void AskForACard(List<Player> players, int myIndex, Deck stock, Values value) { game.AddProgress(Name + " asks if anyone has a " + value); int totalCardsGiven = 0; for (int i = 0; i < players.Count; i++) { if (i != myIndex) { Player player = players[i]; Deck CardsGiven = player.DoYouHaveAny(value); totalCardsGiven += CardsGiven.Count; while (CardsGiven.Count > 0) cards.Add(CardsGiven.Deal()); } } if (totalCardsGiven == 0) { game.AddProgress(Name + " must draw from the stock."); cards.Add(stock.Deal()); } } // ... the rest of the Player class is the same ... A Here's all of the code-behind that you had to write: private void startButton_Click(object sender, RoutedEventArgs e) { game.StartGame(); } private void askForACard_Click(object sender, RoutedEventArgs e) { if (cards.SelectedIndex >= 0) game.PlayOneRound(cards.SelectedIndex); } private void cards_DoubleTapped(object sender, DoubleTappedRoutedEventArgs e) { if (cards.SelectedIndex >= 0) game.PlayOneRound(cards.SelectedIndex); } These are the changes needed for the Player class:
```

<figure id="fig-10-069" data-figs="10.69">
  <img src="/figs-vi/ch10/fig-10-069.jpg" alt="Fig. 10.69" />
  <figcaption><strong>Fig. 10.69</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Modify the Game class. 7<br><strong>Hình 10.69</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Sửa lớp Game. 7</figcaption>
</figure>

<figure id="fig-10-070" data-figs="10.70">
  <img src="/figs-vi/ch10/fig-10-070.jpg" alt="Fig. 10.70" />
  <figcaption><strong>Fig. 10.70</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Modify the Game class. 7<br><strong>Hình 10.70</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Sửa lớp Game. 7</figcaption>
</figure>

```
A class Game : INotifyPropertyChanged { private List<Player> players; private Dictionary<Values, Player> books; private Deck stock; public bool GameInProgress { get; private set; } public bool GameNotStarted { get { return !GameInProgress; } } public string PlayerName { get; set; } public ObservableCollection<string> Hand { get; private set; } public string Books { get { return DescribeBooks(); } } public string GameProgress { get; private set; } public Game() { PlayerName = "Ed"; Hand = new ObservableCollection<string>(); ResetGame(); } public void AddProgress(string progress) { GameProgress = progress + Environment.NewLine + GameProgress; OnPropertyChanged("GameProgress"); } public void ClearProgress() { GameProgress = String.Empty; OnPropertyChanged("GameProgress"); } public void StartGame() { ClearProgress(); GameInProgress = true; OnPropertyChanged("GameInProgress"); OnPropertyChanged("GameNotStarted"); Random random = new Random(); players = new List<Player>(); players.Add(new Player(PlayerName, random, this)); players.Add(new Player("Bob", random, this)); players.Add(new Player("Joe", random, this)); Deal(); players[0].SortHand(); Hand.Clear(); foreach (String cardName in GetPlayerCardNames()) Hand.Add(cardName); if (!GameInProgress) AddProgress(DescribePlayerHands()); OnPropertyChanged("Books"); } using System.ComponentModel; using System.Collections.ObjectModel; Here's the StartGame() method that we gave you. It clears the progress, creates the players, deals the cards, and then updates the progress and books. You need these lines for INotifyPropertyChanged and ObservableCollection. These properties are used by the XAML data binding. Here's the new Game constructor. We only create one collection and just clear it when the game is reset. If we created a new object, the form would lose its reference to it, and the updates would stop. These methods make the game progress data binding work. New lines are added to the top so the old activity scrolls off the bottom of the ScrollViewer. Here's everything that changed in the Game class, including the code we gave you with the instructions. Every program you've written in the book so far can be adapted or rewritten as a Windows Store app using XAML. But there are so many ways to write them, and that's especially true when you're using XAML! That's why we gave you so much of the code for this exercise.
```

```
public void PlayOneRound(int selectedPlayerCard) { Values cardToAskFor = players[0].Peek(selectedPlayerCard).Value; for (int i = 0; i < players.Count; i++) { if (i == 0) players[0].AskForACard(players, 0, stock, cardToAskFor); else players[i].AskForACard(players, i, stock); if (PullOutBooks(players[i])) { AddProgress(players[i].Name + " drew a new hand"); int card = 1; while (card <= 5 && stock.Count > 0) { players[i].TakeCard(stock.Deal()); card++; } } OnPropertyChanged("Books"); players[0].SortHand(); if (stock.Count == 0) { AddProgress("The stock is out of cards. Game over!"); AddProgress("The winner is... " + GetWinnerName()); ResetGame(); return; } } Hand.Clear(); foreach (String cardName in GetPlayerCardNames()) Hand.Add(cardName); if (!GameInProgress) AddProgress(DescribePlayerHands()); } public void ResetGame() { GameInProgress = false; OnPropertyChanged("GameInProgress"); OnPropertyChanged("GameNotStarted"); books = new Dictionary<Values, Player>(); stock = new Deck(); Hand.Clear(); } public event PropertyChangedEventHandler PropertyChanged; private void OnPropertyChanged(string propertyName) { PropertyChangedEventHandler propertyChangedEvent = PropertyChanged; if (propertyChangedEvent != null) { propertyChangedEvent(this, new PropertyChangedEventArgs(propertyName)); } } // ... the rest of the Game class is the same ... This used to return a Boolean value so the form could update its progress. Now it just needs to call AddProgress, and data binding will take care of the updating for us. This is the standard PropertyChanged event pattern from earlier in the chapter. Here are the modifications to the PlayOneRound() method that update the progress when the game is over, or update the hand and the books if it's not. This is the ResetGame() method from the instructions. It clears the books, stock, and hand. The books changed, and the form needs to know about the change so it can refresh its ScrollViewer.
```

<figure id="fig-10-071" data-figs="10.71">
  <img src="/figs-vi/ch10/fig-10-071.jpg" alt="Fig. 10.71" />
  <figcaption><strong>Fig. 10.71</strong> Figure from Chapter 10: Designing Windows Store apps with XAML — Modify the Game class. 7<br><strong>Hình 10.71</strong> Hình từ Chương 10: Thiết kế ứng dụng Windows Store với XAML — Sửa lớp Game. 7</figcaption>
</figure>
