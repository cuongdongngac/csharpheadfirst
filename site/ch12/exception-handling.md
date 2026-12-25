---
title: "Chapter 12: Exception handling"
description: "Chương 12: Xử lý ngoại lệ"
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu</span><span class=\"nav-en\">Chapter 11: XAML, File I/O, and Data Contract Serialization</span></span>"
  link: "/ch11/xaml-file-io-and-serialization"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 13: Captain Amazing: Sự sụp đổ của đối tượng</span><span class=\"nav-en\">Chapter 13: Captain Amazing: The Death of the Object</span></span>"
  link: "/ch13/captain-amazing"
---

<h1><span class="hh-en">Chapter 12: Exception handling</span> <span class="hh-vi">Chương 12: Xử lý ngoại lệ</span></h1>

<h2><span class="hh-en">Putting out fires gets old</span> <span class="hh-vi">Dập lửa mãi cũng chán</span></h2>

<figure id="fig-12-001" data-figs="12.1">
  <img src="/figs-vi/ch12/fig-12-001.jpg" alt="Fig. 12.1" />
  <figcaption><strong>Fig. 12.1</strong> Figure from Chapter 12: Exception handling — Putting out fires gets old<br><strong>Hình 12.1</strong> Hình từ Chương 12: Xử lý ngoại lệ — Dập lửa mãi cũng chán</figcaption>
</figure>

<h2><span class="hh-en">Programmers aren't meant to be firefighters.</span> <span class="hh-vi">Lập trình viên không sinh ra để làm lính cứu hỏa.</span></h2>

<Parallel>
<template #en>

You've worked your tail off, waded through technical manuals and a few engaging Head First books, and you've reached the pinnacle of your profession. But you're still getting panicked phone calls in the middle of the night from work because your program crashes, or doesn't behave like it's supposed to. Nothing pulls you out of the programming groove like having to fix a strange bug...but with exception handling, you can write code to deal with problems that come up. Better yet, you can even react to those problems, and keep things running.

</template>
<template #vi>

Bạn cày ải, đọc tài liệu kỹ thuật và mấy cuốn Head First hấp dẫn, tới đỉnh cao sự nghiệp. Thế mà vẫn nhận điện thoại hoảng hốt giữa đêm vì chương trình sập hay hành xử sai. Chẳng gì kéo bạn ra khỏi nhịp lập trình bằng sửa một bug lạ... nhưng với xử lý ngoại lệ, bạn viết code đối phó với sự cố. Hay hơn, bạn còn phản ứng với sự cố và giữ mọi thứ chạy tiếp.

</template>
</Parallel>

<h2><span class="hh-en">Brian needs his excuses to be mobile</span> <span class="hh-vi">Brian cần lý do theo mình khắp nơi</span></h2>

<Parallel>
<template #en>

Brian recently got reassigned to the international division. Now he flies all over the world. But he still needs to keep track of his excuses, so he installed the Excuse Manager app on his laptop and takes it with him everywhere.

</template>
<template #vi>

Brian chuyển sang bộ phận quốc tế, giờ bay khắp nơi. Nhưng vẫn cần quản lý lý do, nên cài Excuse Manager lên laptop mang theo khắp nơi.

</template>
</Parallel>

<figure id="fig-12-002" data-figs="12.2">
  <img src="/figs-vi/ch12/fig-12-002.jpg" alt="Fig. 12.2" />
  <figcaption><strong>Fig. 12.2</strong> Figure from Chapter 12: Exception handling — Brian needs his excuses to be mobile<br><strong>Hình 12.2</strong> Hình từ Chương 12: Xử lý ngoại lệ — Brian cần lý do theo mình khắp nơi</figcaption>
</figure>

<h2><span class="hh-en">But the program isn't working!</span> <span class="hh-vi">Nhưng chương trình không chạy!</span></h2>

<Parallel>
<template #en>

Brian chose a brand new, empty folder and clicked the Random Excuse button, and got a pretty nasty-looking error. What gives?

An unhandled exception…must have been a problem we didn't account for.

</template>
<template #vi>

Brian chọn thư mục trống mới tinh nhấn Random Excuse, nhận lỗi khá kinh khủng. Chuyện gì vậy? / Một ngoại lệ chưa xử lý… hẳn là lỗi ta chưa lường tới.

</template>
</Parallel>

<figure id="fig-12-003" data-figs="12.3">
  <img src="/figs-vi/ch12/fig-12-003.jpg" alt="Fig. 12.3" />
  <figcaption><strong>Fig. 12.3</strong> Figure from Chapter 12: Exception handling — But the program isn't working!<br><strong>Hình 12.3</strong> Hình từ Chương 12: Xử lý ngoại lệ — Nhưng chương trình không chạy!</figcaption>
</figure>

<figure id="fig-12-004" data-figs="12.4">
  <img src="/figs-vi/ch12/fig-12-004.jpg" alt="Fig. 12.4" />
  <figcaption><strong>Fig. 12.4</strong> Figure from Chapter 12: Exception handling — But the program isn't working!<br><strong>Hình 12.4</strong> Hình từ Chương 12: Xử lý ngoại lệ — Nhưng chương trình không chạy!</figcaption>
</figure>

```
public static void BeeProcessor() { object myBee = new HoneyBee(36.5, "Zippo"); float howMuchHoney = (float)myBee; HoneyBee anotherBee = new HoneyBee(12.5, "Buzzy"); double beeName = double.Parse(anotherBee.MyName); double totalHoney = 36.5 + 12.5; string beesWeCanFeed = ""; for (int i = 1; i < (int) totalHoney; i++) { beesWeCanFeed += i.ToString(); } float f = float.Parse(beesWeCanFeed); int drones = 4; int queens = 0; int dronesPerQueen = drones / queens; anotherBee = null; if (dronesPerQueen < 10) { anotherBee.DoMyJob(); } } Here's another example of some broken code. There are five different exceptions that this code throws, and the error messages are shown on the right. It's your job to match the line of code that has a problem with the exception that line generates. Read the exception messages for a good hint. Calling double.Parse("32") will parse a string and return a double value, like 32. The HoneyBee constructor's second parameter sets the MyName property. 3 2 1 4 5
```

<figure id="fig-12-005" data-figs="12.5">
  <img src="/figs-vi/ch12/fig-12-005.jpg" alt="Fig. 12.5" />
  <figcaption><strong>Fig. 12.5</strong> Figure from Chapter 12: Exception handling — But the program isn't working!<br><strong>Hình 12.5</strong> Hình từ Chương 12: Xử lý ngoại lệ — Nhưng chương trình không chạy!</figcaption>
</figure>

<figure id="fig-12-006" data-figs="12.6">
  <img src="/figs-vi/ch12/fig-12-006.jpg" alt="Fig. 12.6" />
  <figcaption><strong>Fig. 12.6</strong> Figure from Chapter 12: Exception handling — But the program isn't working!<br><strong>Hình 12.6</strong> Hình từ Chương 12: Xử lý ngoại lệ — Nhưng chương trình không chạy!</figcaption>
</figure>

<Parallel>
<template #en>

That DivideByZero error didn't have to happen. You can see just by looking at the code that there's something wrong. The same goes for the other exceptions. These problems were preventable-and the more you know about exceptions, the better you'll be at keeping your code from crashing.

</template>
<template #vi>

Lỗi DivideByZero đó không nhất thiết phải xảy ra. Nhìn code là thấy sai. Các ngoại lệ khác cũng vậy. Những lỗi này phòng được — hiểu ngoại lệ càng rõ, giữ code không sập càng giỏi.

</template>
</Parallel>

<h2><span class="hh-en">When your program throws an exception, .NET generates an Exception object.</span> <span class="hh-vi">Khi chương trình ném ngoại lệ, .NET tạo đối tượng Exception.</span></h2>

<figure id="fig-12-007" data-figs="12.7">
  <img src="/figs-vi/ch12/fig-12-007.jpg" alt="Fig. 12.7" />
  <figcaption><strong>Fig. 12.7</strong> Figure from Chapter 12: Exception handling — When your program throws an exception, .NET generates an Exception object.<br><strong>Hình 12.7</strong> Hình từ Chương 12: Xử lý ngoại lệ — Khi chương trình ném ngoại lệ, .NET tạo đối tượng Exception.</figcaption>
</figure>

<Parallel>
<template #en>

.NET goes to the trouble of creating an object because it wants to give you all the information about what caused the exception. You may have code to fix, or you may just need to make some changes to how you handle a particular situation in your program.

In this case, an IndexOutOfRangeException indicates you have a bug: you're trying to access an index in the array that's out of range. You've also got information about exactly where in the code the problem occurred, making it easier to track down (even if you've got thousands of lines of code).

</template>
<template #vi>

.NET tốn công tạo đối tượng vì muốn đưa đủ thông tin về nguyên nhân. Bạn sửa code, hoặc chỉnh cách xử lý tình huống. / Ở đây IndexOutOfRangeException báo bạn có bug: truy cập chỉ số ngoài mảng. Có cả vị trí chính xác trong code, dễ lần dù hàng ngàn dòng.

</template>
</Parallel>

<h2><span class="hh-en">Q: Why are there so many kinds of exceptions?</span> <span class="hh-vi">Hỏi: Sao có nhiều loại ngoại lệ thế?</span></h2>

<Parallel>
<template #en>

A: There are all sorts of ways that you can write code that C# simply doesn't know how to deal with. It would be difficult to troubleshoot your problems if your program simply gave a generic error message ("A problem occurred at line 37"). It's a lot easier to track down and fix problems in your code when you know specifically what kind of error occurred.

</template>
<template #vi>

Đ: Có đủ kiểu code C# không xử lý được. Sẽ khó sửa nếu chương trình chỉ báo chung chung ("Lỗi ở dòng 37"). Biết cụ thể loại lỗi thì lần và sửa dễ hơn nhiều.

</template>
</Parallel>

<h2><span class="hh-en">Q: So what is an exception, really?</span> <span class="hh-vi">Hỏi: Thực ra ngoại lệ là gì?</span></h2>

<Parallel>
<template #en>

A: It's an object that .NET creates when there's a problem. You can specifically generate exceptions in your code, too (more about that in a minute).

</template>
<template #vi>

Đ: Đó là đối tượng .NET tạo khi có sự cố. Bạn cũng tự ném ngoại lệ trong code (sẽ nói sau).

</template>
</Parallel>

<h2><span class="hh-en">Q: Wait, what? It's an object?</span> <span class="hh-vi">Hỏi: Khoan, nó là một đối tượng à?</span></h2>

<Parallel>
<template #en>

A: Yes, an exception is an object. The properties in the object tell you information about the exception. For example, it's got a Message property that has a useful string like "Specified cast was invalid" or "Value was either too large or too small for a Single", which is what the IDE used to populate the $exception watch. The reason that .NET generates it is to give you as much information as it can about exactly what was going on when it executed the statement that threw the exception.

Q: OK, I still don't get it. Sorry. Why are there so many different kinds of exceptions, again?

A: Because there are so many ways that your code can act in unexpected ways. There are a lot of situations that will cause your code to simply crash. It would be really hard to troubleshoot the problems if you didn't know why the crash happened. By throwing different kinds of exceptions under different circumstances, .NET is giving you a lot of really valuable information to help you track down and correct the problem.

</template>
<template #vi>

Đ: Đúng, ngoại lệ là đối tượng. Thuộc tính chứa thông tin: có Message như "Specified cast was invalid" hay "Value was either too large or too small for a Single", IDE dùng điền vào watch $exception. .NET tạo nó để đưa nhiều thông tin nhất về lúc câu lệnh ném lỗi.

Hỏi: OK, vẫn chưa hiểu. Sao lại có nhiều loại ngoại lệ?

Đ: Vì code hỏng theo nhiều cách. Nhiều tình huống làm sập chương trình. Không biết tại sao sập thì sửa rất khó. Ném loại ngoại lệ khác nhau cho hoàn cảnh khác nhau, .NET cung cấp manh mối quý giá.

</template>
</Parallel>

<h2><span class="hh-en">Q: So exceptions are there to help me, not just cause a pain in my butt?</span> <span class="hh-vi">Hỏi: Vậy ngoại lệ là để giúp mình, chứ không chỉ gây phiền?</span></h2>

<Parallel>
<template #en>

A: Yes! Exceptions are all about helping you expect the unexpected. A lot of people get frustrated when they see code throw an exception. But if you think about an exception as .NET's way of helping you track down and debug your program, it really helps out when you're trying to track down what's causing the code to bomb out.

Q: So when my code throws an exception, it's not necessarily because I did something wrong?

A: Exactly. Sometimes your data's different than you expected it to be-like you've got a method that's dealing with an array that's a lot longer or shorter than you anticipated when you first wrote it. And don't forget that human beings are using your program, and they almost always act in an unpredictable way. Exceptions are .NET's way to help you handle those unexpected situations so that your code still runs smoothly and doesn't simply crash or give a cryptic, useless error message.

</template>
<template #vi>

Đ: Đúng! Ngoại lệ giúp bạn dự liệu điều bất ngờ. Nhiều người bực khi thấy ngoại lệ, nhưng coi là cách .NET giúp lần bug thì rất có ích.

Hỏi: Vậy ném ngoại lệ không hẳn là mình làm sai?

Đ: Chính xác. Có lúc dữ liệu khác dự kiến — như mảng dài ngắn hơn lúc viết phương thức. Đừng quên người dùng là con người, hành xử khó đoán. Ngoại lệ giúp xử lý bất ngờ để code chạy mượt, không sập hay báo lỗi khó hiểu.

</template>
</Parallel>

<Parallel>
<template #en>

Q: Once I knew what I was looking for, it was pretty clear that the code on the previous page was going to crash. Are all exceptions easy to spot?

A: No. Unfortunately, there will be times when your code will have problems, and it'll be really hard to figure out what's causing them just by looking at it. That's why the IDE has a debugger-to help you get the bugs out by letting you pause your program, execute it statement by statement, and inspect the value of each individual variable and field as you go. That makes it a lot easier for you to figure out where your code is acting in a way that's different from how you expect it to act. That's when you have the best chance of finding and fixing the exceptions-or, even better, preventing them in the first place.

Exceptions are all about helping you find and fix situations where your code behaves in ways you didn't expect.

</template>
<template #vi>

Hỏi: Biết cần tìm gì thì dễ thấy code trang trước sẽ sập. Ngoại lệ nào cũng dễ thấy không?

Đ: Không. Có lúc code lỗi mà nhìn mãi chưa ra. Đó là lý do IDE có debugger: tạm dừng, chạy từng lệnh, soi từng biến, trường. Nhờ vậy tìm chỗ hành xử khác dự kiến — lúc đó mới dễ tìm sửa, hayhay hơn nữa phòng ngừa từ đầu.

Ngoại lệ giúp bạn tìm và sửa chỗ code hành xử ngoài dự kiến.

</template>
</Parallel>

<h2><span class="hh-en">Brian's code did something unexpected</span> <span class="hh-vi">Code của Brian làm điều bất ngờ</span></h2>

<Parallel>
<template #en>

When Brian wrote his Excuse Manager, he never expected the user to try to pull a random excuse out of an empty directory.

</template>
<template #vi>

Khi viết Excuse Manager, Brian không bao giờ nghĩ người dùng sẽ rút lý do ngẫu nhiên từ thư mục trống.

</template>
</Parallel>

<figure id="fig-12-008" data-figs="12.8">
  <img src="/figs-vi/ch12/fig-12-008.jpg" alt="Fig. 12.8" />
  <figcaption><strong>Fig. 12.8</strong> Figure from Chapter 12: Exception handling — Brian's code did something unexpected<br><strong>Hình 12.8</strong> Hình từ Chương 12: Xử lý ngoại lệ — Code của Brian làm điều bất ngờ</figcaption>
</figure>

<Parallel>
<template #en>

The problem happened when Brian pointed his Excuse Manager program at an empty folder on his laptop and clicked the Random Excuse button. Let's take a look at it and see if we can figure out what went wrong. Here's the unhandled exception window that popped up when he ran the program outside the IDE:

</template>
<template #vi>

Sự cố xảy ra khi Brian trỏ Excuse Manager vào thư mục trống trên laptop nhấn Random Excuse. Xem cửa sổ ngoại lệ chưa xử lý hiện lên khi chạy ngoài IDE:

</template>
</Parallel>

<figure id="fig-12-009" data-figs="12.9">
  <img src="/figs-vi/ch12/fig-12-009.jpg" alt="Fig. 12.9" />
  <figcaption><strong>Fig. 12.9</strong> Figure from Chapter 12: Exception handling — Brian's code did something unexpected<br><strong>Hình 12.9</strong> Hình từ Chương 12: Xử lý ngoại lệ — Code của Brian làm điều bất ngờ</figcaption>
</figure>

<Parallel>
<template #en>

OK, that's a good starting point. It's telling us that there's some value that doesn't fall inside some range. Clicking the Break button drops the IDE back into the debugger, with the execution halted on a specific line of code:

</template>
<template #vi>

OK, đó là điểm khởi đầu: báo có giá trị nằm ngoài phạm vi. Nhấn Break đưa IDE về debugger, dừng đúng dòng:

</template>
</Parallel>

```
public async void OpenRandomExcuseAsync() { IReadOnlyList<IStorageFile> files = await excuseFolder.GetFilesAsync(); excuseFile = files[random.Next(0, files.Count())]; await ReadExcuseAsync(); }
```

<Parallel>
<template #en>

Let's use the Watch window to track down the problem. Add a watch for files.Count(). Looks like that returns 0. Try adding a watch for random.Next(0, files.Count()). That returns 0, too. So add a watch for files[random.Next(0, files.Count())].

</template>
<template #vi>

Dùng Watch lần lỗi. Thêm watch files.Count() — ra 0. Thử random.Next(0, files.Count()) — cũng 0. Thêm files[random.Next(0, files.Count())].

</template>
</Parallel>

<figure id="fig-12-010" data-figs="12.10">
  <img src="/figs-vi/ch12/fig-12-010.jpg" alt="Fig. 12.10" />
  <figcaption><strong>Fig. 12.10</strong> Figure from Chapter 12: Exception handling — Brian's code did something unexpected<br><strong>Hình 12.10</strong> Hình từ Chương 12: Xử lý ngoại lệ — Code của Brian làm điều bất ngờ</figcaption>
</figure>

<Parallel>
<template #en>

You can call methods and use indexers in the Watch window. When one of those things throws an exception, you'll see that exception in the Watch window too.

4 So what happened? It turns out that calling GetFilesAsync() from an IStorageFolder object returns an IReadOnlyList&lt;IStorageFile&gt; collection. And like other collections that you've used, if you try to access an element that doesn't exist, it will throw an exception. Try to get the 0th element of an empty collection and your program will throw a System.ArgumentException, with the message, "Value does not fall within the expected range."

Luckily, there's an easy fix. Just check to see if the collection has items before getting a file:

</template>
<template #vi>

Gọi phương thức, dùng indexer trong Watch được. Khi ném ngoại lệ, thấy ngay trong Watch.

4 Chuyện gì? Gọi GetFilesAsync() trên IStorageFolder trả IReadOnlyList&lt;IStorageFile&gt;. Như tập hợp khác, truyền phần tử không tồn tại là ném ngoại lệ. Lấy phần tử 0 của tập hợp rỗng → System.ArgumentException, "Value does not fall within the expected range".

May là sửa dễ: kiểm tra tập hợp có mục trước khi lấy:

</template>
</Parallel>

<figure id="fig-12-011" data-figs="12.11">
  <img src="/figs-vi/ch12/fig-12-011.jpg" alt="Fig. 12.11" />
  <figcaption><strong>Fig. 12.11</strong> Figure from Chapter 12: Exception handling — Brian's code did something unexpected<br><strong>Hình 12.11</strong> Hình từ Chương 12: Xử lý ngoại lệ — Code của Brian làm điều bất ngờ</figcaption>
</figure>

<h2><span class="hh-en">All exception objects inherit from Exception</span> <span class="hh-vi">Mọi đối tượng ngoại lệ kế thừa Exception</span></h2>

<Parallel>
<template #en>

.NET has lots of different exceptions it may need to report. Since many of these have a lot of similar features, inheritance comes into play. .NET defines a base class, called Exception, that all specific exceptions types inherit from.

The Exception class has a couple of useful members. The Message property stores an easy-to-read message about what went wrong. And StackTrace tells you what code was being executed when the exception occurred, and what led up to the exception. (There are others, too, but we'll use those first.)

</template>
<template #vi>

.NET có nhiều ngoại lệ. Nhiều cái tính chất giống nhau nên kế thừa vào cuộc: .NET định nghĩa lớp cơ sở Exception, mọi loại cụ thể kế thừa.

Exception có vài thành viên hữu ích: Message chứa thông báo dễ đọc, StackTrace báo đang chạy code nào lúc lỗi và chuỗi dẫn tới lỗi (còn thành viên khác nữa, ta dùng hai cái trước).

</template>
</Parallel>

<figure id="fig-12-012" data-figs="12.12">
  <img src="/figs-vi/ch12/fig-12-012.jpg" alt="Fig. 12.12" />
  <figcaption><strong>Fig. 12.12</strong> Figure from Chapter 12: Exception handling — All exception objects inherit from Exception<br><strong>Hình 12.12</strong> Hình từ Chương 12: Xử lý ngoại lệ — Mọi đối tượng ngoại lệ kế thừa Exception</figcaption>
</figure>

<figure id="fig-12-013" data-figs="12.13">
  <img src="/figs-vi/ch12/fig-12-013.jpg" alt="Fig. 12.13" />
  <figcaption><strong>Fig. 12.13</strong> Figure from Chapter 12: Exception handling — All exception objects inherit from Exception<br><strong>Hình 12.13</strong> Hình từ Chương 12: Xử lý ngoại lệ — Mọi đối tượng ngoại lệ kế thừa Exception</figcaption>
</figure>

<h2><span class="hh-en">Use the IDE's debugger to ferret out exactly what went wrong in the Excuse Manager</span> <span class="hh-vi">Dùng debugger lần ra chính xác lỗi trong Excuse Manager</span></h2>

<Parallel>
<template #en>

Let's use the debugger to take a closer look at the problem that we ran into in the Excuse Manager. You've probably been using the debugger a lot over the last few chapters, but we'll go through it step by step anyway to make sure we don't leave out any details.

</template>
<template #vi>

Dùng debugger soi kỹ lỗi gặp trong Excuse Manager. Mấy chương qua bạn dùng debugger nhiều, nhưng ta vẫn đi từng bước cho đủ chi tiết.

</template>
</Parallel>

<figure id="fig-12-014" data-figs="12.14">
  <img src="/figs-vi/ch12/fig-12-014.jpg" alt="Fig. 12.14" />
  <figcaption><strong>Fig. 12.14</strong> Figure from Chapter 12: Exception handling — Use the IDE's debugger to ferret out exactly what went wrong in the Excuse Manager<br><strong>Hình 12.14</strong> Hình từ Chương 12: Xử lý ngoại lệ — Dùng debugger lần ra chính xác lỗi trong Excuse Manager</figcaption>
</figure>

<h2><span class="hh-en">Add a breakpoint to the Random button's event handler.</span> <span class="hh-vi">Đặt breakpoint vào handler nút Random.</span></h2>

<Parallel>
<template #en>

You've got a starting point-the exception happens when the Random Excuse button is clicked after an empty folder is selected. So open up the code-behind for the button and use Debug→Toggle Breakpoint (F9) to add a breakpoint to the method. Start debugging the app, choose an empty folder, then click the Random button to make your program break at the breakpoint:

</template>
<template #vi>

Có điểm xuất phát: lỗi khi nhấn Random Excuse sau khi chọn thư mục trống. Mở code-behind nút, Debug→Toggle Breakpoint (F9) thêm breakpoint vào phương thức. Chạy debug, chọn thư mục trống, nhấn Random để dừng:

</template>
</Parallel>

<figure id="fig-12-015" data-figs="12.15">
  <img src="/figs-vi/ch12/fig-12-015.jpg" alt="Fig. 12.15" />
  <figcaption><strong>Fig. 12.15</strong> Figure from Chapter 12: Exception handling — Add a breakpoint to the Random button's event handler.<br><strong>Hình 12.15</strong> Hình từ Chương 12: Xử lý ngoại lệ — Đặt breakpoint vào handler nút Random.</figcaption>
</figure>

<Parallel>
<template #en>

- Step into the OpenRandomExcuseAsync() method. Use the Step Into command (using either the toolbar or the F11 key) to debug into the method.

Then use Step Over (F10) to step through the method line by line. Since you selected an empty folder, you should see the program show the MessageDialog() and then exit the method.

Now select a folder with excuses in it, click the Random button again, and step into the method again. This time, your code will skip past the if block and move on to the next line.

Notice how the debugger waits for the MessageDialog even though it's called with the await keyword.

</template>
<template #vi>

- Step Into OpenRandomExcuseAsync() (thanh công cụ hay F11). / Rồi Step Over (F10) từng dòng. Vì chọn thư mục trống, thấy MessageDialog rồi thoát phương thức.

Chọn thư mục có lý do, nhấn Random lại, Step Into lần nữa. Lần này bỏ qua if sang dòng sau.

Chú ý debugger chờ MessageDialog dù gọi bằng await.

</template>
</Parallel>

<figure id="fig-12-016" data-figs="12.16">
  <img src="/figs-vi/ch12/fig-12-016.jpg" alt="Fig. 12.16" />
  <figcaption><strong>Fig. 12.16</strong> Figure from Chapter 12: Exception handling — Add a breakpoint to the Random button's event handler.<br><strong>Hình 12.16</strong> Hình từ Chương 12: Xử lý ngoại lệ — Đặt breakpoint vào handler nút Random.</figcaption>
</figure>

<Parallel>
<template #en>

Even when you already fixed the problem by adding code to check that the folder has files, you can still use the Watch window to reproduce the exception.

</template>
<template #vi>

Dù đã sửa bằng kiểm tra thư mục có tệp, vẫn dùng Watch tái hiện ngoại lệ.

</template>
</Parallel>

<h2><span class="hh-en">Add another watch to start tracking down the problem.</span> <span class="hh-vi">Thêm watch để lần ra vấn đề.</span></h2>

<Parallel>
<template #en>

Debugging is a little like performing a forensic crime scene investigation on your program. You don't necessarily know what you're looking for until you find it, so you need to use your debugger "CSI kit" to follow clues and track down the culprit. Since files.Count() wasn't the guilty party, move on to the next suspect: select random.Next(files.Count()) and add it to your Watch window:

</template>
<template #vi>

Debug giống điều tra hiện trường. Chưa biết tìm gì tới khi tìm thấy, dùng "bộ CSI" lần manh mối. files.Count() không phải thủ phạm, sang nghi phạm kế: chọn random.Next(files.Count()) thêm vào Watch:

</template>
</Parallel>

<figure id="fig-12-017" data-figs="12.17">
  <img src="/figs-vi/ch12/fig-12-017.jpg" alt="Fig. 12.17" />
  <figcaption><strong>Fig. 12.17</strong> Figure from Chapter 12: Exception handling — Add another watch to start tracking down the problem.<br><strong>Hình 12.17</strong> Hình từ Chương 12: Xử lý ngoại lệ — Thêm watch để lần ra vấn đề.</figcaption>
</figure>

<Parallel>
<template #en>

The Watch window has another very useful feature. It lets you change the value of variables and fields that it's displaying, and it even lets you execute methods and create new objects. When you do, it displays its reevaluate icon that you can click to tell it to execute that method again, because sometimes running the same method twice will generate different results (like with Random).

</template>
<template #vi>

Watch còn tính năng hữu ích: đổi giá trị biến, trường, thậm chí gọi phương thức, tạo đối tượng. Có biểu tượng đánh giá lại để chạy lại — có lần cùng phương thức cho kết quả khác (như Random).

</template>
</Parallel>

<h2><span class="hh-en">Catch the culprit that threw Brian's original exception.</span> <span class="hh-vi">Bắt thủ phạm ném ngoại lệ ban đầu.</span></h2>

<Parallel>
<template #en>

Here's where debugging gets really interesting. Add one more line to the debugger-the statement that actually threw the exception: files[random.Next(0, files.Count())]. As soon as you type it in, the Watch window evaluates it…and that throws the exception!

</template>
<template #vi>

Đây mới thú vị. Thêm dòng nữa — câu lệnh thật sự ném lỗi: files[random.Next(0, files.Count())]. Vừa gõ, Watch tính… và ném ngoại lệ!

</template>
</Parallel>

<figure id="fig-12-018" data-figs="12.18">
  <img src="/figs-vi/ch12/fig-12-018.jpg" alt="Fig. 12.18" />
  <figcaption><strong>Fig. 12.18</strong> Figure from Chapter 12: Exception handling — Catch the culprit that threw Brian's original exception.<br><strong>Hình 12.18</strong> Hình từ Chương 12: Xử lý ngoại lệ — Bắt thủ phạm ném ngoại lệ ban đầu.</figcaption>
</figure>

<Parallel>
<template #en>

Click the + icon to expand the exception, and you'll see that its Message property contains "Value does not fall within the expected range." Now you know exactly what caused the problem, and why it happened. GetFilesAsync() returns a IReadOnlyList&lt;IStorageFile&gt; collection that has a count of 0 for an empty folder. If you try to use its indexer (files[0]), it will throw an ArgumentException.

When you get an exception, you can go back and reproduce it in the debugger and use the Exception object to help you fix your code.

Q: When I run my app in the IDE, I can view the exception details using the Watch window. But what happens if I run the program outside of the IDE?

A: There's an easy way to answer that question. Comment out the change you made the OpenRandomExcuseAsync() method to fix the problem, and then launch your app by choosing Start Without Debugging from the Debug menu. This will launch your app as if it were clicked from the Start screen. (You can also just go and click it from the Start screen.) Choose an empty folder, click the Random Excuse button, and...bam! Your app just disappears.

</template>
<template #vi>

Nhấn + mở rộng ngoại lệ, Message là "Value does not fall within the expected range". Biết đúng nguyên nhân. GetFilesAsync() trả IReadOnlyList&lt;IStorageFile&gt; có Count = 0 với thư mục rỗng; dùng indexer (files[0]) ném ArgumentException.

Gặp ngoại lệ, quay lại tái hiện trong debugger dùng đối tượng Exception sửa code.

Hỏi: Trong IDE xem được chi tiết qua Watch, chạy ngoài IDE thì sao?

Đ: Comment phần sửa trong OpenRandomExcuseAsync(), chọn Start Without Debugging. App chạy như bấm từ Start screen. Chọn thư mục trống, nhấn Random... bụp! App biến mất.

</template>
</Parallel>

<Parallel>
<template #en>

That's what normally happens when an app has an unhandled exception. (You'll learn more about how to handle exceptions later in the chapter.) Most users don't want to see a cryptic window full of method names and exception details. But don't worry-your exception isn't lost. Open up the Windows Control Panel (you can search for "Control Panel" from the Start screen), search for "event," and view the event logs. Expand Windows Logs and click on Application. One of the events in the Application event log will contain your app's exception, including a stack trace that shows you the line that threw the exception, the line that called it, the one that called it, etc. (that's called the call stack). When you're debugging, the stack trace is in the StackTrace property of the Exception object.

</template>
<template #vi>

Đó là điều thường xảy ra với ngoại lệ chưa xử lý. (Sách nói cách xử lý sau.) Hầu hết người dùng không muốn cửa sổ đầy tên phương thức. Đừng lo, lỗi không mất: mở Control Panel, tìm "event", xem event logs, mở Windows Logs → Application. Một sự kiện chứa ngoại lệ kèm stack trace chỉ dòng ném lỗi, dòng gọi, dòng gọi nữa... (call stack). Khi debug, stack trace nằm ở StackTrace của Exception.

</template>
</Parallel>

<Parallel>
<template #en>

Q: So that's it? When an exception happens outside the IDE, my program just stops and there's nothing I can do about it?

A: Well, your program does stop when there's an unhandled exception. But that doesn't mean that all of your exceptions have to be unhandled! We'll talk a lot more about how you can handle exceptions in your code. There's no reason your users ever have to see an unhandled exception.

</template>
<template #vi>

Hỏi: Vậy thôi à? Lỗi ngoài IDE thì app dừng, không làm gì được?

Đ: Đúng app dừng khi ngoại lệ chưa xử lý. Nhưng không có nghĩa mọi ngoại lệ đều chưa xử lý! Sẽ nói cách xử lý trong code. Chẳng lý do gì người dùng phải thấy ngoại lệ chưa xử lý.

</template>
</Parallel>

<h2><span class="hh-en">Q: How do I know where to put a breakpoint?</span> <span class="hh-vi">Hỏi: Biết đặt breakpoint ở đâu thế nào?</span></h2>

<Parallel>
<template #en>

A: That's a really good question, and there's no one right answer. When your code throws an exception, it's always a good idea to start with the statement that threw it. But usually, the problem actually happened earlier in the program, and the exception is just fallout from it. For example, the statement that throws a divide-by-zero error could be dividing values that were generated 10 statements earlier but just haven't been used yet. So there's no one good answer to where you should put a breakpoint, because every situation is different. But as long as you've got a good idea of how your code works, you should be able to figure out a good starting point.

</template>
<template #vi>

Đ: Câu hỏi hay, không có đáp án duy nhất. Khi ném lỗi, bắt đầu từ câu lệnh ném. Nhưng thường nguyên nhân xảy ra sớm hơn, ngoại lệ chỉ là hệ quả. Ví dụ chia cho 0 có thể chia giá trị tính từ 10 lệnh trước mà chưa dùng. Nên đặt breakpoint ở đâu tùy tình huống. Cứ hiểu code rồi chọn điểm khởi đầu hợp lý.

</template>
</Parallel>

<h2><span class="hh-en">Q: Can I run any method in the Watch window?</span> <span class="hh-vi">Hỏi: Chạy phương thức bất kỳ trong Watch được không?</span></h2>

<Parallel>
<template #en>

A: Yes. Any statement that's valid in your program will work inside the Watch window, even things that make absolutely no sense to run inside a Watch window. Here's an example. Bring up a program, start it running, break it, and then add this to the Watch window: System.Threading. Thread.Sleep(2000). That method causes your program to delay for two seconds.There's no reason you'd ever do that in real life, but it's interesting to see what happens: the IDE will block and you'll get a wait cursor for two seconds while the method evaluates. Then, since Sleep() has no return value, the Watch window will display the value Expression has been evaluated and has no value to let you know that it didn't return anything. But it did evaluate it. Not only that, but it displays IntelliSense pop ups to help you type code into the window. That's useful because it shows the available properties and methods for objects currently in memory.

</template>
<template #vi>

Đ: Có. Câu lệnh hợp lệ trong chương trình chạy được trong Watch, kể cả phi lý. Chạy chương trình, dừng, thêm System.Threading.Thread.Sleep(2000): trì hoãn 2 giây. Đời thực chẳng ai làm, nhưng IDE sẽ bị chặn, hiện con trỏ chờ 2 giây, rồi Watch báo "Expression has been evaluated and has no value" vì Sleep không trả về. Nó vẫn thực thi. Watch còn hiện IntelliSense giúp gõ, tiện xem thuộc tính/phương thức của đối tượng trong bộ nhớ.

</template>
</Parallel>

<h2><span class="hh-en">Q: Wait, so isn't it possible for me to run something in the Watch window that'll change the way my program runs?</span> <span class="hh-vi">Hỏi: Khoan, chạy gì đó trong Watch có làm đổi cách chương trình chạy không?</span></h2>

<Parallel>
<template #en>

A: Yes! Not permanently, but it can definitely affect your program's output. But even better, just hovering over fields inside the debugger can cause your program to change its behavior, because hovering over a property executes its get accessor. If you have a property that has a get accessor that executes a method, then hovering over that property will cause that method to execute. And if that method sets a value in your program, then that value will stay set if you run the program again. And that can cause some pretty unpredictable results inside the debugger. Programmers have a name for results that seem to be unpredictable and random: they're called heisenbugs (which is a joke that makes sense to physicists and cats trapped in boxes).

When you run your program inside the IDE, an unhandled exception will cause it to break as if it had run into a breakpoint.

</template>
<template #vi>

Đ: Có! Không vĩnh viễn, nhưng ảnh hưởng output. Thậm chí rê chuột lên trường trong debugger cũng đổi hành vi vì gọi get accessor. Nếu get chạy phương thức đặt giá trị, giá trị ấy giữ lại khi chạy tiếp, gây kết quả khó đoán. Lập trình viên gọi là heisenbugs (đùa về vật lý học và mèo trong hộp).

Chạy trong IDE, ngoại lệ chưa xử lý làm dừng như gặp breakpoint.

</template>
</Parallel>

<h2><span class="hh-en">Uh oh-the code's still got problems…</span> <span class="hh-vi">Úi ôi — code vẫn còn lỗi…</span></h2>

<Parallel>
<template #en>

Brian was happily using his Excuse Manager when he accidentally chose a folder full of XML files that weren't created by the Excuse Manager. Let's see what happens when he tries to load one of them....

</template>
<template #vi>

Brian đang dùng Excuse Manager vui vẻ thì lỡ chọn thư mục đầy XML không do Excuse Manager tạo. Xem chuyện gì khi tải một cái...

</template>
</Parallel>

<figure id="fig-12-019" data-figs="12.19">
  <img src="/figs-vi/ch12/fig-12-019.jpg" alt="Fig. 12.19" />
  <figcaption><strong>Fig. 12.19</strong> Figure from Chapter 12: Exception handling — Uh oh-the code's still got problems…<br><strong>Hình 12.19</strong> Hình từ Chương 12: Xử lý ngoại lệ — Úi ôi — code vẫn còn lỗi…</figcaption>
</figure>

<Parallel>
<template #en>

- You can re-create Brian's problem. Find one of the XML files that contains a serialized Excuse object. Open it up in Notepad and and add some invalid, non-XML text to the very beginning, right before the opening &lt; character. 1
- Pop open the Excuse Manager in the IDE and open up the excuse. It throws an 2
- exception! Look at the message, then click the Break button to start investigating.

</template>
<template #vi>

- Tái hiện lỗi Brian: tìm tệp XML chứa Excuse tuần tự hóa, mở Notepad thêm chữ lạ phi XML ngay trước &lt;. 1
- Mở Excuse Manager trong IDE, mở lý do đó. Ném 2 / - ngoại lệ! Đọc thông báo, nhấn Break điều tra.

</template>
</Parallel>

<figure id="fig-12-020" data-figs="12.20">
  <img src="/figs-vi/ch12/fig-12-020.jpg" alt="Fig. 12.20" />
  <figcaption><strong>Fig. 12.20</strong> Figure from Chapter 12: Exception handling — Uh oh-the code's still got problems…<br><strong>Hình 12.20</strong> Hình từ Chương 12: Xử lý ngoại lệ — Úi ôi — code vẫn còn lỗi…</figcaption>
</figure>

<Parallel>
<template #en>

Open up the Locals window and expand $exception (you can also enter it into the Watch window). Take a close look at its members to see if you can figure out what went wrong.

</template>
<template #vi>

Mở Locals mở rộng $exception (cũng gõ vào Watch). Soi thành viên tìm nguyên nhân.

</template>
</Parallel>

<figure id="fig-12-021" data-figs="12.21">
  <img src="/figs-vi/ch12/fig-12-021.jpg" alt="Fig. 12.21" />
  <figcaption><strong>Fig. 12.21</strong> Figure from Chapter 12: Exception handling — Uh oh-the code's still got problems…<br><strong>Hình 12.21</strong> Hình từ Chương 12: Xử lý ngoại lệ — Úi ôi — code vẫn còn lỗi…</figcaption>
</figure>

<Parallel>
<template #en>

Do you see why the program threw the exception? Does it make sense for the program to crash if it encounters an invalid Excuse XML file? Can you think of anything you can do about this?

</template>
<template #vi>

Thấy tại sao ném lỗi chưa? Có hợp lý không khi app sập gặp XML hỏng? Nghĩ ra cách xử lý không?

</template>
</Parallel>

<figure id="fig-12-022" data-figs="12.22">
  <img src="/figs-vi/ch12/fig-12-022.jpg" alt="Fig. 12.22" />
  <figcaption><strong>Fig. 12.22</strong> Figure from Chapter 12: Exception handling — Uh oh-the code's still got problems…<br><strong>Hình 12.22</strong> Hình từ Chương 12: Xử lý ngoại lệ — Úi ôi — code vẫn còn lỗi…</figcaption>
</figure>

<figure id="fig-12-023" data-figs="12.23">
  <img src="/figs-vi/ch12/fig-12-023.jpg" alt="Fig. 12.23" />
  <figcaption><strong>Fig. 12.23</strong> Figure from Chapter 12: Exception handling — Uh oh-the code's still got problems…<br><strong>Hình 12.23</strong> Hình từ Chương 12: Xử lý ngoại lệ — Úi ôi — code vẫn còn lỗi…</figcaption>
</figure>

<h2><span class="hh-en">ro-bust, adj.</span> <span class="hh-vi">ro-bust, tính từ.</span></h2>

<Parallel>
<template #en>

sturdy in construction; able to withstand or overcome adverse conditions. After the Tacoma Narrows Bridge disaster, the civil engineering team looked for a more robust design for the bridge that would replace it.

The BinaryFormatter class will also throw a SeralizationException if you give it a file that doesn't contain exactly the right serialized object. It's even more finicky than DataContractSerializer!

Wait a second. Of course the program's gonna crash. I gave it a bad file. Users screw up all the time. You can't expect me to do anything about that... right?

</template>
<template #vi>

vững chắc về cấu trúc; chịu được điều kiện xấu. Sau thảm họa cầu Tacoma Narrows, nhóm kỹ sư tìm thiết kế robust hơn. / BinaryFormatter cũng ném SerializationException nếu tệp không đúng đối tượng tuần tự hóa — còn kén hơn DataContractSerializer!

Khoan đã. Đương nhiên app sập rồi, mình đưa tệp hỏng mà. Người dùng hư lỗi hoài. Bạn không thể làm gì... đúng không?

</template>
</Parallel>

<h2><span class="hh-en">Actually, there is something you can do about it.</span> <span class="hh-vi">Thực ra bạn làm được gì đó.</span></h2>

<Parallel>
<template #en>

Yes, it's true that users screw up all the time. That's a fact of life. But that doesn't mean you can't do anything about it. There's a name for programs that deal with bad data, malformed input, and other unexpected situations gracefully: they're called robust programs. And C# gives you some really powerful exception handling tools to help you make your programs more robust. Because while you can't control what your users do, you can make sure that your program doesn't crash when they do it.

</template>
<template #vi>

Đúng, người dùng hư lỗi hoài — đó là sự thật. Nhưng không có nghĩa bạn bó tay. Chương trình xử lý dữ liệu hỏng, đầu vào sai, tình huống bất ngờ một cách tử tế gọi là robust (vững chắc). C# cho công cụ xử lý ngoại lệ mạnh để làm app robust: không kiểm soát được người dùng làm gì, nhưng đảm bảo app không sập khi họ làm.

</template>
</Parallel>

<figure id="fig-12-024" data-figs="12.24">
  <img src="/figs-vi/ch12/fig-12-024.jpg" alt="Fig. 12.24" />
  <figcaption><strong>Fig. 12.24</strong> Figure from Chapter 12: Exception handling — Actually, there is something you can do about it.<br><strong>Hình 12.24</strong> Hình từ Chương 12: Xử lý ngoại lệ — Thực ra bạn làm được gì đó.</figcaption>
</figure>

<Parallel>
<template #en>

Serializers will throw an exception if there's anything at all wrong with a serialized file.

It's easy to get the Excuse Manager to throw a SerializationException- just feed it any file that's not a serialized Excuse object. When you try to deserialize an object from a file, DataContractSerializer expects the file to contain a serialized object that matches the contract of the class that it's trying to read. If the file contains anything else, almost anything at all, then the ReadObject() method will throw a SerializationException.

</template>
<template #vi>

Serializer ném lỗi nếu tệp tuần tự hóa có bất kỳ sai sót. / Dễ gây SerializationException: đưa tệp không phải Excuse tuần tự hóa. Khi giải tuần tự hóa, DataContractSerializer mong tệp chứa đối tượng khớp hợp đồng lớp. Có gì khác, gần như bất cứ gì, ReadObject() ném SerializationException.

</template>
</Parallel>

<h2><span class="hh-en">Handle exceptions with try and catch</span> <span class="hh-vi">Xử lý ngoại lệ bằng try và catch</span></h2>

```
public async Task ReadExcuseAsync() { try { using (IRandomAccessStream stream = await excuseFile.OpenAsync(FileAccessMode.Read)) using (Stream inputStream = stream.AsStreamForRead()) { DataContractSerializer serializer = new DataContractSerializer(typeof(Excuse)); CurrentExcuse = serializer.ReadObject(inputStream) as Excuse; } await new MessageDialog("Excuse read from " + excuseFile.Name).ShowAsync(); OnPropertyChanged("CurrentExcuse"); await UpdateFileDateAsync(); } catch (SerializationException) { new MessageDialog("Unable to read " + excuseFile.Name).ShowAsync(); } } In C#, you can basically say, "Try this code, and if an exception occurs, catch it with this other bit of code." The part of the code you're trying is the try block, and the part where you deal with exceptions is called the catch block. In the catch block, you can do things like print a friendly error message instead of letting your program come to a screeching halt: The catch keyword means that the block immediately following it contains an exception handler. Put the code that might throw an exception inside the try block. If no exception happens, it'll get run exactly as usual, and the statements in the catch block will be ignored. But if a statement in the try block throws an exception, the rest of the try block won't get executed. This is the try block. You start exception handling with try. In this case, we'll put the existing code in it. When an exception is thrown, the program immediately jumps to the catch statement and starts executing the catch block. You'll recognize the code here because we surrounded the entire method with this try block.
```

<Parallel>
<template #en>

This is the simplest kind of exception handling: stop the program, write out the exception message, and keep running. Notice how there's no await keyword when showing the MessageDialog? That's because you can't await in the body of a catch clause. Luckily, you can still call the ShowAsync() method, but it will block until the user dismisses the dialog.

</template>
<template #vi>

Đây là xử lý ngoại lệ đơn giản nhất: dừng, in thông báo, tiếp tục chạy. Chú ý không có await khi hiện MessageDialog — không await được trong thân catch. May vẫn gọi ShowAsync(), nhưng nó chặn tới khi người dùng đóng.

</template>
</Parallel>

<figure id="fig-12-025" data-figs="12.25">
  <img src="/figs-vi/ch12/fig-12-025.jpg" alt="Fig. 12.25" />
  <figcaption><strong>Fig. 12.25</strong> Figure from Chapter 12: Exception handling — Handle exceptions with try and catch<br><strong>Hình 12.25</strong> Hình từ Chương 12: Xử lý ngoại lệ — Xử lý ngoại lệ bằng try và catch</figcaption>
</figure>

<Parallel>
<template #en>

If throwing an exception makes your code automatically jump to the catch block, what happens to the objects and data you were working with before the exception happened?

</template>
<template #vi>

Nếu ném ngoại lệ làm code nhảy tự động vào catch, điều gì xảy ra với đối tượng, dữ liệu đang làm dở trước đó?

</template>
</Parallel>

<h2><span class="hh-en">What happens when a method you want to call is risky?</span> <span class="hh-vi">Chuyện gì khi phương thức định gọi có rủi ro?</span></h2>

<Parallel>
<template #en>

Users are unpredictable. They feed all sorts of weird data into your program, and click on things in ways you never expected. And that's just fine, because you can handle unexpected input with good exception handling.

- 1 Let's say your user is using your code, and gives it some input that it didn't expect.
- 2 That method does something risky, something that might not work at runtime.

"Runtime" just means "while your program is running." Some people refer to exceptions as "runtime errors."

- 3 You need to know that the method you're calling is risky.

If you can come up with a way to do a less risky thing that avoids throwing the exception, that's the best possible outcome! But some risks just can't be avoided, and that's when you want to do this.

- 4 You then write code that can handle the failure if it does happen. You need to be prepared, just in case.

user gives input to your method

</template>
<template #vi>

Người dùng khó đoán: nhập đủ dữ liệu lạ, bấm ngoài dự kiến. Không sao, xử lý ngoại lệ tốt đỡ được.

- 1 Người dùng đưa đầu vào không mong đợi.
- 2 Phương thức làm việc rủi ro, có thể hỏng lúc chạy.

"Runtime" là "lúc chương trình đang chạy". Có người gọi ngoại lệ là "runtime error".

- 3 Cần biết phương thức gọi có rủi ro.

Nếu tìm cách làm ít rủi ro hơn tránh ném lỗi thì tốt nhất! Nhưng vài rủi ro tránh khỏi, lúc đó làm tiếp.

- 4 Viết code xử lý nếu sự cố xảy ra. Phải chuẩn bị phòng khi.

user gives input to your method

</template>
</Parallel>

<figure id="fig-12-026" data-figs="12.26">
  <img src="/figs-vi/ch12/fig-12-026.jpg" alt="Fig. 12.26" />
  <figcaption><strong>Fig. 12.26</strong> Figure from Chapter 12: Exception handling — What happens when a method you want to call is risky?<br><strong>Hình 12.26</strong> Hình từ Chương 12: Xử lý ngoại lệ — Chuyện gì khi phương thức định gọi có rủi ro?</figcaption>
</figure>

<h2><span class="hh-en">Q: So when do I use try and catch?</span> <span class="hh-vi">Hỏi: Khi nào dùng try/catch?</span></h2>

<Parallel>
<template #en>

A: Any time you're writing risky code, or code that could throw an exception. The trick is figuring out which code is risky, and which code is safer.

You've already seen that code that uses input provided by a user can be risky. Users give you incorrect files, words instead of numbers, and names instead of dates, and they pretty much click everywhere you could possibly imagine. A good program will take all that input and work in a calm, predictable way. It might not give the users a result they can use, but it will let them know that it found the problem and hopefully suggest a solution.

</template>
<template #vi>

Đ: Bất cứ khi nào viết code rủi ro, có thể ném ngoại lệ. Khó ở chỗ đoán đoạn nào rủi ro. / Code dùng đầu vào người dùng rủi ro: tệp sai, chữ thay số, tên thay ngày, bấm khắp nơi. Chương trình tốt nhận hết và xử lý điềm tĩnh, có thể không trả kết quả dùng được nhưng báo lỗi và gợi ý sửa.

</template>
</Parallel>

<h2><span class="hh-en">Q: How can a program suggest a solution to a problem it doesn't even know about in advance?</span> <span class="hh-vi">Hỏi: Chương trình gợi ý giải pháp cho lỗi nó chưa biết trước sao?</span></h2>

<Parallel>
<template #en>

A: That's what the catch block is for. A catch block is only executed when code in the try block throws an exception. It's your chance to make sure the user knows that something went wrong, and to let the user know that it's a situation that might be corrected.

If the Excuse Manager simply crashes when there's bad input, that's not particularly useful. But if it tries to read the input and displays garbage in the form, that's also not useful-in fact, some people might say that it's worse. But if you have the program display an error message telling the user that it couldn't read the file, then the user has an idea of what went wrong, and information that he can use to fix the problem.

</template>
<template #vi>

Đ: Đó là việc của catch. Catch chỉ chạy khi code trong try ném ngoại lệ. Đây là cơ hội báo người dùng có lỗi, có thể sửa được.

Excuse Manager sập khi đầu vào hỏng thì chẳng hữu ích; cố đọc rồi hiện rác trong form cũng chẳng hữu ích, có người còn bảo tệ hơn. Nhưng hiện thông báo không đọc được tệp thì người dùng biết lỗi và cách sửa.

</template>
</Parallel>

<h2><span class="hh-en">Q: So the debugger should really only be used to troubleshoot exceptions then?</span> <span class="hh-vi">Hỏi: Vậy debugger chỉ dùng để sửa ngoại lệ thôi à?</span></h2>

<Parallel>
<template #en>

A: No. As you've already seen many times throughout the book, the debugger's a really useful tool that you can use to examine any code you've written. Sometimes it's useful to step through your code and check the values of certain fields and variables-like when you've got a really complex method, and you want to make sure it's working properly.

But as you may have guessed from the name "debugger," its most common use is to track down and remove bugs. Sometimes those bugs are exceptions that get thrown. But a lot of the time, you'll be using the debugger to try to find other kinds of problems, like code that gives a result that you don't expect.

</template>
<template #vi>

Đ: Không. Như bạn thấy suốt sách, debugger công cụ rất hữu ích soi mọi code. Có lúc step qua kiểm tra giá trị trường, biến — nhất là phương thức phức tạp. / Nhưng đúng như tên "debugger", dùng phổ biến nhất là tìm sửa bug. Có khi bug là ngoại lệ, nhiều khi là lỗi khác cho kết quả không mong đợi.

</template>
</Parallel>

<h2><span class="hh-en">Q: I'm not sure I totally got what you did with the Watch window.</span> <span class="hh-vi">Hỏi: Mình chưa chắc hiểu hết thao tác với Watch.</span></h2>

<Parallel>
<template #en>

A: When you're debugging a program, you usually want to pay attention to how a few variables and fields change. That's where the Watch window comes in. If you add watches for a few variables, the Watch window updates their values every time you step into, out of, or over code. That lets you monitor exactly what happens to them after every statement, which can be really useful when you're trying to track down a problem.

The Watch window also lets you type in any statement you want, and even call methods, and the IDE will evaluate it and display the results. If the statement updates any of the fields and variables in your program, then it does that, too. That lets you change values while your program is running, which can be another really useful tool for reproducing exceptions and other bugs.

</template>
<template #vi>

Đ: Khi debug, bạn theo dõi vài biến, trường đổi thế nào — đó là Watch. Thêm watch, cửa sổ cập nhật mỗi lần step vào/ra/qua, theo dõi sau từng lệnh. / Watch cũng gõ câu lệnh bất kỳ, gọi phương thức, IDE tính và hiện kết quả. Nếu lệnh đổi trường biến thì cũng đổi thật — tiện đổi giá trị lúc chạy để tái hiện ngoại lệ, bug.

</template>
</Parallel>

<Parallel>
<template #en>

Any changes you make in the Watch window just affect the data in memory, and only last as long as the program is running. Restart your program, and values that you changed will be undone.

The catch block is only executed when code in the try block throws an exception. It gives you a chance to make sure your user has the information to fix the problem.

</template>
<template #vi>

Thay đổi trong Watch chỉ ảnh hưởng dữ liệu trong bộ nhớ, chỉ trong lúc chạy. Khởi động lại là giá trị cũ trở lại. / Catch chỉ chạy khi try ném lỗi, cho cơ hội đưa thông tin sửa cho người dùng.

</template>
</Parallel>

<h2><span class="hh-en">Use the debugger to follow the try/catch flow</span> <span class="hh-vi">Dùng debugger theo dõi luồng try/catch</span></h2>

<Parallel>
<template #en>

An important part of exception handling is that when a statement in your try block throws an exception, the rest of the code in the block gets short-circuited. The program's execution immediately jumps to the first line in the catch block. But don't take our word for it....

</template>
<template #vi>

Điểm quan trọng: khi một lệnh trong try ném lỗi, phần còn lại của khối bị cắt ngắn, thực thi nhảy ngay tới dòng đầu catch. Đừng chỉ tin lời ta....

</template>
</Parallel>

<figure id="fig-12-027" data-figs="12.27">
  <img src="/figs-vi/ch12/fig-12-027.jpg" alt="Fig. 12.27" />
  <figcaption><strong>Fig. 12.27</strong> Figure from Chapter 12: Exception handling — Use the debugger to follow the try/catch flow<br><strong>Hình 12.27</strong> Hình từ Chương 12: Xử lý ngoại lệ — Dùng debugger theo dõi luồng try/catch</figcaption>
</figure>

<Parallel>
<template #en>

Add the try/catch from a few pages ago to your Excuse Manager app's ReadExcuseAsync() method. Then place a breakpoint on the opening bracket { in the try block.

SerializationException is in the System.Runtime. Serialization namespace. Luckily, you already have using System.Runtime.Serialization at the top of your ExcuseManager.cs file.

Start debugging your app and open up a file that's not a valid excuse file (but still has the .xml extension). When the debugger breaks on your breakpoint, click the Step Over button (or F10) five times to get to the statement that calls ReadObject() to deserialize the Excuse object. Here's what your debugger screen should look like:

</template>
<template #vi>

Thêm try/catch vào ReadExcuseAsync() của Excuse Manager. Đặt breakpoint ở { mở của try. / SerializationException nằm trong System.Runtime.Serialization — may đã có using System.Runtime.Serialization đầu ExcuseManager.cs.

Chạy debug, mở tệp không phải excuse hợp lệ (vẫn .xml). Dừng, nhấn Step Over (F10) năm lần tới ReadObject(). Màn hình:

</template>
</Parallel>

```
Step over the statements until your yellow "next statement" bar shows that the next statement to get executed will read the Excuse object from the stream. Put the breakpoint on the opening bracket of the try block.
```

<Parallel>
<template #en>

Keep stepping through the code. As soon as the debugger executes the ReadObject() statement, the exception is thrown and the program short-circuits right past the rest of the method and jumps straight to the catch block.

</template>
<template #vi>

Tiếp tục step. Vừa chạy ReadObject(), ngoại lệ ném, chương trình cắt ngắn phần còn lại nhảy thẳng catch.

</template>
</Parallel>

<figure id="fig-12-028" data-figs="12.28">
  <img src="/figs-vi/ch12/fig-12-028.jpg" alt="Fig. 12.28" />
  <figcaption><strong>Fig. 12.28</strong> Figure from Chapter 12: Exception handling — Use the debugger to follow the try/catch flow<br><strong>Hình 12.28</strong> Hình từ Chương 12: Xử lý ngoại lệ — Dùng debugger theo dõi luồng try/catch</figcaption>
</figure>

<Parallel>
<template #en>

Start the program again by pressing the Continue button (or F5). It'll begin running the program again, starting with whatever's highlighted by the yellow "next statement" block-in this case, the catch block. It will just display the dialog, and then act as if nothing happened. The ugly crash has now been handled.

Here's a career tip: a lot of C# programming job interviews include a question about how you deal with exceptions in a constructor.

</template>
<template #vi>

Nhấn Continue (F5): chạy tiếp từ dòng vàng đánh dấu — ở đây catch. Hiện hộp thoại rồi như không có gì. Sập xấu đã được xử lý.

Mẹo nghề nghiệp: nhiều phỏng vấn C# hỏi cách xử lý ngoại lệ trong hàm khởi tạo.

</template>
</Parallel>

<figure id="fig-12-029" data-figs="12.29">
  <img src="/figs-vi/ch12/fig-12-029.jpg" alt="Fig. 12.29" />
  <figcaption><strong>Fig. 12.29</strong> Figure from Chapter 12: Exception handling — Use the debugger to follow the try/catch flow<br><strong>Hình 12.29</strong> Hình từ Chương 12: Xử lý ngoại lệ — Dùng debugger theo dõi luồng try/catch</figcaption>
</figure>

<h2><span class="hh-en">Keep risky code out of the constructor!</span> <span class="hh-vi">Đưa code rủi ro ra khỏi hàm khởi tạo!</span></h2>

<Parallel>
<template #en>

You've noticed by now that a constructor doesn't have a return value, not even void. That's because a constructor doesn't actually return anything. Its only purpose is to initialize an objectwhich is a problem for exception handling inside the constructor.

When an exception is thrown inside the constructor, then the statement that tried to instantiate the class won't end up with an instance of the object.

</template>
<template #vi>

Đến giờ bạn thấy hàm khởi tạo không có giá trị trả về, kể cả void, vì thật sự không trả gì. Mục đích duy nhất là khởi tạo đối tượng — vấn đề cho xử lý ngoại lệ bên trong hàm khởi tạo.

Khi ném lỗi trong hàm khởi tạo, câu lệnh định khởi tạo lớp sẽ không thu được instance.

</template>
</Parallel>

<h2><span class="hh-en">If you have code that ALWAYS should run, use a finally block</span> <span class="hh-vi">Có code LUÔN phải chạy thì dùng finally</span></h2>

<Parallel>
<template #en>

When your program throws an exception, a couple of things can happen. If the exception isn't handled, your program will stop processing and crash. If the exception is handled, your code jumps to the catch block. But what about the rest of the code in your try block? What if you were closing a stream, or cleaning up important resources? That code needs to run, even if an exception occurs, or you're going to make a mess of your program's state. That's where the finally block comes in really handy. It comes after the try and catch blocks. The finally block always runs, whether or not an exception was thrown. Here's how you can use it to make sure the ReadExcuseAsync() method always fires the PropertyChanged event:

</template>
<template #vi>

Khi ném lỗi: chưa xử lý thì dừng sập; đã xử lý thì nhảy catch. Còn phần code sau trong try? Nếu đang đóng luồng hay dọn tài nguyên, code đó vẫn phải chạy, nếu không state chương trình rối. Đó là lúc finally hữu ích, đặt sau try/catch, LUÔN chạy dù có lỗi hay không. Dùng đảm bảo ReadExcuseAsync() luôn bắn PropertyChanged:

</template>
</Parallel>

```
public async Task ReadExcuseAsync() { try { using (IRandomAccessStream stream = await excuseFile.OpenAsync(FileAccessMode.Read)) using (Stream inputStream = stream.AsStreamForRead()) { DataContractSerializer serializer = new DataContractSerializer(typeof(Excuse)); CurrentExcuse = serializer.ReadObject(inputStream) as Excuse; } await new MessageDialog("Excuse read from to " + excuseFile.Name).ShowAsync(); await UpdateFileDateAsync(); } catch (SerializationException) { new MessageDialog("Unable to read " + excuseFile.Name).ShowAsync(); NewExcuse(); } finally { OnPropertyChanged("CurrentExcuse"); } } Adding NewExcuse() to the catch block clears the form if the Excuse constructor throws an exception. Calling NewExcuse() resets the Excuse object, but the page won't read the CurrentExcuse property if the PropertyChanged event doesn't fire. The finally block makes sure that the PropertyChanged event gets fired whether or not an exception was thrown.
```

<Parallel>
<template #en>

Always catch specific exceptions like SerializationException. You typically follow a catch statement with a specific kind of exception telling it what to catch. It's valid C# code to just have catch (Exception) and you can even leave the exception type out and just use catch. When you do that, it catches all exceptions, no matter what type of exception is thrown. But it's a really bad practice to have a catch-all exception handler like that. Your code should always catch as specific an exception as possible.

</template>
<template #vi>

Luôn bắt ngoại lệ cụ thể như SerializationException. Thường viết catch kèm loại cụ thể. catch (Exception) hay catch không tham số đều hợp lệ, bắt mọi lỗi — nhưng là thói quen rất tệ. Luôn bắt cụ thể nhất có thể.

</template>
</Parallel>

<figure id="fig-12-030" data-figs="12.30">
  <img src="/figs-vi/ch12/fig-12-030.jpg" alt="Fig. 12.30" />
  <figcaption><strong>Fig. 12.30</strong> Figure from Chapter 12: Exception handling — If you have code that ALWAYS should run, use a finally block<br><strong>Hình 12.30</strong> Hình từ Chương 12: Xử lý ngoại lệ — Có code LUÔN phải chạy thì dùng finally</figcaption>
</figure>

<Parallel>
<template #en>

- Update the ReadExcuseAsync() method with the code on the facing page. Then place a breakpoint on the opening bracket in the try block and debug the program. 1
- Run the program normally, and make sure that the Open button works when you load a working excuse file. The debugger should break at the breakpoint you set: 2
- Step through the rest of the method and make sure it runs the way you expect it to. It should finish the try block, skip over the catch block (because no exceptions were thrown), and then execute the finally block. 3
- Now try opening a malformed excuse file. The method should start executing the try block, and then jump to the catch block when it throws the exception. After it finishes all of the statements in the catch block, it'll execute the finally block. 4

</template>
<template #vi>

- Cập nhật ReadExcuseAsync() theo code trang đối diện, đặt breakpoint ở { try, debug. 1
- Chạy bình thường, mở tệp hợp lệ, Open phải chạy. Dừng ở breakpoint: 2
- Step tiếp, chạy đúng: xong try, bỏ catch (không lỗi), chạy finally. 3
- Mở tệp hỏng: vào try, nhảy catch khi ném lỗi, xong catch chạy finally. 4

</template>
</Parallel>

<figure id="fig-12-031" data-figs="12.31">
  <img src="/figs-vi/ch12/fig-12-031.jpg" alt="Fig. 12.31" />
  <figcaption><strong>Fig. 12.31</strong> Figure from Chapter 12: Exception handling — If you have code that ALWAYS should run, use a finally block<br><strong>Hình 12.31</strong> Hình từ Chương 12: Xử lý ngoại lệ — Có code LUÔN phải chạy thì dùng finally</figcaption>
</figure>

<Parallel>
<template #en>

Q: Back up a second. So every time my program runs into an exception, it's going to stop whatever it's doing unless I specifically write code to catch it. How is that a good thing?

A: One of the best things about exceptions is that they make it really obvious when you run into problems. Imagine how easy it could be in a complex application for you to lose track of all of the objects your program was working with. Exceptions call attention to your problems and help you root out their causes so that you always know that your program is doing what it's supposed to do.

Any time an exception occurs in your program, something you expected to happen didn't. Maybe an object reference wasn't pointing where you thought it was, or it was possible for a user to supply a value you hadn't considered, or a file you thought you'd be working with suddenly isn't available. If something like that happened and you didn't know it, it's likely that the output of your program would be wrong, and the behavior from that point on would be pretty different from what you expected when you wrote the program.

</template>
<template #vi>

Hỏi: Khoan, mỗi lỗi mình phải bắt thì chương trình mới không dừng? Sao đó là điều tốt?

Đ: Một điểm hay của ngoại lệ là làm lỗi lộ rõ. Trong ứng dụng phức tạp dễ mất dấu đối tượng đang dùng. Ngoại lệ gọi sự chú ý vào vấn đề, giúp truy căn nguyên để luôn biết app làm đúng.

Lỗi nghĩa là điều dự kiến không xảy ra: tham chiếu không trỏ chỗ nghĩ, người dùng nhập giá trị chưa lường, tệp đột nhiên mất. Nếu không biết, output sai, hành vi từ đó khác hẳn lúc viết.

</template>
</Parallel>

<Parallel>
<template #en>

Now imagine that you had no idea the error had occurred and your users started calling you up with incorrect data and telling you that your program was unstable. That's why it's a good thing that exceptions disrupt everything your program is doing. They force you to deal with the problem while it's still easy to find and fix.

Q: OK, so then what's the difference between a handled exception and an unhandled exception?

A: Whenever your program throws an exception, the runtime environment will search through your code looking for a catch block that handles it. If you've written one, the catch block will execute and do whatever you specified for that particular exception. Since you wrote a catch block to deal with that error up front, that exception is considered handled. If the runtime can't find a catch block to match the exception, it stops everything your program is doing and raises an error. That's an unhandled exception.

</template>
<template #vi>

Tưởng tượng không biết lỗi, người dùng gọi báo dữ liệu sai, app không ổn. Đó là lý do ngoại lệ ngắt mọi thứ là tốt: bắt bạn xử lý khi còn dễ tìm sửa.

Hỏi: Khác nhau giữa ngoại lệ đã xử lý và chưa xử lý?

Đ: Khi ném, runtime tìm catch phù hợp. Có thì catch chạy theo ý bạn — đó là đã xử lý. Không tìm được thì dừng mọi thứ báo lỗi — chưa xử lý.

</template>
</Parallel>

<Parallel>
<template #en>

Q: But isn't it easier to use a catch-all exception? Isn't it safer to write code that always catches every exception?

A: You should always do your best to avoid catching Exception, and instead catch specific exceptions. You know that old saying about how an ounce of prevention is better than a pound of cure? That's especially true in exception handling. Depending on catch-all exceptions is usually just a way to make up for bad programming. For example, you're often better off using File.Exists() to check for a file before you try to open it than catching a FileNotFoundException. While some exceptions are unavoidable, you'll find that a surprising number of them never have to be thrown in the first place.

</template>
<template #vi>

Hỏi: Dùng catch bắt hết không dễ hơn, an toàn hơn?

Đ: Luôn tránh catch Exception, bắt cụ thể. "Phòng bệnh hơn chữa bệnh" đúng đặc biệt ở đây. Dựa catch-all thường chỉ là bù cho code kém. Ví dụ dùng File.Exists() kiểm tra trước khi mở tốt hơn bắt FileNotFoundException. Một số lỗi tránh khỏi, nhưng nhiều lỗi không cần ném ngay từ đầu.

</template>
</Parallel>

<Parallel>
<template #en>

It's sometimes really useful to leave exceptions unhandled. Real-life programs have complex logic, and it's often difficult to recover correctly when something goes wrong, especially when a problem occurs very far down in the program. By only handling specific exceptions, avoiding catch-all exception handlers, and letting those exceptions bubble up to get caught on a top level, you end up with a more robust app because it will be immediately obvious if there's a problem.

A system that's designed to immediately report a failure (rather than slowly becoming unstable) is sometimes referred to as "fail-fast."

Q: What happens when you have a catch that doesn't specify a particular exception?

A: A catch block like that will catch any kind of exception the try block can throw.

</template>
<template #vi>

Có lúc để ngoại lệ chưa xử lý lại hữu ích. Chương trình thực tế logic phức tạp, khôi phục đúng khó, nhất là lỗi sâu. Chỉ bắt cụ thể, tránh catch-all, để lỗi nổi lên tới cấp cao bắt → app robust hơn vì lỗi lộ ngay.

Hệ báo lỗi ngay (thay vì âm thầm mất ổn định) gọi là "fail-fast".

Hỏi: Catch không chỉ định loại thì sao?

Đ: Catch ấy bắt mọi loại try có thể ném.

</template>
</Parallel>

<Parallel>
<template #en>

Q: If a catch block with no specified exception will catch anything, why would I ever want to specify an exception type?

A: Certain exceptions might require different actions to keep your program moving. Maybe an exception caused by dividing by zero might have a catch block where it goes back and sets properties to save some of the data you've been working with, while a null reference exception in the same block of code might require it to create new instances of an object.

Q: Does all error handling happen in a try/catch/finally sequence?

A: No. You can mix it up a bit. You could have multiple catch blocks if you wanted to deal with lots of different kinds of errors. You could also have no catch block at all. It's legal to have a try/finally block. That wouldn't handle any exceptions, but it would make sure that the code in the finally block ran even if you got stopped halfway through the try block. But we'll talk a lot more about that in a minute.... An unhandled exception means your program will run unpredictably. That's why the program stops whenever it runs into one.

</template>
<template #vi>

Hỏi: Đã bắt mọi thứ rồi, sao cần chỉ định loại?

Đ: Mỗi lỗi có thể cần hành động khác. Chia cho 0 thì quay lại đặt thuộc tính cứu dữ liệu, null reference thì tạo instance mới.

Hỏi: Xử lý lỗi đều nằm trong try/catch/finally à?

Đ: Không, phối hợp linh hoạt: nhiều catch cho nhiều lỗi, hoặc không catch — try/finally hợp lệ, không xử lý lỗi nhưng đảm bảo finally chạy dù try ngang dang. Sẽ nói kỹ sau.... Ngoại lệ chưa xử lý làm chương trình chạy không đoán trước, nên dừng ngay.

</template>
</Parallel>

<h2><span class="hh-en">Pool Puzzle</span> <span class="hh-vi">Câu đố hồ bơi (Pool Puzzle)</span></h2>

<Parallel>
<template #en>

Your job is to take code snippets from the pool and place them into the blank lines in the program. You can use the same snippet more than once, and you won't need to use all the snippets. Your goal is to make the program produce the output.

</template>
<template #vi>

Nhiệm vụ lấy mảnh code từ "hồ" điền dòng trống. Dùng mảnh nhiều lần được, không cần hết. Mục tiêu cho output đúng.

</template>
</Parallel>

<figure id="fig-12-032" data-figs="12.32">
  <img src="/figs-vi/ch12/fig-12-032.jpg" alt="Fig. 12.32" />
  <figcaption><strong>Fig. 12.32</strong> Figure from Chapter 12: Exception handling — Pool Puzzle<br><strong>Hình 12.32</strong> Hình từ Chương 12: Xử lý ngoại lệ — Câu đố hồ bơi (Pool Puzzle)</figcaption>
</figure>

<h2><span class="hh-en">Output: G'day Mate!</span> <span class="hh-vi">Kết quả: G'day Mate!</span></h2>

```
using System.IO; public static void Main() { Kangaroo joey = new Kangaroo(); int koala = joey.Wombat( joey.Wombat(joey.Wombat(1))); try { Console.WriteLine((15 / koala) + " eggs per pound"); } catch (___________________) { Console.WriteLine("G'Day Mate!"); } }
```

<figure id="fig-12-033" data-figs="12.33">
  <img src="/figs-vi/ch12/fig-12-033.jpg" alt="Fig. 12.33" />
  <figcaption><strong>Fig. 12.33</strong> Figure from Chapter 12: Exception handling — Output: G'day Mate!<br><strong>Hình 12.33</strong> Hình từ Chương 12: Xử lý ngoại lệ — Kết quả: G'day Mate!</figcaption>
</figure>

```
class Kangaroo { ___________ fs; int croc; int dingo = 0; public int Wombat(int wallaby) { _______ __; try { if (________ > 0) { __ = _____.OpenWrite("wobbiegong"); croc = 0; } else if (________ < 0) { croc = 3; } else { ___ = _____.OpenRead("wobbiegong"); croc = 1; } } catch (IOException) { croc = -3; } catch { croc = 4; } finally { if (______ > 2) { croc ___ dingo; } } ________ ______; } }
```

<Parallel>
<template #en>

The pool puzzles are getting harder, and the names are getting more obscure to give you fewer hints. You'll really need to work through the problem! Remember, the puzzles are optional, so don't worry if you need to move on and come back to this one…but if you really want to get this stuff into your brain, these puzzles will do the trick!

joey.Wombat() is called three times, and the third time it

</template>
<template #vi>

Pool Puzzle khó dần, tên tối nghĩa dần để ít gợi ý. Phải tự suy thật! Nhớ bài tập tùy chọn, bỏ qua rồi quay lại cũng được… nhưng muốn thấm thì làm nhé! / joey.Wombat() gọi ba lần, lần ba nó

</template>
</Parallel>

<figure id="fig-12-034" data-figs="12.34">
  <img src="/figs-vi/ch12/fig-12-034.jpg" alt="Fig. 12.34" />
  <figcaption><strong>Fig. 12.34</strong> Figure from Chapter 12: Exception handling — Output: G'day Mate!<br><strong>Hình 12.34</strong> Hình từ Chương 12: Xử lý ngoại lệ — Kết quả: G'day Mate!</figcaption>
</figure>

```
public static void Main() { Kangaroo joey = new Kangaroo(); int koala = joey.Wombat(joey.Wombat(joey.Wombat(1))); try { Console.WriteLine((15 / koala) + " eggs per pound"); } catch (DivideByZeroException) { Console.WriteLine("G'Day Mate!"); } } class Kangaroo { FileStream fs; int croc; int dingo = 0; public int Wombat(int wallaby) { dingo ++; try { if (wallaby > 0) { fs = File.OpenWrite("wobbiegong"); croc = 0; } else if (wallaby < 0) { croc = 3; } else { fs = File.OpenRead("wobbiegong"); croc = 1; } } catch (IOException) { croc = -3; } catch { croc = 4; } finally { if (dingo > 2) { croc -= dingo; } } return croc; } } Pool Puzzle Solution This catch block only catches exceptions where the code divides by zero. The clue that this is a FileStream is that it has an OpenRead() method and throws an IOException. You already know that you always have to close files when you're done with them. If you don't, the file will be locked open, and if you try to open it again it'll throw an IOException. This code opens a file called "wobbiegong" and keeps it open the first time it's called. Later on, it opens the file again. But it never closed the file, which causes it to throw an IOException. returns zero. That causes the WriteLine() to throw a DivideByZeroException. Remember, you should avoid catchall exceptions in your code. But you should also avoid other things we do to make puzzles more interesting, like using obfuscated variable names.
```

<figure id="fig-12-035" data-figs="12.35">
  <img src="/figs-vi/ch12/fig-12-035.jpg" alt="Fig. 12.35" />
  <figcaption><strong>Fig. 12.35</strong> Figure from Chapter 12: Exception handling — Output: G'day Mate!<br><strong>Hình 12.35</strong> Hình từ Chương 12: Xử lý ngoại lệ — Kết quả: G'day Mate!</figcaption>
</figure>

<h2><span class="hh-en">Use more than one catch block to handle multiple types of exceptions</span> <span class="hh-vi">Dùng nhiều catch cho nhiều loại ngoại lệ</span></h2>

<Parallel>
<template #en>

You know that you can catch a specific type of exception…but what if you write code where more than one problem can occur? In these cases, you may want to write code that handles each different type of exception. That's where using more than one catch block comes in. Here's an example from the code in the beehive nectar processing plant. You can see how it catches several kinds of exceptions. In some cases it uses properties in the Exception object. It's pretty common to use the Message property, which usually contains a description of the exception that was thrown. You can also call throw; to rethrow the exception, so it can be handled further up the call stack.

You can also call the exception's ToString() method to get a lot of the pertinent data into a dialog.

</template>
<template #vi>

Bắt được loại cụ thể rồi… nhưng code có nhiều lỗi cùng xảy ra thì sao? Viết xử lý từng loại — dùng nhiều catch. Ví dụ từ nhà máy chiết mật ong, bắt vài loại, dùng thuộc tính Exception, thường Message chứa mô tả. Có thể throw; để ném lại cho cấp trên xử lý. / Gọi ToString() của ngoại lệ đưa nhiều dữ liệu vào hộp thoại.

</template>
</Parallel>

```
public void ProcessNectar(NectarVat vat, Bee worker, HiveLog log) { try { NectarUnit[] units = worker.EmptyVat(vat); for (int count = 0; count < worker.UnitsExpected, count++) { stream hiveLogFile = log.OpenLogFile(); worker.AddLogEntry(hiveLogFile); } } catch (VatEmptyException) { vat.Emptied = true; } catch (HiveLogException ex) { throw; } catch (IOException ex) { worker.AlertQueen("An unspecified file error happened: " + "Message: " + ex.Message + "\r\n" + "Stack trace: " + ex.StackTrace + "\r\n" + "Data: " + ex.Data + "\r\n"); } finally { vat.Seal(); worker.FinishedJob(); } } When you have several catch blocks, they're examined in order. In this code, first it checks for a VatEmptyException and then a HiveLogException. The last catch block catches IOException. That's the base class for several different file exceptions, including FileNotFoundException and EndOfStreamException. This statement uses three properties in the Exception object: Message, which has the message you'd normally see in the exception window in the IDE ("Attempted to divide by zero"); StackTrace, which gives you a summary of the call stack; and Data, which sometimes contains pertinent data that's associated with the exception. This catch block assigns the exception to the variable ex, which it can use to get information from the Exception object. If you won't use the Exception object, there's no need to declare it. It's fine for two blocks to use the same name ("ex") for the Exception. Sometimes you want to bubble an exception up to the method that called this one by using throw; to rethrow the exception.
```

<h2><span class="hh-en">One class throws an exception that a method in another class can catch</span> <span class="hh-vi">Lớp này ném ngoại lệ, phương thức lớp khác bắt</span></h2>

<figure id="fig-12-036" data-figs="12.36">
  <img src="/figs-vi/ch12/fig-12-036.jpg" alt="Fig. 12.36" />
  <figcaption><strong>Fig. 12.36</strong> Figure from Chapter 12: Exception handling — One class throws an exception that a method in another class can catch<br><strong>Hình 12.36</strong> Hình từ Chương 12: Xử lý ngoại lệ — Lớp này ném ngoại lệ, phương thức lớp khác bắt</figcaption>
</figure>

<h2><span class="hh-en">Bees need an OutOfHoney exception</span> <span class="hh-vi">Ong cần ngoại lệ OutOfHoney</span></h2>

<Parallel>
<template #en>

Your classes can throw their own exceptions. For example, if you get a null parameter in a method that was expecting a value, it's pretty common to throw the same exception that a .NET method would: Your methods can throw this exception if they get throw new ArgumentException(); invalid or unexpected values in their parameters.

But sometimes you want your program to throw an exception because of a special condition that could happen when it runs. The bees we created in the hive, for example, consume honey at a different rate depending on their weight. If there's no honey left to consume, it makes sense to have the hive throw an exception. You can create a custom exception to deal with that specific error condition just by creating your own class that inherits from Exception and then throwing the exception whenever you encounter a specific error.

Exception Message StackTrace GetBaseException() ToString() your Exception Message StackTrace GetBaseException() ToString()

</template>
<template #vi>

Lớp tự ném ngoại lệ. Ví dụ nhận null tham số thì ném giống .NET:

throw new ArgumentException();

Phương thức ném khi tham số sai hoặc bất ngờ.

Nhưng có lúc cần ném vì điều kiện đặc biệt lúc chạy. Ong trong tổ tiêu mật theo cân nặng; hết mật thì tổ nên ném lỗi. Tạo ngoại lệ tùy chỉnh bằng lớp kế thừa Exception rồi ném.

Exception Message StackTrace GetBaseException() ToString()

</template>
</Parallel>

<figure id="fig-12-037" data-figs="12.37">
  <img src="/figs-vi/ch12/fig-12-037.jpg" alt="Fig. 12.37" />
  <figcaption><strong>Fig. 12.37</strong> Figure from Chapter 12: Exception handling — Bees need an OutOfHoney exception<br><strong>Hình 12.37</strong> Hình từ Chương 12: Xử lý ngoại lệ — Ong cần ngoại lệ OutOfHoney</figcaption>
</figure>

```
class OutOfHoneyException : System.Exception { public OutOfHoneyException(string message) : base(message) { } } class HoneyDeliverySystem { ... public void FeedHoneyToEggs() { if (honeyLevel == 0) { throw new OutOfHoneyException("The hive is out of honey."); } else { foreach (Egg egg in Eggs) { ... } public partial class Form1 : Form { ... private void consumeHoney_Click(object sender, EventArgs e) { HoneyDeliverySystem delivery = new HoneyDeliverySystem(); try { delivery.FeedHoneyToEggs() } catch (OutOfHoneyException ex){ MessageBox.Show(ex.Message, "Warning: Resetting Hive"); Hive.Reset(); } } } You can catch a custom exception by name just like any other exception, and do whatever you need to do to handle it. This throws a new instance of the exception object. You need to create a class for your exception and make sure that it inherits from System.Exception. Notice how we're overloading the constructor so we can pass an exception message. In this case, if the hive is out of honey none If there's honey in the hive, the exception will never get thrown and this code will run.
```

<figure id="fig-12-038" data-figs="12.38">
  <img src="/figs-vi/ch12/fig-12-038.jpg" alt="Fig. 12.38" />
  <figcaption><strong>Fig. 12.38</strong> Figure from Chapter 12: Exception handling — Bees need an OutOfHoney exception<br><strong>Hình 12.38</strong> Hình từ Chương 12: Xử lý ngoại lệ — Ong cần ngoại lệ OutOfHoney</figcaption>
</figure>

<Parallel>
<template #en>

of the bees can work, so the simulator can't continue. The only way to keep the program working once the hive runs out of honey is to reset it, and we can do that by putting the code to reset it in the catch block.

</template>
<template #vi>

của ong không làm được, simulator không tiếp tục. Cách duy nhất là reset tổ, đặt code reset trong catch.

</template>
</Parallel>

<figure id="fig-12-039" data-figs="12.39">
  <img src="/figs-vi/ch12/fig-12-039.jpg" alt="Fig. 12.39" />
  <figcaption><strong>Fig. 12.39</strong> Figure from Chapter 12: Exception handling — Bees need an OutOfHoney exception<br><strong>Hình 12.39</strong> Hình từ Chương 12: Xử lý ngoại lệ — Ong cần ngoại lệ OutOfHoney</figcaption>
</figure>

<figure id="fig-12-040" data-figs="12.40">
  <img src="/figs-vi/ch12/fig-12-040.jpg" alt="Fig. 12.40" />
  <figcaption><strong>Fig. 12.40</strong> Figure from Chapter 12: Exception handling — Bees need an OutOfHoney exception<br><strong>Hình 12.40</strong> Hình từ Chương 12: Xử lý ngoại lệ — Ong cần ngoại lệ OutOfHoney</figcaption>
</figure>

<figure id="fig-12-041" data-figs="12.41">
  <img src="/figs-vi/ch12/fig-12-041.jpg" alt="Fig. 12.41" />
  <figcaption><strong>Fig. 12.41</strong> Figure from Chapter 12: Exception handling — Bees need an OutOfHoney exception<br><strong>Hình 12.41</strong> Hình từ Chương 12: Xử lý ngoại lệ — Ong cần ngoại lệ OutOfHoney</figcaption>
</figure>

<Parallel>
<template #en>

- ¢ ¢ Any statement can throw an exception if something fails at runtime.
- ¢ ¢ Use a try/catch block to handle exceptions. Unhandled exceptions will cause your program to stop execution and pop up an error window.
- ¢ ¢ Any exception in the block of code after the try statement will cause the program's execution to immediately jump to the first statement in the block of code after catch.
- ¢ ¢ The Exception object gives you information about the exception that was caught. If you specify an Exception variable in your catch statement, that variable will contain information about any exception thrown in the try block:
- ¢ ¢ There are many different kinds of exceptions that you can catch. Each has its own object that inherits from Exception. Really try to avoid just catching Exception-catch specific exceptions instead.

</template>
<template #vi>

- ¢ ¢ Mọi lệnh có thể ném lỗi nếu hỏng lúc chạy.
- ¢ ¢ Dùng try/catch. Chưa xử lý thì dừng, bật cửa sổ lỗi.
- ¢ ¢ Lỗi bất kỳ trong khối sau try nhảy ngay tới lệnh đầu sau catch.
- ¢ ¢ Đối tượng Exception đưa thông tin. Khai báo biến Exception trong catch chứa thông tin lỗi:
- ¢ ¢ Nhiều loại để bắt, mỗi loại kế thừa Exception. Tránh bắt chung Exception, hãy bắt cụ thể.

</template>
</Parallel>

<Parallel>
<template #en>

- ¢ ¢ Each try can have more than one catch:
- ¢ ¢ Your code can throw an exception using throw: throw new Exception("Exception message");
- ¢ ¢ Your code can also rethrow an exception using throw; but this only works inside of a catch block. Rethrowing an exception preserves the call stack.
- ¢ ¢ You can create a custom exception by inheriting from the Exception base class.
- ¢ ¢ Most of the time, you only need to throw exceptions that are built into .NET, like ArgumentException. The reason you use different kinds of exceptions is so that you can give more information to your users. Popping up a window with the text "An unknown error has occurred" is not nearly as useful as an error message that says "The excuse folder is empty. Please select a different folder if you want to read excuses."

</template>
<template #vi>

- ¢ ¢ Mỗi try có nhiều catch:
- ¢ ¢ Tự ném: throw new Exception("Exception message");
- ¢ ¢ Ném lại bằng throw; chỉ trong catch, giữ nguyên call stack.
- ¢ ¢ Tạo ngoại lệ tùy chỉnh bằng kế thừa Exception.
- ¢ ¢ Hầu hết dùng ngoại lệ dựng sẵn như ArgumentException. Dùng nhiều loại để đưa thông tin rõ cho người dùng. Bật "An unknown error has occurred" chẳng hữu ích bằng "Thư mục lý do trống. Hãy chọn thư mục khác."

</template>
</Parallel>

```
try { // statements that might // throw exceptions } catch (IOException ex) { // if an exception is thrown, // ex has information about it }
```

```
try { ... } catch (NullReferenceException ex) { // these statements will run if a // NullReferenceException is thrown } catch (OverflowException ex) { ... } catch (FileNotFoundException) { ... } catch (ArgumentException) { ... }
```

```
class CustomException : Exception { }
```

<h2><span class="hh-en">An easy way to avoid a lot of problems: using gives you try and finally for free</span> <span class="hh-vi">Cách dễ tránh nhiều lỗi: using cho bạn try/finally miễn phí</span></h2>

<Parallel>
<template #en>

Remember, when you declare a reference in a "using" statement, its Dispose() method is automatically called at the end of the block.

</template>
<template #vi>

Nhớ khi khai báo tham chiếu trong "using", Dispose() tự gọi cuối khối.

</template>
</Parallel>

```
YourClass c = new YourClass(); try { // code } finally { c.Dispose(); } When you use a using statement, you're taking advantage of finally to make sure its Dispose() method is always called.
```

<Parallel>
<template #en>

You already know that using is an easy way to make sure that your files always get closed. But what you didn't know is that it's really just a C# shortcut for try and finally!

</template>
<template #vi>

Bạn biết using dễ đóng tệp. Điều chưa biết: nó thực ra là lối tắt C# cho try/finally!

</template>
</Parallel>

```
using (YourClass c = new YourClass() ) { // code } is like this
```

<h2><span class="hh-en">Exception avoidance: implement IDisposable to do your own cleanup</span> <span class="hh-vi">Tránh ngoại lệ: triển khai IDisposable tự dọn dẹp</span></h2>

<figure id="fig-12-042" data-figs="12.42">
  <img src="/figs-vi/ch12/fig-12-042.jpg" alt="Fig. 12.42" />
  <figcaption><strong>Fig. 12.42</strong> Figure from Chapter 12: Exception handling — Exception avoidance: implement IDisposable to do your own cleanup<br><strong>Hình 12.42</strong> Hình từ Chương 12: Xử lý ngoại lệ — Tránh ngoại lệ: triển khai IDisposable tự dọn dẹp</figcaption>
</figure>

<Parallel>
<template #en>

Streams are great, because they already have code written to close themselves when the object is disposed. But what if you have your own custom object, and it always needs to do something when it's disposed of ? Wouldn't it be great if you could write your own code that got run if your object was used in a using statement?

C# lets you do just that with the IDisposable interface. Implement IDisposable, and write your cleanup code in the Dispose() method, like this: it in the Dispose() method.

IDisposable is a really effective way to avoid common exceptions and problems. Make sure you use using statements any time you're working with any class that implements it.

You can only use a class in a using statement if it implements IDisposable; otherwise, your program won't compile.

</template>
<template #vi>

Luồng hay vì có sẵn code tự đóng khi Dispose. Nhưng đối tượng tự tạo cần dọn dẹp thì sao? Viết được code chạy khi dùng trong using không?

C# cho phép qua IDisposable: triển khai, viết code dọn trong Dispose():

Đặt trong Dispose().

IDisposable tránh nhiều lỗi. Luôn dùng using với lớp triển khai nó.

Chỉ dùng được using nếu lớp triển khai IDisposable, nếu không không biên dịch.

</template>
</Parallel>

```
class Nectar : IDisposable { private double amount; private BeeHive hive; private Stream hiveLog; public Nectar(double amount, BeeHive hive, Stream hiveLog) { this.amount = amount; this.hive = hive; this.hiveLog = hiveLog; } public void Dispose() { if (amount > 0) { hive.Add(amount); hive.WriteLog(hiveLog, amount + " mg nectar added to the hive"); amount = 0; } } } The IDisposable interface only has one member: the Dispose() method. Whatever you put in this method will get executed at the end of the using statement…or whenever Dispose() is called manually. Your object must implement IDisposable if you want to use your object within a using statement. This particular code empties any remaining nectar into the hive and logs a message. It's important, and must happen, so we put This Dispose() method was written so it could be called many times, not just once. One of the guidelines for implementing IDispose is that your Dispose() method can be called multiple times without side effects. Can you think of why that's an important guideline?
```

<Parallel>
<template #en>

We can use multiple using statements now. First, let's use a built-in object, Stream, which implements IDisposable. Then, we'll work with our updated Nectar object, which also implements IDisposable:

You'll see nested using statements like this when you need to declare two IDisposable references in the same block of code.

</template>
<template #vi>

Dùng nhiều using: trước dùng Stream dựng sẵn (IDisposable), rồi Nectar cập nhật cũng IDisposable:

Thấy using lồng nhau khi cần khai báo hai tham chiếu IDisposable cùng khối.

</template>
</Parallel>

```
using (Stream log = new File.OpenWrite("log.txt")) using (Nectar nectar = new Nectar(16.3, hive, log)) { Bee.FlyTo(flower); Bee.Harvest(nectar); Bee.FlyTo(hive); } The Nectar object uses the log stream, which will close automatically at the end of the outer using statement. Then the Bee object uses the Nectar object, which will add its nectar to the hive automatically at the end of the inner using statement.
```

<h2><span class="hh-en">Q: Is it possible to use an object with a using statement if it doesn't implement IDisposable?</span> <span class="hh-vi">Hỏi: Dùng using với đối tượng không triển khai IDisposable được không?</span></h2>

<Parallel>
<template #en>

A: No, you can only create objects that implement IDisposable with using statements, because they're tailor-made for each other. Adding a using statement is just like creating a new instance of a class, except that it always calls its Dispose() method at the end of the block. That's why the class must implement the IDisposable interface.

</template>
<template #vi>

Đ: Không, chỉ tạo được đối tượng triển khai IDisposable với using, vì hai bên hợp nhau. Thêm using như new instance, nhưng luôn gọi Dispose() cuối khối. Nên lớp phải triển khai IDisposable.

</template>
</Parallel>

<h2><span class="hh-en">Q: Can you put any statement inside a using block?</span> <span class="hh-vi">Hỏi: Đặt lệnh bất kỳ trong using được không?</span></h2>

<Parallel>
<template #en>

A: Definitely. The whole idea with using is that it helps you make sure that every object you create with it is disposed. But what you do with those objects is entirely up to you. In fact, you can create an object with a using statement and never even use it inside the block. But that would be pretty useless, so we don't recommend doing that.

</template>
<template #vi>

Đ: Chắc chắn. Ý tưởng using là đảm bảo mọi đối tượng tạo ra được dispose. Việc làm gì với chúng hoàn toàn tùy bạn. Thậm chí tạo mà không dùng trong khối cũng được, nhưng vô nghĩa nên không khuyến.

</template>
</Parallel>

<figure id="fig-12-043" data-figs="12.43">
  <img src="/figs-vi/ch12/fig-12-043.jpg" alt="Fig. 12.43" />
  <figcaption><strong>Fig. 12.43</strong> Figure from Chapter 12: Exception handling — Q: Can you put any statement inside a using block?<br><strong>Hình 12.43</strong> Hình từ Chương 12: Xử lý ngoại lệ — Hỏi: Đặt lệnh bất kỳ trong using được không?</figcaption>
</figure>

<h2><span class="hh-en">Q: Can you call Dispose() outside of a using statement?</span> <span class="hh-vi">Hỏi: Gọi Dispose() ngoài using được không?</span></h2>

<Parallel>
<template #en>

A: Yes. You don't ever actually need to use a using statement. You can call Dispose() yourself when you're done with the object. Or you can do whatever cleanup is necessary-like calling a stream's Close() method manually. But if you use a using statement, it'll make your code easier to understand and prevent problems that happen if you don't dispose of your objects.

</template>
<template #vi>

Đ: Có. Chẳng bao giờ bắt buộc using. Tự gọi Dispose() khi xong, hoặc dọn kiểu gọi Close() của luồng. Nhưng using làm code dễ hiểu và ngừa lỗi quên dispose.

</template>
</Parallel>

<h2><span class="hh-en">Q: You mentioned a "try/ finally" block. Does that mean it's OK to have a try and finally without a catch?</span> <span class="hh-vi">Hỏi: Có try/finally không catch được không?</span></h2>

<Parallel>
<template #en>

A: Yes! You can definitely have a try block without a catch, and just a finally. It looks like this:

</template>
<template #vi>

Đ: Có! Có try không catch, chỉ finally:

</template>
</Parallel>

```
try { DoSomethingRisky(); SomethingElseRisky(); } finally { AlwaysExecuteThis(); }
```

<Parallel>
<template #en>

If DoSomethingRisky() throws an exception, then the finally block will immediately run.

</template>
<template #vi>

Nếu DoSomethingRisky() ném lỗi, finally lập tức chạy.

</template>
</Parallel>

<h2><span class="hh-en">Q: Does Dispose() only work with files and streams?</span> <span class="hh-vi">Hỏi: Dispose() chỉ làm với tệp và luồng à?</span></h2>

<Parallel>
<template #en>

A: No, there are a lot of classes that implement IDisposable, and when you're using one you should always use a using statement. (You'll see some of them in the next few chapters.) And if you write a class that has to be disposed of in a certain way, then you can implement IDisposable, too.

</template>
<template #vi>

Đ: Không, nhiều lớp triển khai IDisposable, dùng nên luôn using (mấy chương tới gặp thêm). Nếu tự viết lớp cần dọn dẹp, triển khai IDisposable.

</template>
</Parallel>

<figure id="fig-12-044" data-figs="12.44">
  <img src="/figs-vi/ch12/fig-12-044.jpg" alt="Fig. 12.44" />
  <figcaption><strong>Fig. 12.44</strong> Figure from Chapter 12: Exception handling — Q: Does Dispose() only work with files and streams?<br><strong>Hình 12.44</strong> Hình từ Chương 12: Xử lý ngoại lệ — Hỏi: Dispose() chỉ làm với tệp và luồng à?</figcaption>
</figure>

<h2><span class="hh-en">You want to know what type of exception is thrown, so you can handle that exception.</span> <span class="hh-vi">Bạn cần biết loại ngoại lệ để xử lý.</span></h2>

<Parallel>
<template #en>

There's more to exception handling than just printing out a generic error message. For instance, in the excuse finder, if we know we've got a FileNotFoundException, we might print an error that suggested where the right files should be located. If we have an exception related to databases, we might send an email to the database administrator. All that depends on you catching specific exception types.

This is why there are so many classes that inherit from Exception, and why you may even want to write your own classes to inherit from Exception.

</template>
<template #vi>

Xử lý ngoại lệ hơn là in thông báo chung. Ví dụ biết FileNotFoundException thì in gợi ý nơi tìm tệp; lỗi cơ sở dữ liệu thì email quản trị. Tùy bắt loại cụ thể.

Đó là lý do có nhiều lớp kế thừa Exception, và có khi tự viết lớp kế thừa Exception.

</template>
</Parallel>

<h2><span class="hh-en">The worst catch block EVER: catch-all plus comments</span> <span class="hh-vi">Catch tệ nhất từng có: bắt hết + comment</span></h2>

<Parallel>
<template #en>

A catch block will let your program keep running if you want. An exception gets thrown, you catch the exception, and instead of shutting down and giving an error message, you keep going. But sometimes, that's not such a good thing.

Take a look at this Calculator class, which seems to be acting funny all the time. What's going on?

</template>
<template #vi>

Catch cho app chạy tiếp nếu muốn. Ném, bắt, thay vì tắt báo lỗi thì tiếp tục. Nhưng có lúc không nên.

Xem lớp Calculator này cứ hành xử lạ. Chuyện gì?

</template>
</Parallel>

```
class Calculator { ... public void Divide(int dividend, int divisor) { try { this.quotient = dividend / divisor; } catch { // Note from Jim: we need to figure out a way to prevent // people from entering in zero in a division problem. } } } Here's the problem. If divisor is zero, this will create a DivdeByZeroException. But there's a catch block. So why are we still getting errors? The programmer thought that he
```

<h2><span class="hh-en">You should handle your exceptions, not bury them</span> <span class="hh-vi">Hãy xử lý ngoại lệ, đừng chôn chúng</span></h2>

<Parallel>
<template #en>

Just because you can keep your program running doesn't mean you've handled your exceptions. In the code above, the calculator won't crash…at least, not in the Divide() method. But what if some other code calls that method, and tries to print the results? If the divisor was zero, then the method probably returned an incorrect (and unexpected) value.

Instead of just adding a comment and burying the exception, you need to handle the exception. And if you're not able to handle the problem, don't leave empty or commented catch blocks! That just makes it harder for someone else to track down what's going on. It's better to let the program continue to throw exceptions, because then it's easy to figure out what's going wrong.

</template>
<template #vi>

Giữ app chạy được không có nghĩa đã xử lý lỗi. Calculator trên không sập… ít nhất không trong Divide(). Nhưng code khác gọi rồi in kết quả thì sao? Nếu chia cho 0, phương thức trả giá trị sai (bất ngờ).

Thay vì comment rồi chôn lỗi, phải xử lý. Nếu không xử lý được, đừng để catch rỗng hay chỉ comment! Chỉ làm khó người sau lần bug. Để lỗi ném tiếp còn dễ tìm hơn.

</template>
</Parallel>

<figure id="fig-12-045" data-figs="12.45">
  <img src="/figs-vi/ch12/fig-12-045.jpg" alt="Fig. 12.45" />
  <figcaption><strong>Fig. 12.45</strong> Figure from Chapter 12: Exception handling — You should handle your exceptions, not bury them<br><strong>Hình 12.45</strong> Hình từ Chương 12: Xử lý ngoại lệ — Hãy xử lý ngoại lệ, đừng chôn chúng</figcaption>
</figure>

<figure id="fig-12-046" data-figs="12.46">
  <img src="/figs-vi/ch12/fig-12-046.jpg" alt="Fig. 12.46" />
  <figcaption><strong>Fig. 12.46</strong> Figure from Chapter 12: Exception handling — You should handle your exceptions, not bury them<br><strong>Hình 12.46</strong> Hình từ Chương 12: Xử lý ngoại lệ — Hãy xử lý ngoại lệ, đừng chôn chúng</figcaption>
</figure>

<Parallel>
<template #en>

could bury his exceptions by using an empty catch block, but he just caused a headache for whoever had to track down problems with it later.

Remember, when your code doesn't handle an exception, the exception bubbles up the call stack. Letting an exception bubble up is a perfectly valid way of dealing with an exception, and in some cases it makes more sense to do that than to use a try/catch block to handle the exception.

</template>
<template #vi>

có thể chôn lỗi bằng catch rỗng, nhưng gây đau đầu cho người lần bug sau. / Nhớ khi không xử lý, lỗi nổi lên call stack. Để nổi lên cũng là cách hợp lệ, có khi hay hơn try/catch.

</template>
</Parallel>

<h2><span class="hh-en">Temporary solutions are OK (temporarily)</span> <span class="hh-vi">Giải pháp tạm cũng được (tạm thời thôi)</span></h2>

<Parallel>
<template #en>

Sometimes you find a problem, and know it's a problem, but aren't sure what to do about it. In these cases, you might want to log the problem and note what's going on. That's not as good as handling the exception, but it's better than doing nothing.

Here's a temporary solution to the calculator:

</template>
<template #vi>

Có lúc phát hiện lỗi, biết là lỗi, nhưng chưa biết xử lý sao. Ghi log lại, ghi chú tình huống — không bằng xử lý, nhưng hơn là bỏ mặc.

Giải pháp tạm cho Calculator:

</template>
</Parallel>

<figure id="fig-12-047" data-figs="12.47">
  <img src="/figs-vi/ch12/fig-12-047.jpg" alt="Fig. 12.47" />
  <figcaption><strong>Fig. 12.47</strong> Figure from Chapter 12: Exception handling — Temporary solutions are OK (temporarily)<br><strong>Hình 12.47</strong> Hình từ Chương 12: Xử lý ngoại lệ — Giải pháp tạm cũng được (tạm thời thôi)</figcaption>
</figure>

<Parallel>
<template #en>

Take a minute and think about this catch block. What happens if the StreamWriter can't write to the C:\Logs\ folder? You can nest another try/catch block inside it to make it less risky. Can you think of a better way to do this?

</template>
<template #vi>

Dành chút nghĩ catch này. Nếu StreamWriter không ghi được vào C:\Logs\ thì sao? Lồng try/catch trong đó bớt rủi ro. Nghĩ cách tốt hơn?

</template>
</Parallel>

```
class Calculator { ... public void Divide(int dividend, int divisor) { try { this.quotient = dividend / divisor; } catch (Exception ex) { using (StreamWriter sw = new StreamWriter(@"C:\Logs\errors.txt"); sw.WriteLine(ex.getMessage()); }; } } } I get it. It's sort of like using exception handling to place a marker in the problem area. This still needs to be fixed, but short-term, this makes it clear where the problem occurred. Still, wouldn't it be better to figure out why your Divide method is being called with a zero divisor in the first place?
```

<figure id="fig-12-048" data-figs="12.48">
  <img src="/figs-vi/ch12/fig-12-048.jpg" alt="Fig. 12.48" />
  <figcaption><strong>Fig. 12.48</strong> Figure from Chapter 12: Exception handling — Temporary solutions are OK (temporarily)<br><strong>Hình 12.48</strong> Hình từ Chương 12: Xử lý ngoại lệ — Giải pháp tạm cũng được (tạm thời thôi)</figcaption>
</figure>

<h2><span class="hh-en">Handling exceptions doesn't always mean the same thing as FIXING exceptions.</span> <span class="hh-vi">Xử lý ngoại lệ không lúc nào cũng là SỬA ngoại lệ.</span></h2>

<Parallel>
<template #en>

It's never good to have your program bomb out. But it's way worse to have no idea why it's crashing or what it's doing to users' data. That's why you need to be sure that you're always dealing with the errors you can predict and logging the ones you can't. But while logs can be useful for tracking down problems, preventing those problems in the first place is a better, more permanent solution.

Or anything else that implements IDisposable.

</template>
<template #vi>

App sập không bao giờ tốt. Nhưng không biết tại sao sập hay đang làm gì dữ liệu người dùng còn tệ hơn. Nên xử lý lỗi đoán trước, ghi log lỗi không đoán được. Log hữu ích lần lỗi, nhưng phòng ngừa từ đầu là lời giải bền vững hơn.

Hoặc bất kỳ gì triển khai IDisposable.

</template>
</Parallel>

<figure id="fig-12-049" data-figs="12.49">
  <img src="/figs-vi/ch12/fig-12-049.jpg" alt="Fig. 12.49" />
  <figcaption><strong>Fig. 12.49</strong> Figure from Chapter 12: Exception handling — Handling exceptions doesn't always mean the same thing as FIXING exceptions.<br><strong>Hình 12.49</strong> Hình từ Chương 12: Xử lý ngoại lệ — Xử lý ngoại lệ không lúc nào cũng là SỬA ngoại lệ.</figcaption>
</figure>

<h2><span class="hh-en">Across</span> <span class="hh-vi">Ngang</span></h2>

<Parallel>
<template #en>

5. The base class that DivideByZeroException and FormatException inherit from 8. An \_\_\_\_\_\_\_\_\_\_\_\_exception happens when you try to cast a value to a variable that can't hold it 10. If the next statement is a method, "Step \_\_\_\_\_" tells the debugger to execute all the statements in the method and break immediately afterward 12. If you \_\_\_\_ your exceptions, it can make them hard to track down 13. This method is always called at the end of a using block 14. The field in the Exception object that contains a string with a description 15. One try block can have multiple \_\_\_\_\_\_\_ blocks 17. The \_\_\_\_\_\_\_\_ block contains any statements that absolutely must be run after an exception is handled 18. An \_\_\_\_\_\_\_\_\_\_exception means you tried to cram a number that was too big into a variable that couldn't hold it

</template>
<template #vi>

5. Lớp cơ sở DivideByZeroException và FormatException kế thừa 8. Ngoại lệ ____________ xảy ra khi ép giá trị vào biến không chứa được 10. Nếu lệnh kế là phương thức, "Step _____" bảo debugger chạy hết lệnh trong phương thức rồi dừng ngay sau 12. Nếu ____ ngoại lệ, khó lần 13. Phương thức luôn gọi cuối khối using 14. Trường trong Exception chứa chuỗi mô tả 15. Một try có nhiều _______ 17. Khối ________ chứa lệnh bắt buộc chạy sau khi xử lý lỗi 18. Ngoại lệ __________ là nhét số quá lớn vào biến không chứa được

</template>
</Parallel>

<figure id="fig-12-050" data-figs="12.50">
  <img src="/figs-vi/ch12/fig-12-050.jpg" alt="Fig. 12.50" />
  <figcaption><strong>Fig. 12.50</strong> Figure from Chapter 12: Exception handling — Across<br><strong>Hình 12.50</strong> Hình từ Chương 12: Xử lý ngoại lệ — Ngang</figcaption>
</figure>

<figure id="fig-12-051" data-figs="12.51">
  <img src="/figs-vi/ch12/fig-12-051.jpg" alt="Fig. 12.51" />
  <figcaption><strong>Fig. 12.51</strong> Figure from Chapter 12: Exception handling — Across<br><strong>Hình 12.51</strong> Hình từ Chương 12: Xử lý ngoại lệ — Ngang</figcaption>
</figure>

<h2><span class="hh-en">Down</span> <span class="hh-vi">Dọc</span></h2>

<Parallel>
<template #en>

1. The window in the IDE that you can use to check your variables' values 2. You'll get an exception if you try to divide by this 3. Toggle this if you want the debugger to stop execution when it hits a specific line of code 4. "Step \_\_\_\_" tells the debugger to execute the rest of the statements in the current method and then break 6. What a reference contains if it doesn't point to anything 7. You can only declare a variable with a using statement if it implements this interface 9. When a statement has a problem, it \_\_\_\_\_\_\_\_ an exception 11. A program that handles errors well 16. If the next statement is a method, "Step \_\_\_\_\_" tells the debugger to execute the first statement in that method

</template>
<template #vi>

1. Cửa sổ IDE xem giá trị biến 2. Chia cho cái này thì ném lỗi 3. Bật cái này để debugger dừng tại dòng cụ thể 4. "Step ____" chạy nốt lệnh trong phương thức hiện tại rồi dừng 6. Tham chiếu chứa gì nếu không trỏ đâu 7. Khai báo biến với using chỉ nếu triển khai giao diện này 9. Lệnh có lỗi thì ________ ngoại lệ 11. Chương trình xử lý lỗi tốt 16. Nếu lệnh kế là phương thức, "Step _____" chạy lệnh đầu trong phương thức

</template>
</Parallel>

<figure id="fig-12-052" data-figs="12.52">
  <img src="/figs-vi/ch12/fig-12-052.jpg" alt="Fig. 12.52" />
  <figcaption><strong>Fig. 12.52</strong> Figure from Chapter 12: Exception handling — Down<br><strong>Hình 12.52</strong> Hình từ Chương 12: Xử lý ngoại lệ — Dọc</figcaption>
</figure>

<h2><span class="hh-en">Exceptioncross Solution</span> <span class="hh-vi">Đáp án Exceptioncross</span></h2>

<figure id="fig-12-053" data-figs="12.53">
  <img src="/figs-vi/ch12/fig-12-053.jpg" alt="Fig. 12.53" />
  <figcaption><strong>Fig. 12.53</strong> Figure from Chapter 12: Exception handling — Exceptioncross Solution<br><strong>Hình 12.53</strong> Hình từ Chương 12: Xử lý ngoại lệ — Đáp án Exceptioncross</figcaption>
</figure>

<Parallel>
<template #en>

Down 1. The window in the IDE that you can use to check your variables' values [WATCH]

2. You'll get an exception if you try to divide by this [ZERO]

3. Toggle this if you want the debugger to stop execution when it hits a specific line of code [BREAKPOINT]

4. "Step \_\_\_\_" tells the debugger to execute the rest of the statements in the current method and then break [OUT]

6. What a reference contains if it doesn't point to anything [NULL]

7. You can only declare a variable with a using statement if it implements this interface [IDISPOSABLE]

9. When a statement has a problem, it \_\_\_\_\_\_\_\_ an exception [THROWS]

11. A program that handles errors well. [ROBUST]

16. If the next statement is a method, "Step \_\_\_\_\_" tells the debugger to execute the first statement in that method [INTO]

Across 5. The base class that DivideByZeroException and FormatException inherit from [EXCEPTION]

8. An \_\_\_\_\_\_\_\_\_\_\_\_Exception happens when you try to cast a

</template>
<template #vi>

Dọc 1. Cửa sổ IDE xem giá trị biến [WATCH] / 2. Chia cho cái này thì ném lỗi [ZERO] / 3. Bật để debugger dừng tại dòng [BREAKPOINT] / 4. "Step ____" chạy nốt phương thức hiện tại rồi dừng [OUT] / 6. Tham chiếu không trỏ đâu [NULL] / 7. Giao diện bắt buộc cho using [IDISPOSABLE] / 9. Lệnh lỗi thì ________ ngoại lệ [THROWS] / 11. Chương trình xử lý lỗi tốt [ROBUST] / 16. "Step _____" chạy lệnh đầu phương thức [INTO] / Ngang 5. Lớp cơ sở DivideByZeroException, FormatException [EXCEPTION] / 8. Ngoại lệ ___________ khi ép giá trị vào biến không chứa

</template>
</Parallel>

<Parallel>
<template #en>

value to a variable that can't hold it [INVALIDCAST]

10. If the next statement is a method, "Step \_\_\_\_\_" tells the debugger to execute all the statements in the method and break immediately afterwards [OVER]

12. If you \_\_\_\_ your exceptions, it can make them hard to track down [BURY]

13. This method is always called at the end of a using block [DISPOSE]

14. The field in the Exception object that contains a string with a description [MESSAGE]

17. The \_\_\_\_\_\_\_\_ block contains any statements that absolutely must be run after an exception is handled [FINALLY]

</template>
<template #vi>

được [INVALIDCAST] / 10. "Step _____" chạy hết phương thức rồi dừng [OVER] / 12. ____ ngoại lệ thì khó lần [BURY] / 13. Luôn gọi cuối using [DISPOSE] / 14. Trường Exception chứa mô tả [MESSAGE] / 17. Khối ________ luôn chạy sau xử lý [FINALLY]

</template>
</Parallel>

<h2><span class="hh-en">Brian finally gets his vacation…</span> <span class="hh-vi">Brian cuối cùng cũng được nghỉ phép…</span></h2>

<Parallel>
<template #en>

Now that Brian's got a handle on his exceptions, his job's going smoothly and he can take that well-deserved (and boss-approved!) vacation day.

</template>
<template #vi>

Giờ Brian nắm được ngoại lệ, công việc xuôi, được nghỉ phép xứng đáng (và sếp duyệt!).

</template>
</Parallel>

<h2><span class="hh-en">…and things are looking up back home!</span> <span class="hh-vi">…và mọi thứ ở nhà cũng sáng sủa hơn!</span></h2>

<figure id="fig-12-054" data-figs="12.54">
  <img src="/figs-vi/ch12/fig-12-054.jpg" alt="Fig. 12.54" />
  <figcaption><strong>Fig. 12.54</strong> Figure from Chapter 12: Exception handling — …and things are looking up back home!<br><strong>Hình 12.54</strong> Hình từ Chương 12: Xử lý ngoại lệ — …và mọi thứ ở nhà cũng sáng sủa hơn!</figcaption>
</figure>

<Parallel>
<template #en>

Your exception handling skills did more than just prevent problems. They ensured that Brian's boss has no idea anything went wrong in the first place!

</template>
<template #vi>

Kỹ năng xử lý ngoại lệ không chỉ ngừa lỗi. Nó khiến sếp Brian chẳng hay biết chuyện gì từng hỏng!

</template>
</Parallel>

<figure id="fig-12-055" data-figs="12.55">
  <img src="/figs-vi/ch12/fig-12-055.jpg" alt="Fig. 12.55" />
  <figcaption><strong>Fig. 12.55</strong> Figure from Chapter 12: Exception handling — …and things are looking up back home!<br><strong>Hình 12.55</strong> Hình từ Chương 12: Xử lý ngoại lệ — …và mọi thứ ở nhà cũng sáng sủa hơn!</figcaption>
</figure>

<Parallel>
<template #en>

Good exception handling is invisible to your users. The program never crashes, and if there are problems, they are handled gracefully, without confusing error messages.

</template>
<template #vi>

Xử lý ngoại lệ tốt thì vô hình với người dùng: app không sập, lỗi được xử lý êm thấm, không hộp thoại rối rắm.

</template>
</Parallel>
