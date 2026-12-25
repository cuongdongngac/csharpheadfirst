---
title: "Chapter 3: Objects: Get Oriented"
description: "Chương 3: Đối tượng và Định hướng"
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 2: Tất cả chỉ là mã lệnh</span><span class=\"nav-en\">Chapter 2: It&#x27;s all just code</span></span>"
  link: "/ch02/its-all-just-code"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 4: Kiểu dữ liệu và Tham chiếu</span><span class=\"nav-en\">Chapter 4: Types and references</span></span>"
  link: "/ch04/types-and-references"
---

<h1><span class="hh-en">Chapter 3: Objects: Get Oriented</span> <span class="hh-vi">Chương 3: Đối tượng và Định hướng</span></h1>

<h2><span class="hh-en">objects: get oriented! 3</span> <span class="hh-vi">objects: get oriented! 3</span></h2>

<h2><span class="hh-en">Making code make sense</span> <span class="hh-vi">Làm cho code có ý nghĩa</span></h2>

<Parallel>
<template #en>

...and that's why my Husband class doesn't have a HelpOutAroundTheHouse() method or a PullHisOwnWeight() method.

</template>
<template #vi>

...và đó là lý do lớp Husband của mình không có phương thức HelpOutAroundTheHouse() hay PullHisOwnWeight().

</template>
</Parallel>

<figure id="fig-03-001" data-figs="3.1">
  <img src="/figs-vi/ch03/fig-03-001.jpg" alt="Fig. 3.1" />
  <figcaption><strong>Fig. 3.1</strong> Figure from Chapter 3: Objects: Get Oriented — Making code make sense<br><strong>Hình 3.1</strong> Hình từ Chương 3: Đối tượng và Định hướng — Làm cho code có ý nghĩa</figcaption>
</figure>

<h2><span class="hh-en">Every program you write solves a problem.</span> <span class="hh-vi">Mọi chương trình bạn viết đều giải quyết một vấn đề.</span></h2>

<Parallel>
<template #en>

When you're building a program, it's always a good idea to start by thinking about what problem your program's supposed to solve. That's why objects are really useful. They let you structure your code based on the problem it's solving, so that you can spend your time thinking about the problem you need to work on rather than getting bogged down in the mechanics of writing code. When you use objects right, you end up with code that's intuitive to write, and easy to read and change.

</template>
<template #vi>

Khi xây dựng chương trình, luôn là ý hay bắt đầu bằng việc suy nghĩ xem chương trình cần giải quyết vấn đề gì. Đó là lý do đối tượng (object) rất hữu ích. Chúng cho phép bạn cấu trúc code dựa trên bài toán đang giải, để bạn dành thời gian suy nghĩ về vấn đề cần xử lý thay vì lún sâu vào cơ chế viết code. Dùng đối tượng đúng cách, bạn sẽ có code trực quan để viết, dễ đọc và dễ sửa.

</template>
</Parallel>

<h2><span class="hh-en">How Mike thinks about his problems</span> <span class="hh-vi">Cách Mike suy nghĩ về vấn đề của mình</span></h2>

<Parallel>
<template #en>

Mike's a programmer about to head out to a job interview. He can't wait to show off his C# skills, but first he has to get there-and he's running late!

</template>
<template #vi>

Mike là lập trình viên sắp đi phỏng vấn. Anh không thể chờ được khoe kỹ năng C#, nhưng trước hết phải tới đó — mà anh thì đang muộn rồi!

</template>
</Parallel>

<h2><span class="hh-en">Mike figures out the route he'll take to get to the interview.</span> <span class="hh-vi">Mike tìm ra lộ trình đi tới buổi phỏng vấn.</span></h2>

<figure id="fig-03-002" data-figs="3.2">
  <img src="/figs-vi/ch03/fig-03-002.jpg" alt="Fig. 3.2" />
  <figcaption><strong>Fig. 3.2</strong> Figure from Chapter 3: Objects: Get Oriented — Mike figures out the route he'll take to get to the interview.<br><strong>Hình 3.2</strong> Hình từ Chương 3: Đối tượng và Định hướng — Mike tìm ra lộ trình đi tới buổi phỏng vấn.</figcaption>
</figure>

<h2><span class="hh-en">How Mike's car navigation system thinks about his problems</span> <span class="hh-vi">Cách hệ thống dẫn đường trên xe của Mike xử lý vấn đề</span></h2>

<figure id="fig-03-003" data-figs="3.3">
  <img src="/figs-vi/ch03/fig-03-003.jpg" alt="Fig. 3.3" />
  <figcaption><strong>Fig. 3.3</strong> Figure from Chapter 3: Objects: Get Oriented — How Mike's car navigation system thinks about his problems<br><strong>Hình 3.3</strong> Hình từ Chương 3: Đối tượng và Định hướng — Cách hệ thống dẫn đường trên xe của Mike xử lý vấn đề</figcaption>
</figure>

<h2><span class="hh-en">Mike's Navigator class has methods to set and modify routes</span> <span class="hh-vi">Lớp Navigator của Mike có các phương thức đặt và chỉnh sửa lộ trình</span></h2>

<Parallel>
<template #en>

Mike's Navigator class has methods, which are where the action happens. But unlike the button\_Click() methods in the forms you've built, they're all focused around a single problem: navigating a route through a city. That's why Mike stuck them together into one class, and called that class Navigator.

Mike designed his Navigator class so that it's easy to create and modify routes. To get a route, Mike's program calls the SetDestination() method to set the destination, and then uses the GetRoute() method to put the route into a string. If he needs to change the route, his program calls the ModifyRouteToAvoid() method to change the route so that it avoids a certain street, and then calls the GetRoute() method to get the new directions.

</template>
<template #vi>

Lớp Navigator của Mike có các phương thức, nơi hành động diễn ra. Nhưng khác với các phương thức button_Click() trong biểu mẫu bạn đã xây, tất cả chúng xoay quanh một vấn đề duy nhất: dẫn đường theo lộ trình trong thành phố. Đó là lý do Mike gom chúng vào một lớp và đặt tên là Navigator.

Mike thiết kế lớp Navigator để dễ tạo và chỉnh sửa lộ trình. Để lấy lộ trình, chương trình của Mike gọi SetDestination() để đặt đích, rồi dùng GetRoute() để đưa lộ trình vào một chuỗi. Nếu cần đổi lộ trình, chương trình gọi ModifyRouteToAvoid() để tránh một con đường nhất định, rồi gọi GetRoute() để lấy chỉ dẫn mới.

</template>
</Parallel>

```
class Navigator { public void SetCurrentLocation(string locationName) { ... } public void SetDestination(string destinationName) { ... } public void ModifyRouteToAvoid(string streetName) { ... } public string GetRoute() { ... } } This is the return type of the method. It means that the statement calling the GetRoute() method can use it to set a string variable that will contain the directions. When it's void, that means the method doesn't return anything. string route = GetRoute();
```

<h2><span class="hh-en">Some methods have a return value</span> <span class="hh-vi">Một số phương thức có giá trị trả về</span></h2>

<Parallel>
<template #en>

Every method is made up of statements that do things. Some methods just execute their statements and then exit. But other methods have a return value, or a value that's calculated or generated inside the method, and sent back to the statement that called that method. The type of the return value (like string or int) is called the return type.

The return statement tells the method to immediately exit. If your method doesn't have a return value-which means it's declared with a return type of void-then the return statement doesn't need any values or variables ("return;"), and you don't always have to have one in your method. But if the method has a return type, then it must use the return statement.

</template>
<template #vi>

Mỗi phương thức gồm các lệnh làm việc. Một số phương thức chỉ chạy xong lệnh rồi thoát. Nhưng số khác có giá trị trả về (return value) — một giá trị được tính hoặc tạo ra bên trong phương thức và gửi lại cho lệnh đã gọi nó. Kiểu của giá trị trả về (như string hay int) gọi là kiểu trả về (return type).

Lệnh return bảo phương thức thoát ngay. Nếu phương thức không có giá trị trả về — tức khai báo với kiểu void — thì lệnh return không cần giá trị hay biến nào ("return;"), và bạn không nhất thiết phải có lệnh đó. Nhưng nếu phương thức có kiểu trả về, thì bắt buộc phải dùng lệnh return.

</template>
</Parallel>

<Parallel>
<template #en>

Mike chose method names that would make sense to someone who was thinking about how to navigate a route through a city.

Here's an example of a method that has a return type-it returns an int. The method uses the two parameters to calculate the result.

</template>
<template #vi>

Mike chọn tên phương thức sao cho người đang suy nghĩ về cách dẫn đường trong thành phố dễ hiểu.

Đây là ví dụ một phương thức có kiểu trả về — nó trả về int. Phương thức dùng hai tham số để tính kết quả.

</template>
</Parallel>

```
public int MultiplyTwoNumbers(int firstNumber, int secondNumber) { int result = firstNumber * secondNumber; return result; } This return statement passes the value back to the statement that called the method.
```

<Parallel>
<template #en>

Here's a statement that calls a method to multiply two numbers. It returns an int:

</template>
<template #vi>

Đây là một lệnh gọi phương thức để nhân hai số. Nó trả về một int:

</template>
</Parallel>

```
int myResult = MultiplyTwoNumbers(3, 5);
```

<figure id="fig-03-004" data-figs="3.4">
  <img src="/figs-vi/ch03/fig-03-004.jpg" alt="Fig. 3.4" />
  <figcaption><strong>Fig. 3.4</strong> Figure from Chapter 3: Objects: Get Oriented — Some methods have a return value<br><strong>Hình 3.4</strong> Hình từ Chương 3: Đối tượng và Định hướng — Một số phương thức có giá trị trả về</figcaption>
</figure>

<Parallel>
<template #en>

Methods can take values like 3 and 5. But you can also use variables to pass values to a method.

- ¢ ¢ Classes have methods that contain statements that perform actions. You can design a class that is easy to use by choosing methods that make sense.
- ¢ ¢ Some methods have a return type. You set a method's return type in its declaration. A method with a declaration that starts "public int" returns an int value. Here's an example of a statement that returns an int value: return 37;
- ¢ ¢ When a method has a return type, it must have a return statement that returns a value that matches a return type. So if you've got a method that's declared "public string" then you need a return statement that returns a string.
- ¢ ¢ As soon as a return statement in a method executes, your program jumps back to the statement that called the method.

</template>
<template #vi>

Phương thức có thể nhận giá trị như 3 và 5. Nhưng bạn cũng có thể dùng biến để truyền giá trị vào phương thức.

- ¢ ¢ Lớp có các phương thức chứa lệnh thực hiện hành động. Bạn có thể thiết kế lớp dễ dùng bằng cách chọn tên phương thức hợp lý.
- ¢ ¢ Một số phương thức có kiểu trả về. Bạn đặt kiểu trả về khi khai báo. Phương thức có khai báo bắt đầu "public int" trả về giá trị int. Ví dụ lệnh trả về int: return 37;
- ¢ ¢ Khi phương thức có kiểu trả về, nó phải có lệnh return trả về giá trị khớp với kiểu đó. Nếu khai báo "public string" thì lệnh return phải trả về string.
- ¢ ¢ Ngay khi lệnh return trong phương thức thực thi, chương trình nhảy về đúng lệnh đã gọi phương thức đó.

</template>
</Parallel>

<figure id="fig-03-005" data-figs="3.5">
  <img src="/figs-vi/ch03/fig-03-005.jpg" alt="Fig. 3.5" />
  <figcaption><strong>Fig. 3.5</strong> Figure from Chapter 3: Objects: Get Oriented — Some methods have a return value<br><strong>Hình 3.5</strong> Hình từ Chương 3: Đối tượng và Định hướng — Một số phương thức có giá trị trả về</figcaption>
</figure>

<Parallel>
<template #en>

- ¢ ¢ Not all methods have a return type. A method with a declaration that starts "public void" doesn't return anything at all. You can still use a return statement to exit a void method: if (finishedEarly) { return; }

</template>
<template #vi>

- ¢ ¢ Không phải phương thức nào cũng có kiểu trả về. Phương thức khai báo bắt đầu "public void" không trả về gì cả. Bạn vẫn có thể dùng lệnh return để thoát sớm phương thức void: if (finishedEarly) { return; }

</template>
</Parallel>

<h2><span class="hh-en">Use what you've learned to build a program that uses a class</span> <span class="hh-vi">Dùng những gì đã học để xây chương trình sử dụng một lớp</span></h2>

<Parallel>
<template #en>

Let's hook up a form to a class, and make its button call a method inside that class.

</template>
<template #vi>

Hãy nối một biểu mẫu với một lớp, và làm nút bấm gọi một phương thức bên trong lớp đó.

</template>
</Parallel>

<figure id="fig-03-006" data-figs="3.6">
  <img src="/figs-vi/ch03/fig-03-006.jpg" alt="Fig. 3.6" />
  <figcaption><strong>Fig. 3.6</strong> Figure from Chapter 3: Objects: Get Oriented — Use what you've learned to build a program that uses a class<br><strong>Hình 3.6</strong> Hình từ Chương 3: Đối tượng và Định hướng — Dùng những gì đã học để xây chương trình sử dụng một lớp</figcaption>
</figure>

<Parallel>
<template #en>

- Create a new Windows Forms Application project in the IDE. Then add a class file to it called Talker.cs by right-clicking on the project in the Solution Explorer and selecting "Class…" from the Add menu. When you name your new class file "Talker.cs," the IDE will automatically 1

name the class in the new file Talker. Then it'll pop up the new class in a new tab inside the IDE.

Add using System.Windows.Forms; to the top of the class file. Then add code to the class:

</template>
<template #vi>

- Tạo một dự án Windows Forms Application mới trong IDE. Rồi thêm một tệp lớp tên Talker.cs bằng cách nhấp chuột phải vào dự án trong Solution Explorer và chọn "Class…" từ menu Add. Khi bạn đặt tên tệp "Talker.cs," IDE tự đặt lớp trong tệp đó là Talker. 1

Rồi IDE mở lớp mới trong một tab mới.

Thêm using System.Windows.Forms; vào đầu tệp lớp. Rồi thêm code vào lớp:

</template>
</Parallel>

```
class Talker { public static int BlahBlahBlah(string thingToSay, int numberOfTimes) { string finalString = ""; for (int count = 0; count < numberOfTimes; count++) { finalString = finalString + thingToSay + "\n"; } MessageBox.Show(finalString); return finalString.Length; } } The BlahBlahBlah() method's return value is an integer that has the total length of the message it displayed. You can add ".Length" to any string to figure out how long it is. This line of code adds the contents of thingToSay and a line break ("\n") onto the end of it to the finalString variable. This is called a property. Every string has a property called Length. When it calculates the length of a string, a line break ("\n") counts as one character. This statement declares a finalString variable and sets it equal to an empty string.
```

<h2><span class="hh-en">Flip the page to keep going!</span> <span class="hh-vi">Lật trang để tiếp tục nhé!</span></h2>

<figure id="fig-03-007" data-figs="3.7">
  <img src="/figs-vi/ch03/fig-03-007.jpg" alt="Fig. 3.7" />
  <figcaption><strong>Fig. 3.7</strong> Figure from Chapter 3: Objects: Get Oriented — Flip the page to keep going!<br><strong>Hình 3.7</strong> Hình từ Chương 3: Đối tượng và Định hướng — Lật trang để tiếp tục nhé!</figcaption>
</figure>

<Parallel>
<template #en>

You can add a class to your project and share its methods with the other classes in the project.

</template>
<template #vi>

Bạn có thể thêm một lớp vào dự án và chia sẻ các phương thức của nó với các lớp khác trong dự án.

</template>
</Parallel>

<h2><span class="hh-en">Mike gets an idea</span> <span class="hh-vi">Mike nảy ra ý tưởng</span></h2>

<Parallel>
<template #en>

The interview went great! But the traffic jam this morning got Mike thinking about how he could improve his navigator.

</template>
<template #vi>

Buổi phỏng vấn diễn ra rất tốt! Nhưng tắc đường sáng nay khiến Mike nghĩ về cách cải thiện trình dẫn đường của mình.

</template>
</Parallel>

<figure id="fig-03-008" data-figs="3.8">
  <img src="/figs-vi/ch03/fig-03-008.jpg" alt="Fig. 3.8" />
  <figcaption><strong>Fig. 3.8</strong> Figure from Chapter 3: Objects: Get Oriented — Mike gets an idea<br><strong>Hình 3.8</strong> Hình từ Chương 3: Đối tượng và Định hướng — Mike nảy ra ý tưởng</figcaption>
</figure>

<h2><span class="hh-en">He could create three different Navigator classes…</span> <span class="hh-vi">Anh có thể tạo ba lớp Navigator khác nhau…</span></h2>

<Parallel>
<template #en>

Mike could copy the Navigator class code and paste it into two more classes. Then his program could store three routes at once.

</template>
<template #vi>

Mike có thể sao chép code của lớp Navigator rồi dán vào hai lớp nữa. Khi đó chương trình lưu được ba lộ trình cùng lúc.

</template>
</Parallel>

<h2><span class="hh-en">Navigator</span> <span class="hh-vi">Navigator</span></h2>

<Parallel>
<template #en>

SetCurrentLocation() SetDestination() ModifyRouteToAvoid() ModifyRouteToInclude() GetRoute() GetTimeToDestination() TotalDistance()

This box is a class diagram. It lists all of the methods in a class, and it's an easy way to see everything that it does at a glance.

</template>
<template #vi>

SetCurrentLocation() SetDestination() ModifyRouteToAvoid() ModifyRouteToInclude() GetRoute() GetTimeToDestination() TotalDistance()

Hộp này là sơ đồ lớp (class diagram). Nó liệt kê toàn bộ phương thức trong một lớp, giúp bạn nhìn bao quát mọi thứ lớp đó làm chỉ trong nháy mắt.

</template>
</Parallel>

<figure id="fig-03-009" data-figs="3.9">
  <img src="/figs-vi/ch03/fig-03-009.jpg" alt="Fig. 3.9" />
  <figcaption><strong>Fig. 3.9</strong> Figure from Chapter 3: Objects: Get Oriented — Navigator<br><strong>Hình 3.9</strong> Hình từ Chương 3: Đối tượng và Định hướng — Navigator</figcaption>
</figure>

<h2><span class="hh-en">Navigator2</span> <span class="hh-vi">Navigator2</span></h2>

<Parallel>
<template #en>

SetCurrentLocation() SetDestination() ModifyRouteToAvoid() ModifyRouteToInclude() GetRoute() GetTimeToDestination() TotalDistance()

Whoa, that can't be right! What if I want to change a method? Then I need to go back and fix it in three places.

Right! Maintaining three copies of the same code is really messy. A lot of problems you have to solve need a way to represent one thing a bunch of different times. In this case, it's a bunch of routes. But it could be a bunch of people, or aliens, or music files, or anything. All of those programs have one thing in common: they always need to treat the same kind of thing in the same way, no matter how many of the thing they're dealing with.

</template>
<template #vi>

SetCurrentLocation() SetDestination() ModifyRouteToAvoid() ModifyRouteToInclude() GetRoute() GetTimeToDestination() TotalDistance()

Ủa, như vậy không ổn rồi! Nếu mình muốn đổi một phương thức thì lại phải sửa ở ba chỗ. 

Đúng! Duy trì ba bản sao của cùng một code thật lộn xộn. Rất nhiều bài toán cần cách biểu diễn một thứ nhiều lần. Ở đây là nhiều lộ trình. Nhưng cũng có thể là nhiều người, nhiều người ngoài hành tinh, nhiều tệp nhạc, hay bất cứ thứ gì. Tất cả các chương trình đó có một điểm chung: luôn cần đối xử với cùng một loại sự vật theo cùng một cách, bất kể đang có bao nhiêu đối tượng ấy.

</template>
</Parallel>

<h2><span class="hh-en">Navigator3</span> <span class="hh-vi">Navigator3</span></h2>

<Parallel>
<template #en>

SetCurrentLocation() SetDestination() ModifyRouteToAvoid() ModifyRouteToInclude() GetRoute() GetTimeToDestination() TotalDistance()

</template>
<template #vi>

SetCurrentLocation() SetDestination() ModifyRouteToAvoid() ModifyRouteToInclude() GetRoute() GetTimeToDestination() TotalDistance()

</template>
</Parallel>

<h2><span class="hh-en">Mike can use objects to solve his problem</span> <span class="hh-vi">Mike có thể dùng đối tượng để giải quyết vấn đề</span></h2>

<figure id="fig-03-010" data-figs="3.10">
  <img src="/figs-vi/ch03/fig-03-010.jpg" alt="Fig. 3.10" />
  <figcaption><strong>Fig. 3.10</strong> Figure from Chapter 3: Objects: Get Oriented — Mike can use objects to solve his problem<br><strong>Hình 3.10</strong> Hình từ Chương 3: Đối tượng và Định hướng — Mike có thể dùng đối tượng để giải quyết vấn đề</figcaption>
</figure>

<h2><span class="hh-en">You use a class to build an object</span> <span class="hh-vi">Bạn dùng một lớp để xây dựng một đối tượng</span></h2>

<Parallel>
<template #en>

A class is like a blueprint for an object. If you wanted to build five identical houses in a suburban housing development, you wouldn't ask an architect to draw up five identical sets of blueprints. You'd just use one blueprint to build five houses.

</template>
<template #vi>

Một lớp giống như bản thiết kế (blueprint) cho một đối tượng. Nếu bạn muốn xây năm ngôi nhà giống hệt nhau trong một khu dân cư, bạn không nhờ kiến sư vẽ năm bộ bản thiết kế y hệt. Bạn chỉ dùng một bản thiết kế để xây năm ngôi nhà.

</template>
</Parallel>

<figure id="fig-03-011" data-figs="3.11">
  <img src="/figs-vi/ch03/fig-03-011.jpg" alt="Fig. 3.11" />
  <figcaption><strong>Fig. 3.11</strong> Figure from Chapter 3: Objects: Get Oriented — You use a class to build an object<br><strong>Hình 3.11</strong> Hình từ Chương 3: Đối tượng và Định hướng — Bạn dùng một lớp để xây dựng một đối tượng</figcaption>
</figure>

<h2><span class="hh-en">An object gets its methods from its class</span> <span class="hh-vi">Đối tượng lấy các phương thức từ lớp của nó</span></h2>

<figure id="fig-03-012" data-figs="3.12">
  <img src="/figs-vi/ch03/fig-03-012.jpg" alt="Fig. 3.12" />
  <figcaption><strong>Fig. 3.12</strong> Figure from Chapter 3: Objects: Get Oriented — An object gets its methods from its class<br><strong>Hình 3.12</strong> Hình từ Chương 3: Đối tượng và Định hướng — Đối tượng lấy các phương thức từ lớp của nó</figcaption>
</figure>

<h2><span class="hh-en">When you create a new object from a class, it's called an instance of that class</span> <span class="hh-vi">Khi bạn tạo một đối tượng mới từ một lớp, nó được gọi là một instance của lớp đó</span></h2>

<Parallel>
<template #en>

Guess what…you already know this stuff ! Everything in the toolbox is a class: there's a Button class, a TextBox class, a Label class, etc. When you drag a button out of the toolbox, the IDE automatically creates an instance of the Button class and calls it button1. When you drag another button out of the toolbox, it creates another instance called button2. Each instance of Button has its own properties and methods. But every button acts exactly the same way, because they're all instances of the same class.

Before: here's a picture of your computer's memory when your program starts.

House mapleDrive115 = new House();

</template>
<template #vi>

Đoán xem… bạn đã biết điều này rồi! Mọi thứ trong toolbox đều là một lớp: có lớp Button, lớp TextBox, lớp Label, v.v. Khi bạn kéo một nút bấm từ toolbox, IDE tự tạo một instance của lớp Button và gọi là button1. Kéo thêm nút khác, IDE tạo instance tên button2. Mỗi instance của Button có thuộc tính và phương thức riêng. Nhưng mọi nút đều hành xử y hệt nhau, vì chúng đều là instance của cùng một lớp.

Trước: đây là tranh ảnh bộ nhớ máy tính lúc chương trình khởi động.

House mapleDrive115 = new House();

</template>
</Parallel>

<figure id="fig-03-013" data-figs="3.13">
  <img src="/figs-vi/ch03/fig-03-013.jpg" alt="Fig. 3.13" />
  <figcaption><strong>Fig. 3.13</strong> Figure from Chapter 3: Objects: Get Oriented — When you create a new object from a class, it's called an instance of that class<br><strong>Hình 3.13</strong> Hình từ Chương 3: Đối tượng và Định hướng — Khi bạn tạo một đối tượng mới từ một lớp, nó được gọi là một instance của lớp đó</figcaption>
</figure>

<h2><span class="hh-en">Check it out for yourself!</span> <span class="hh-vi">Tự kiểm chứng đi!</span></h2>

<figure id="fig-03-014" data-figs="3.14">
  <img src="/figs-vi/ch03/fig-03-014.jpg" alt="Fig. 3.14" />
  <figcaption><strong>Fig. 3.14</strong> Figure from Chapter 3: Objects: Get Oriented — Check it out for yourself!<br><strong>Hình 3.14</strong> Hình từ Chương 3: Đối tượng và Định hướng — Tự kiểm chứng đi!</figcaption>
</figure>

<Parallel>
<template #en>

Open any project that uses a button called button1, and use the IDE to search the entire project for the text "button1 = new". You'll find the code that the IDE added to the form designer to create the instance of the Button class. in-stance, noun. an example or one occurrence of something. The IDE search-andreplace feature finds every instance of a word and changes it to another.

</template>
<template #vi>

Mở bất kỳ dự án nào có nút tên button1, dùng IDE tìm toàn dự án chuỗi "button1 = new". Bạn sẽ thấy code IDE thêm vào designer của biểu mẫu để tạo instance của lớp Button. in-stance, danh từ. một ví dụ hay một lần xuất hiện của sự việc. Tính năng tìm-và-thay của IDE tìm mọi instance của một từ và đổi sang từ khác.

</template>
</Parallel>

<figure id="fig-03-015" data-figs="3.15">
  <img src="/figs-vi/ch03/fig-03-015.jpg" alt="Fig. 3.15" />
  <figcaption><strong>Fig. 3.15</strong> Figure from Chapter 3: Objects: Get Oriented — Check it out for yourself!<br><strong>Hình 3.15</strong> Hình từ Chương 3: Đối tượng và Định hướng — Tự kiểm chứng đi!</figcaption>
</figure>

<figure id="fig-03-016" data-figs="3.16">
  <img src="/figs-vi/ch03/fig-03-016.jpg" alt="Fig. 3.16" />
  <figcaption><strong>Fig. 3.16</strong> Figure from Chapter 3: Objects: Get Oriented — Check it out for yourself!<br><strong>Hình 3.16</strong> Hình từ Chương 3: Đối tượng và Định hướng — Tự kiểm chứng đi!</figcaption>
</figure>

<h2><span class="hh-en">Theory and practice</span> <span class="hh-vi">Lý thuyết và thực hành</span></h2>

<Parallel>
<template #en>

Speaking of patterns, here's a pattern that you'll see over and over again throughout the book. We'll introduce a concept or idea (like objects) over the course of a few pages, using pictures and short code excerpts to demonstrate the idea. This is your opportunity to take a step back and try to understand what's going on without having to worry about getting a program to work.

</template>
<template #vi>

Nhắc đến mẫu hình, đây là một mẫu bạn sẽ gặp đi gặp lại xuyên suốt sách. Chúng tôi giới thiệu một khái niệm hay ý tưởng (như đối tượng) qua vài trang, dùng hình ảnh và đoạn code ngắn để minh họa. Đây là lúc bạn lùi lại một nhịp và cố hiểu chuyện gì đang xảy ra mà không phải lo làm cho chương trình chạy được.

</template>
</Parallel>

<h2><span class="hh-en">House mapleDrive115 = new House();</span> <span class="hh-vi">House mapleDrive115 = new House();</span></h2>

<figure id="fig-03-017" data-figs="3.17">
  <img src="/figs-vi/ch03/fig-03-017.jpg" alt="Fig. 3.17" />
  <figcaption><strong>Fig. 3.17</strong> Figure from Chapter 3: Objects: Get Oriented — House mapleDrive115 = new House();<br><strong>Hình 3.17</strong> Hình từ Chương 3: Đối tượng và Định hướng — House mapleDrive115 = new House();</figcaption>
</figure>

<Parallel>
<template #en>

When we're introducing a new concept (like objects), keep your eyes open for pictures and code excerpts like this.

After we've introduced a concept, we'll give you a chance to get it into your brain. Sometimes we'll follow up the theory with a writing exercise-like the Sharpen your pencil exercise on the next page. Other times, we'll jump straight into code. This combination of theory and practice is an effective way to get these concepts off of the page and stuck in your brain.

</template>
<template #vi>

Khi chúng tôi giới thiệu khái niệm mới (như đối tượng), hãy để mắt tới những hình ảnh và đoạn code như thế này.

Sau khi giới thiệu xong khái niệm, chúng tôi sẽ cho bạn cơ hội đưa nó vào não. Đôi khi sau lý thuyết là bài tập viết — như bài Sharpen your pencil ở trang sau. Lúc khác chúng tôi nhảy thẳng vào code. Sự kết hợp lý thuyết và thực hành này là cách hiệu quả để đưa khái niệm rời khỏi trang giấy mà bám lại trong đầu bạn.

</template>
</Parallel>

<h2><span class="hh-en">A little advice for the code exercises</span> <span class="hh-vi">Vài lời khuyên cho các bài tập code</span></h2>

<Parallel>
<template #en>

If you keep a few simple things in mind, it'll make the code exercises go smoothly:

- ≥ ≥ It's easy to get caught up in syntax problems, like missing parentheses or quotes. One missing bracket can cause many build errors.
- ≥ ≥ It's much better to look at the solution than to get frustrated with a problem. When you're frustrated, your brain doesn't like to learn.
- ≥ ≥ All of the code in this book is tested and definitely works in Visual Studio 2012! But it's easy to accidentally type things wrong (like typing a one instead of a lowercase L).
- ≥ ≥ If your solution just won't build, try downloading it from the Head First Labs website: http://www.headfirstlabs.com/hfcsharp

</template>
<template #vi>

Nếu nhớ vài điều đơn giản sau, các bài tập code sẽ trôi chảy hơn:

- ≥ ≥ Rất dễ vướng vào lỗi cú pháp, như thiếu dấu ngoặc hay dấu nháy. Một dấu ngoặc thiếu có thể gây nhiều lỗi build.
- ≥ ≥ Nhìn đáp án còn hơn là bực mình với một lỗi. Khi bạn bực, não bạn không muốn học.
- ≥ ≥ Mọi code trong sách đều đã được thử và chắc chắn chạy được trên Visual Studio 2012! Nhưng rất dễ gõ nhầm (như gõ số 1 thay vì chữ l thường).
- ≥ ≥ Nếu lời giải của bạn cứ không build được, thử tải về từ Head First Labs: http://www.headfirstlabs.com/hfcsharp

</template>
</Parallel>

<figure id="fig-03-018" data-figs="3.18">
  <img src="/figs-vi/ch03/fig-03-018.jpg" alt="Fig. 3.18" />
  <figcaption><strong>Fig. 3.18</strong> Figure from Chapter 3: Objects: Get Oriented — A little advice for the code exercises<br><strong>Hình 3.18</strong> Hình từ Chương 3: Đối tượng và Định hướng — Vài lời khuyên cho các bài tập code</figcaption>
</figure>

<Parallel>
<template #en>

House When you run into a problem with a coding exercise, don't be afraid to peek at the solution. You can also download the solution from the Head First Labs website.

</template>
<template #vi>

House Khi gặp vấn đề với bài tập code, đừng ngại lén xem đáp án. Bạn cũng có thể tải đáp án từ website Head First Labs.

</template>
</Parallel>

<figure id="fig-03-019" data-figs="3.19">
  <img src="/figs-vi/ch03/fig-03-019.jpg" alt="Fig. 3.19" />
  <figcaption><strong>Fig. 3.19</strong> Figure from Chapter 3: Objects: Get Oriented — A little advice for the code exercises<br><strong>Hình 3.19</strong> Hình từ Chương 3: Đối tượng và Định hướng — Vài lời khuyên cho các bài tập code</figcaption>
</figure>

<figure id="fig-03-020" data-figs="3.20">
  <img src="/figs-vi/ch03/fig-03-020.jpg" alt="Fig. 3.20" />
  <figcaption><strong>Fig. 3.20</strong> Figure from Chapter 3: Objects: Get Oriented — A little advice for the code exercises<br><strong>Hình 3.20</strong> Hình từ Chương 3: Đối tượng và Định hướng — Vài lời khuyên cho các bài tập code</figcaption>
</figure>

<figure id="fig-03-021" data-figs="3.21">
  <img src="/figs-vi/ch03/fig-03-021.jpg" alt="Fig. 3.21" />
  <figcaption><strong>Fig. 3.21</strong> Figure from Chapter 3: Objects: Get Oriented — A little advice for the code exercises<br><strong>Hình 3.21</strong> Hình từ Chương 3: Đối tượng và Định hướng — Vài lời khuyên cho các bài tập code</figcaption>
</figure>

<figure id="fig-03-022" data-figs="3.22">
  <img src="/figs-vi/ch03/fig-03-022.jpg" alt="Fig. 3.22" />
  <figcaption><strong>Fig. 3.22</strong> Figure from Chapter 3: Objects: Get Oriented — A little advice for the code exercises<br><strong>Hình 3.22</strong> Hình từ Chương 3: Đối tượng và Định hướng — Vài lời khuyên cho các bài tập code</figcaption>
</figure>

<h2><span class="hh-en">Yes! That's why you used the static keyword in your methods.</span> <span class="hh-vi">Đúng! Đó là lý do bạn dùng từ khóa static trong phương thức.</span></h2>

<Parallel>
<template #en>

Take another look at the declaration for the Talker class you built a few pages ago:

</template>
<template #vi>

Nhìn lại khai báo của lớp Talker bạn xây vài trang trước:

</template>
</Parallel>

```
public static int BlahBlahBlah(string thingToSay, int numberOfTimes)
```

```
class Talker { { string finalString = "";
```

<Parallel>
<template #en>

When you called the method, you didn't create a new instance of Talker. You just did this:

</template>
<template #vi>

Khi gọi phương thức, bạn đã không tạo instance mới của Talker. Bạn chỉ làm thế này:

</template>
</Parallel>

```
Talker.BlahBlahBlah("Hello hello hello", 5);
```

<Parallel>
<template #en>

That's how you call static methods, and you've been doing that all along. If you take away the static keyword from the BlahBlahBlah() method declaration, then you'll have to create an instance of Talker in order to call the method. Other than that distinction, static methods are just like object methods. You can pass parameters, they can return values, and they live in classes.

There's one more thing you can do with the static keyword. You can mark your whole class as static, and then all of its methods must be static too. If you try to add a nonstatic method to a static class, it won't compile.

</template>
<template #vi>

Đó là cách gọi phương thức static, và bạn đã làm như thế từ đầu rồi. Nếu bỏ từ khóa static khỏi khai báo BlahBlahBlah(), bạn sẽ phải tạo một instance của Talker để gọi phương thức đó. Ngoài điểm khác biệt ấy, phương thức static cũng giống phương thức của đối tượng: bạn có thể truyền tham số, chúng có thể trả về giá trị, và chúng nằm trong lớp.

Còn một điều nữa làm được với static: bạn có thể đánh dấu cả lớp là static, khi đó mọi phương thức trong lớp cũng phải static. Nếu thử thêm phương thức không static vào lớp static, code sẽ không biên dịch.

</template>
</Parallel>

<figure id="fig-03-023" data-figs="3.23">
  <img src="/figs-vi/ch03/fig-03-023.jpg" alt="Fig. 3.23" />
  <figcaption><strong>Fig. 3.23</strong> Figure from Chapter 3: Objects: Get Oriented — Yes! That's why you used the static keyword in your methods.<br><strong>Hình 3.23</strong> Hình từ Chương 3: Đối tượng và Định hướng — Đúng! Đó là lý do bạn dùng từ khóa static trong phương thức.</figcaption>
</figure>

<Parallel>
<template #en>

- Q: When I think of something that's "static," I think of something that doesn't change. Does that mean nonstatic methods can change, but static methods don't? Do they behave differently?

A: No, both static and nonstatic methods act exactly the same. The only difference is that static methods don't require an instance, while nonstatic methods do. A lot of people have trouble remembering that, because the word "static" isn't really all that intuitive.

</template>
<template #vi>

- Hỏi: Khi nghĩ về "static", tôi nghĩ đến thứ không thay đổi. Vậy có phải phương thức không static thì thay đổi được, còn static thì không? Chúng hành xử khác nhau à?

Đ: Không, cả phương thức static lẫn không static đều hành xử y hệt nhau. Điểm khác duy nhất là phương thức static không cần instance, còn phương thức không static thì cần. Nhiều người khó nhớ điều này, vì từ "static" thực ra chẳng trực quan lắm.

</template>
</Parallel>

<h2><span class="hh-en">Q: So I can't use my class until I create an instance of an object?</span> <span class="hh-vi">Hỏi: Vậy mình không thể dùng lớp cho tới khi tạo một instance của đối tượng à?</span></h2>

<Parallel>
<template #en>

A: You can use its static methods. But if you have methods that aren't static, then you need an instance before you can use them.

- Q: Then why would I want a method that needs an instance? Why wouldn't I make all my methods static?

A: Because if you have an object that's keeping track of certain data-like Mike's instances of his Navigator class that each kept track of a different route-then you can use each instance's methods to work with that data. So when Mike called his ModifyRouteToAvoid() method in the navigator2 instance, it only affected the route that was stored in that particular instance. It didn't affect the navigator1 or navigator3 objects. That's how he was able to work with three different routes at the same timeand his program could keep track of all of it.

- Q: So how does an instance keep track of data?
- A: Turn the page and find out!

</template>
<template #vi>

Đ: Bạn dùng được các phương thức static của nó. Nhưng nếu có phương thức không static, bạn cần một instance trước khi dùng.

- Hỏi: Vậy thì sao mình lại muốn phương thức cần instance? Sao không làm tất cả thành static?

Đ: Vì nếu bạn có một đối tượng đang theo dõi dữ liệu nhất định — như các instance Navigator của Mike, mỗi cái giữ một lộ trình khác nhau — thì bạn dùng phương thức của từng instance để làm việc với dữ liệu đó. Nên khi Mike gọi ModifyRouteToAvoid() trên instance navigator2, nó chỉ ảnh hưởng tới lộ trình lưu trong đúng instance đó, không đụng tới navigator1 hay navigator3. Nhờ vậy anh xử lý được ba lộ trình cùng lúc và chương trình theo dõi hết.

- Hỏi: Vậy instance lưu trữ dữ liệu bằng cách nào?
- Đ: Lật trang để xem nhé!

</template>
</Parallel>

<h2><span class="hh-en">An instance uses fields to keep track of things</span> <span class="hh-vi">Instance dùng các trường để lưu trữ thông tin</span></h2>

<Parallel>
<template #en>

You change the text on a button by setting its Text property in the IDE. When you do, the IDE adds code like this to the designer: button1.Text = "Text for the button";

Now you know that button1 is an instance of the Button class. What that code does is modify a field for the button1 instance. You can add fields to a class diagram-just draw a horizontal line in the middle of it. Fields go above the line, methods go underneath it.

Technically, it's setting a property. A property is very similar to a field-but we'll get into all that a little later on.

</template>
<template #vi>

Bạn đổi chữ trên nút bấm bằng cách đặt thuộc tính Text trong IDE. Khi làm vậy, IDE thêm code vào designer đại loại: button1.Text = "Text for the button";

Giờ bạn biết button1 là instance của lớp Button. Đoạn code đó sửa một trường (field) của instance button1. Bạn có thể thêm trường vào sơ đồ lớp — chỉ cần kẻ một đường ngang giữa hộp. Trường nằm phía trên đường, phương thức nằm phía dưới.

Về mặt kỹ thuật, đó là đặt một property (thuộc tính). Property rất giống field — nhưng chúng ta sẽ đi sâu sau nhé.

</template>
</Parallel>

<figure id="fig-03-024" data-figs="3.24">
  <img src="/figs-vi/ch03/fig-03-024.jpg" alt="Fig. 3.24" />
  <figcaption><strong>Fig. 3.24</strong> Figure from Chapter 3: Objects: Get Oriented — An instance uses fields to keep track of things<br><strong>Hình 3.24</strong> Hình từ Chương 3: Đối tượng và Định hướng — Instance dùng các trường để lưu trữ thông tin</figcaption>
</figure>

<h2><span class="hh-en">Methods are what an object does. Fields are what the object knows.</span> <span class="hh-vi">Phương thức là những gì đối tượng LÀM. Trường là những gì đối tượng BIẾT.</span></h2>

<Parallel>
<template #en>

When Mike created three instances of Navigator classes, his program created three objects. Each of those objects was used to keep track of a different route. When the program created the navigator2 instance and called its SetDestination() method, it set the destination for that one instance. But it didn't affect the navigator1 instance or the navigator3 instance.

Remember, when you see

</template>
<template #vi>

Khi Mike tạo ba instance của lớp Navigator, chương trình tạo ra ba đối tượng. Mỗi đối tượng dùng để theo dõi một lộ trình khác nhau. Khi chương trình tạo instance navigator2 và gọi SetDestination(), nó đặt đích cho đúng instance đó, không ảnh hưởng tới navigator1 hay navigator3.

Nhớ rằng, khi bạn thấy

</template>
</Parallel>

<figure id="fig-03-025" data-figs="3.25">
  <img src="/figs-vi/ch03/fig-03-025.jpg" alt="Fig. 3.25" />
  <figcaption><strong>Fig. 3.25</strong> Figure from Chapter 3: Objects: Get Oriented — Methods are what an object does. Fields are what the object knows.<br><strong>Hình 3.25</strong> Hình từ Chương 3: Đối tượng và Định hướng — Phương thức là những gì đối tượng LÀM. Trường là những gì đối tượng BIẾT.</figcaption>
</figure>

<figure id="fig-03-026" data-figs="3.26">
  <img src="/figs-vi/ch03/fig-03-026.jpg" alt="Fig. 3.26" />
  <figcaption><strong>Fig. 3.26</strong> Figure from Chapter 3: Objects: Get Oriented — Methods are what an object does. Fields are what the object knows.<br><strong>Hình 3.26</strong> Hình từ Chương 3: Đối tượng và Định hướng — Phương thức là những gì đối tượng LÀM. Trường là những gì đối tượng BIẾT.</figcaption>
</figure>

<h2><span class="hh-en">Thanks for the memory</span> <span class="hh-vi">Cảm ơn vì bộ nhớ</span></h2>

<figure id="fig-03-027" data-figs="3.27">
  <img src="/figs-vi/ch03/fig-03-027.jpg" alt="Fig. 3.27" />
  <figcaption><strong>Fig. 3.27</strong> Figure from Chapter 3: Objects: Get Oriented — Thanks for the memory<br><strong>Hình 3.27</strong> Hình từ Chương 3: Đối tượng và Định hướng — Cảm ơn vì bộ nhớ</figcaption>
</figure>

<Parallel>
<template #en>

When your program creates a new object, it gets added to the heap.

</template>
<template #vi>

Khi chương trình tạo một đối tượng mới, đối tượng được thêm vào heap.

</template>
</Parallel>

<figure id="fig-03-028" data-figs="3.28">
  <img src="/figs-vi/ch03/fig-03-028.jpg" alt="Fig. 3.28" />
  <figcaption><strong>Fig. 3.28</strong> Figure from Chapter 3: Objects: Get Oriented — Thanks for the memory<br><strong>Hình 3.28</strong> Hình từ Chương 3: Đối tượng và Định hướng — Cảm ơn vì bộ nhớ</figcaption>
</figure>

<h2><span class="hh-en">You can use class and method names to make your code intuitive</span> <span class="hh-vi">Bạn có thể dùng tên lớp và tên phương thức để code trực quan hơn</span></h2>

<Parallel>
<template #en>

When you put code in a method, you're making a choice about how to structure your program. Do you use one method? Do you split it into more than one? Or do you even need a method at all? The choices you make about methods can make your code much more intuitive-or, if you're not careful, much more convoluted.

</template>
<template #vi>

Khi bạn đặt code vào một phương thức, bạn đang chọn cách cấu trúc chương trình. Dùng một phương thức? Chia thành nhiều phương thức? Hay thậm chí không cần phương thức nào? Những lựa chọn về phương thức có thể làm code trực quan hơn nhiều — hoặc, nếu không cẩn thận, rối rắm hơn nhiều.

</template>
</Parallel>

<Parallel>
<template #en>

Here's a nice, compact chunk of code. It's from a control program that runs a machine that makes candy bars.

Great developers write code that's easy to understand. Comments can help, but nothing beats choosing intuitive names for your methods, classes, variables, and fields.

</template>
<template #vi>

Đây là một khối code gọn gàng. Nó đến từ một chương trình điều khiển máy làm thanh kẹo.

Lập trình viên giỏi viết code dễ hiểu. Chú thích có thể giúp ích, nhưng chẳng gì bằng việc chọn tên trực quan cho phương thức, lớp, biến và trường.

</template>
</Parallel>

<figure id="fig-03-029" data-figs="3.29">
  <img src="/figs-vi/ch03/fig-03-029.jpg" alt="Fig. 3.29" />
  <figcaption><strong>Fig. 3.29</strong> Figure from Chapter 3: Objects: Get Oriented — You can use class and method names to make your code intuitive<br><strong>Hình 3.29</strong> Hình từ Chương 3: Đối tượng và Định hướng — Bạn có thể dùng tên lớp và tên phương thức để code trực quan hơn</figcaption>
</figure>

<h2><span class="hh-en">Take a second and look at that code. Can you figure out what it does?</span> <span class="hh-vi">Dành một chút nhìn đoạn code đó. Bạn đoán được nó làm gì không?</span></h2>

<Parallel>
<template #en>

Those statements don't give you any hints about why the code's doing what it's doing. In this case, the programmer was happy with the results because she was able to get it all into one method. But making your code as compact as possible isn't really useful! Let's break it up into methods to make it easier to read, and make sure the classes are given names that make sense. But we'll start by figuring out what the code is supposed to do.

</template>
<template #vi>

Những lệnh này chẳng gợi ý gì về lý do code làm việc đó. Trong trường hợp này, lập trình viên hài lòng vì gom được hết vào một phương thức. Nhưng gom code càng ngắn càng tốt lại chẳng hữu ích chút nào! Hãy tách thành các phương thức để dễ đọc hơn, và đảm bảo các lớp có tên hợp lý. Nhưng trước hết, ta cần tìm hiểu code này định làm gì.

</template>
</Parallel>

<Parallel>
<template #en>

How do you figure out what your code is supposed to do? Well, all code is written for a reason. So it's up to you to figure out that reason! In this case, we can look up the page in the specification manual that the programmer followed.

</template>
<template #vi>

Làm sao biết code định làm gì? À, mọi code đều được viết có lý do. Nên nhiệm vụ của bạn là tìm ra lý do đó! Ở đây, ta có thể xem trang trong sổ tay đặc tả mà lập trình viên đã theo.

</template>
</Parallel>

<h2><span class="hh-en">General Electronics Type 5 Candy Bar Maker Specification Manual</span> <span class="hh-vi">Sổ tay đặc tả Máy làm kẹo Type 5 của General Electronics</span></h2>

<Parallel>
<template #en>

The nougat temperature must be checked every 3 minutes by an automated system. If the temperature exceeds 160°C, the candy is too hot, and the system must perform the candy isolation cooling system (CICS) vent procedure.

- Close the trip throttle valve on turbine #2.
- Fill the isolation cooling system with a solid stream of water.
- Vent the water.
- Verify that there is no evidence of air in the system.

3 That page from the manual made it a lot easier to understand the code. It also gave us some great hints about how to make our code easier to understand. Now we know why the conditional test checks the variable t against 160-the manual says that any temperature above 160°C means the nougat is too hot. And it turns out that m was a class that controlled the candy maker, with static methods to check the nougat temperature and check the air system. So let's put the temperature check into a method, and choose names for the class and the methods that make the purpose obvious.

</template>
<template #vi>

Nhiệt độ nougat phải được kiểm tra mỗi 3 phút bằng hệ thống tự động. Nếu nhiệt độ vượt quá 160°C, kẹo quá nóng và hệ thống phải thực hiện quy trình xả của Hệ thống làm nguội cách ly kẹo (CICS).

- Đóng van tiết lưu chuyến tiếp trên tuabin số 2.
- Đổ đầy hệ thống làm nguội cách ly bằng dòng nước liên tục.
- Xả nước.
- Xác nhận không có dấu hiệu không khí trong hệ thống.

3 Trang trong sổ tay giúp hiểu code dễ hơn nhiều. Nó cũng gợi ý cách làm code dễ hiểu hơn. Giờ ta biết vì sao phép kiểm tra so sánh biến t với 160 — sổ tay nói nhiệt độ trên 160°C là nougat quá nóng. Hóa ra m là lớp điều khiển máy làm kẹo, với các phương thức static kiểm tra nhiệt độ nougat và hệ thống không khí. Nên hãy đưa phép kiểm tra nhiệt độ vào một phương thức, và đặt tên lớp, tên phương thức sao cho mục đích rõ ràng.

</template>
</Parallel>

<figure id="fig-03-030" data-figs="3.30">
  <img src="/figs-vi/ch03/fig-03-030.jpg" alt="Fig. 3.30" />
  <figcaption><strong>Fig. 3.30</strong> Figure from Chapter 3: Objects: Get Oriented — General Electronics Type 5 Candy Bar Maker Specification Manual<br><strong>Hình 3.30</strong> Hình từ Chương 3: Đối tượng và Định hướng — Sổ tay đặc tả Máy làm kẹo Type 5 của General Electronics</figcaption>
</figure>

<Parallel>
<template #en>

- What does the specification say to do if the nougat is too hot? It tells us to perform the candy isolation cooling system (or CICS) vent procedure. So let's make another method, and choose an obvious name for the T class (which turns out to control the turbine) and the ics class (which controls the isolation cooling system, and has two static methods to fill and vent the system): 4
- Now the code's a lot more intuitive! Even if you don't know that the CICS vent procedure needs to be run if the nougat is too hot, it's a lot more obvious what this code is doing: 5

</template>
<template #vi>

- Sổ tay bảo làm gì nếu nougat quá nóng? Thực hiện quy trình xả của hệ thống làm nguội cách ly kẹo (CICS). Vậy ta tạo thêm một phương thức, chọn tên rõ ràng cho lớp T (hóa ra điều khiển tuabin) và lớp ics (điều khiển hệ thống làm nguội cách ly, có hai phương thức static đổ đầy và xả): 4
- Giờ code trực quan hơn hẳn! Dù bạn không biết quy trình xả CICS phải chạy khi nougat quá nóng, đoạn code đang làm gì đã rõ hơn nhiều: 5

</template>
</Parallel>

```
public void DoCICSVentProcedure() { Turbine turbineController = new Turbine(); turbineController.CloseTripValve(2); IsolationCoolingSystem.Fill(); IsolationCoolingSystem.Vent(); Maker.CheckAirSystem(); A void return type means the method doesn't return any value at all.
```

```
}
```

```
if (IsNougatTooHot() == true) { DoCICSVentProcedure(); }
```

<Parallel>
<template #en>

You can make your code easier to read and write by thinking about the problem your code was built to solve. If you choose names for your methods that make sense to someone who understands that problem, then your code will be a lot easier to decipher...and develop!

</template>
<template #vi>

Bạn có thể làm code dễ đọc và dễ viết hơn bằng cách nghĩ về bài toán mà code được xây để giải. Nếu đặt tên phương thức sao cho người hiểu bài toán dễ đoán, code bạn sẽ dễ giải mã... và dễ phát triển hơn nhiều.

</template>
</Parallel>

<h2><span class="hh-en">Give your classes a natural structure</span> <span class="hh-vi">Cấp cho các lớp cấu trúc tự nhiên</span></h2>

<Parallel>
<template #en>

Take a second and remind yourself why you want to make your methods intuitive: because every program solves a problem or has a purpose. It might not be a business problem-sometimes a program's purpose (like FlashyThing) is just to be cool or fun! But no matter what your program does, the more you can make your code resemble the problem you're trying to solve, the easier your program will be to write (and read, and repair, and maintain…).

</template>
<template #vi>

Dành một giây nhắc lại lý do muốn phương thức trực quan: vì mọi chương trình đều giải quyết một vấn đề hoặc có một mục đích. Đó không nhất thiết là bài toán kinh doanh — đôi khi mục đích của chương trình (như FlashyThing) chỉ là cho ngầu hay cho vui! Nhưng dù chương trình làm gì, code càng giống bài toán bạn đang giải thì chương trình càng dễ viết (cũng như dễ đọc, dễ sửa, dễ bảo trì…).

</template>
</Parallel>

<figure id="fig-03-031" data-figs="3.31">
  <img src="/figs-vi/ch03/fig-03-031.jpg" alt="Fig. 3.31" />
  <figcaption><strong>Fig. 3.31</strong> Figure from Chapter 3: Objects: Get Oriented — Give your classes a natural structure<br><strong>Hình 3.31</strong> Hình từ Chương 3: Đối tượng và Định hướng — Cấp cho các lớp cấu trúc tự nhiên</figcaption>
</figure>

<h2><span class="hh-en">Let's build a class diagram</span> <span class="hh-vi">Hãy vẽ sơ đồ lớp</span></h2>

<Parallel>
<template #en>

Take another look at the if statement in #5 on the previous page. You already know that statements always live inside methods, which always live inside classes, right? In this case, that if statement was in a method called DoMaintenanceTests(), which is part of the CandyController class. Now take a look at the code and the class diagram. See how they relate to each other?

</template>
<template #vi>

Nhìn lại lệnh if trong mục #5 ở trang trước. Bạn đã biết lệnh luôn nằm trong phương thức, phương thức luôn nằm trong lớp, đúng không? Ở đây, lệnh if nằm trong phương thức DoMaintenanceTests(), thuộc lớp CandyController. Giờ nhìn vào code và sơ đồ lớp. Bạn thấy chúng liên hệ với nhau thế nào chứ?

</template>
</Parallel>

```
class CandyController { public void DoMaintenanceTests() { ... if (IsNougatTooHot() == true) { DoCICSVentProcedure(); } ... } public void DoCICSVentProcedure() ... public boolean IsNougatTooHot() ... }
```

<figure id="fig-03-032" data-figs="3.32">
  <img src="/figs-vi/ch03/fig-03-032.jpg" alt="Fig. 3.32" />
  <figcaption><strong>Fig. 3.32</strong> Figure from Chapter 3: Objects: Get Oriented — Let's build a class diagram<br><strong>Hình 3.32</strong> Hình từ Chương 3: Đối tượng và Định hướng — Hãy vẽ sơ đồ lớp</figcaption>
</figure>

<figure id="fig-03-033" data-figs="3.33">
  <img src="/figs-vi/ch03/fig-03-033.jpg" alt="Fig. 3.33" />
  <figcaption><strong>Fig. 3.33</strong> Figure from Chapter 3: Objects: Get Oriented — Let's build a class diagram<br><strong>Hình 3.33</strong> Hình từ Chương 3: Đối tượng và Định hướng — Hãy vẽ sơ đồ lớp</figcaption>
</figure>

<h2><span class="hh-en">Class diagrams help you organize your classes so they make sense</span> <span class="hh-vi">Sơ đồ lớp giúp bạn tổ chức các lớp cho hợp lý</span></h2>

<Parallel>
<template #en>

Writing out class diagrams makes it a lot easier to spot potential problems in your classes before you write code. Thinking about your classes from a high level before you get into the details can help you come up with a class structure that will make sure your code addresses the problems it solves. It lets you step back and make sure that you're not planning on writing unnecessary or poorly structured classes or methods, and that the ones you do write will be intuitive and easy to use.

</template>
<template #vi>

Viết sơ đồ lớp ra giấy giúp bạn dễ phát hiện lỗi thiết kế tiềm ẩn trước khi viết code. Nghĩ về lớp ở mức tổng quát trước khi đi vào chi tiết giúp bạn đưa ra cấu trúc lớp đảm bảo code giải đúng bài toán. Nó cho bạn lùi lại để kiểm tra xem mình có định viết những lớp hay phương thức thừa hoặc cấu trúc kém không, và những cái thực sự viết có trực quan, dễ dùng không.

</template>
</Parallel>

<figure id="fig-03-034" data-figs="3.34">
  <img src="/figs-vi/ch03/fig-03-034.jpg" alt="Fig. 3.34" />
  <figcaption><strong>Fig. 3.34</strong> Figure from Chapter 3: Objects: Get Oriented — Class diagrams help you organize your classes so they make sense<br><strong>Hình 3.34</strong> Hình từ Chương 3: Đối tượng và Định hướng — Sơ đồ lớp giúp bạn tổ chức các lớp cho hợp lý</figcaption>
</figure>

<figure id="fig-03-035" data-figs="3.35">
  <img src="/figs-vi/ch03/fig-03-035.jpg" alt="Fig. 3.35" />
  <figcaption><strong>Fig. 3.35</strong> Figure from Chapter 3: Objects: Get Oriented — Class diagrams help you organize your classes so they make sense<br><strong>Hình 3.35</strong> Hình từ Chương 3: Đối tượng và Định hướng — Sơ đồ lớp giúp bạn tổ chức các lớp cho hợp lý</figcaption>
</figure>

<Parallel>
<template #en>

v

</template>
<template #vi>

v

</template>
</Parallel>

<h2><span class="hh-en">Class23</span> <span class="hh-vi">Class23</span></h2>

<Parallel>
<template #en>

CandyBarWeight() PrintWrapper() GenerateReport() Go()

</template>
<template #vi>

CandyBarWeight() PrintWrapper() GenerateReport() Go()

</template>
</Parallel>

<h2><span class="hh-en">DeliveryGuy</span> <span class="hh-vi">DeliveryGuy</span></h2>

<Parallel>
<template #en>

AddAPizza() PizzaDelivered() TotalCash() ReturnTime()

</template>
<template #vi>

AddAPizza() PizzaDelivered() TotalCash() ReturnTime()

</template>
</Parallel>

<h2><span class="hh-en">DeliveryGirl</span> <span class="hh-vi">DeliveryGirl</span></h2>

<Parallel>
<template #en>

AddAPizza() PizzaDelivered() TotalCash() ReturnTime()

</template>
<template #vi>

AddAPizza() PizzaDelivered() TotalCash() ReturnTime()

</template>
</Parallel>

<h2><span class="hh-en">CashRegister</span> <span class="hh-vi">CashRegister</span></h2>

<Parallel>
<template #en>

MakeSale()

NoSale()

PumpGas()

Refund()

TotalCashInRegister()

GetTransactionList()

AddCash()

RemoveCash()

Each of these classes has a serious design flaw. Write down what you think is wrong with each class, and how you'd fix it.

This class is part of the candy manufacturing system from earlier.

These two classes are part of a system that a pizza parlor uses to track the pizzas that are out for delivery.

The CashRegister class is part of a program that's used by an automated convenience store checkout system.

</template>
<template #vi>

MakeSale()

NoSale()

PumpGas()

Refund()

TotalCashInRegister()

GetTransactionList()

AddCash()

RemoveCash()

Mỗi lớp sau đây đều có một lỗi thiết kế nghiêm trọng. Hãy ghi lại điều bạn thấy sai ở mỗi lớp và cách bạn sửa.

Lớp này thuộc hệ thống sản xuất kẹo ở trên.

Hai lớp này thuộc hệ thống một tiệm pizza dùng để theo dõi các đơn pizza đang giao.

Lớp CashRegister thuộc chương trình dùng trong hệ thống thu ngân tự động của cửa hàng tiện lợi.

</template>
</Parallel>

<figure id="fig-03-036" data-figs="3.36">
  <img src="/figs-vi/ch03/fig-03-036.jpg" alt="Fig. 3.36" />
  <figcaption><strong>Fig. 3.36</strong> Figure from Chapter 3: Objects: Get Oriented — CashRegister<br><strong>Hình 3.36</strong> Hình từ Chương 3: Đối tượng và Định hướng — CashRegister</figcaption>
</figure>

```
public partial class Form1 : Form { public Form1() { InitializeComponent(); } private void button1_Click(object sender, EventArgs e) { string result = ""; Echo e1 = new Echo(); _________________________ int x = 0; while ( ___________ ) { result = result + e1.Hello() + "\n"; __________________________ if ( ____________ ) { e2.count = e2.count + 1; } if ( ____________ ) { e2.count = e2.count + e1.count; } x = x + 1; } MessageBox.Show(result + "Count: " + e2.count); } } class ____________ { public int _________ = 0; public string ___________ { return "helloooo..."; } }
```

<figure id="fig-03-037" data-figs="3.37">
  <img src="/figs-vi/ch03/fig-03-037.jpg" alt="Fig. 3.37" />
  <figcaption><strong>Fig. 3.37</strong> Figure from Chapter 3: Objects: Get Oriented — CashRegister<br><strong>Hình 3.37</strong> Hình từ Chương 3: Đối tượng và Định hướng — CashRegister</figcaption>
</figure>

<h2><span class="hh-en">Pool Puzzle</span> <span class="hh-vi">Câu đố hồ bơi (Pool Puzzle)</span></h2>

<Parallel>
<template #en>

Your job is to take code snippets from the pool and place them into the blank lines in the code. You may use the same snippet more than once, and you won't need to use all the snippets. Your goal is to make classes that will compile and run and produce the output listed.

</template>
<template #vi>

Nhiệm vụ của bạn là lấy các mảnh code từ "hồ" và đặt vào các dòng trống. Bạn được dùng cùng một mảnh nhiều lần, và không cần dùng hết mọi mảnh. Mục tiêu là tạo các lớp biên dịch, chạy được và cho ra kết quả liệt kê.

</template>
</Parallel>

<h2><span class="hh-en">Output</span> <span class="hh-vi">Kết quả</span></h2>

<figure id="fig-03-038" data-figs="3.38">
  <img src="/figs-vi/ch03/fig-03-038.jpg" alt="Fig. 3.38" />
  <figcaption><strong>Fig. 3.38</strong> Figure from Chapter 3: Objects: Get Oriented — Output<br><strong>Hình 3.38</strong> Hình từ Chương 3: Đối tượng và Định hướng — Kết quả</figcaption>
</figure>

<h2><span class="hh-en">Bonus Question!</span> <span class="hh-vi">Câu hỏi thưởng!</span></h2>

<Parallel>
<template #en>

If the last line of output was 24 instead of 10, how would you complete the puzzle? You can do it by changing just one statement.

you are here 4 127

</template>
<template #vi>

Nếu dòng kết quả cuối là 24 thay vì 10, bạn sẽ hoàn thiện câu đố thế nào? Chỉ cần đổi đúng một lệnh thôi.

you are here 4 127

</template>
</Parallel>

<figure id="fig-03-039" data-figs="3.39">
  <img src="/figs-vi/ch03/fig-03-039.jpg" alt="Fig. 3.39" />
  <figcaption><strong>Fig. 3.39</strong> Figure from Chapter 3: Objects: Get Oriented — Bonus Question!<br><strong>Hình 3.39</strong> Hình từ Chương 3: Đối tượng và Định hướng — Câu hỏi thưởng!</figcaption>
</figure>

<h2><span class="hh-en">Build a class to work with some guys</span> <span class="hh-vi">Xây một lớp để làm việc với mấy anh chàng</span></h2>

<figure id="fig-03-040" data-figs="3.40">
  <img src="/figs-vi/ch03/fig-03-040.jpg" alt="Fig. 3.40" />
  <figcaption><strong>Fig. 3.40</strong> Figure from Chapter 3: Objects: Get Oriented — Build a class to work with some guys<br><strong>Hình 3.40</strong> Hình từ Chương 3: Đối tượng và Định hướng — Xây một lớp để làm việc với mấy anh chàng</figcaption>
</figure>

<h2><span class="hh-en">Create a project for your guys</span> <span class="hh-vi">Tạo dự án cho mấy anh chàng</span></h2>

```
Do this! Create a new Windows Forms Application project (because we'll be using a form). Then use the Solution Explorer to add a new class to it called Guy. Make sure to add "using System. Windows.Forms;" to the top of the Guy class file. Then fill in the Guy class. Here's the code for it: The Guy class has two fields. The Name field is The guy makes sure that you're asking him for a
```

<figure id="fig-03-041" data-figs="3.41">
  <img src="/figs-vi/ch03/fig-03-041.jpg" alt="Fig. 3.41" />
  <figcaption><strong>Fig. 3.41</strong> Figure from Chapter 3: Objects: Get Oriented — Create a project for your guys<br><strong>Hình 3.41</strong> Hình từ Chương 3: Đối tượng và Định hướng — Tạo dự án cho mấy anh chàng</figcaption>
</figure>

```
class Guy { public string Name; public int Cash; public int GiveCash(int amount) { if (amount <= Cash && amount > 0) { Cash -= amount; return amount; } else { MessageBox.Show( "I don't have enough cash to give you " + amount, Name + " says..."); return 0; } } public int ReceiveCash(int amount) { if (amount > 0) { Cash += amount; return amount; } else { MessageBox.Show(amount + " isn't an amount I'll take", Name + " says..."); return 0; } } } a string, and it'll contain the guy's name ("Joe"). And the Cash field is an int, which will keep track of how many bucks are in his pocket. The GiveCash() method has one parameter called amount that you'll use to tell the guy how much cash to give you. He uses an if statement to check whether he has enough cash-if he does, he takes it out of his pocket and returns it as the return value. positive amount of cash-otherwise, he'd add to his cash instead of taking away from it. If the guy doesn't have enough cash, he'll tell you so with a message box, and then he'll make GiveCash() return 0. Be careful with your curly brackets. It's easy to have the wrong number-make sure that every opening bracket has a matching closing bracket. When they're all balanced, the IDE will automatically indent them for you when you type the last closing bracket. The ReceiveCash() method works just like the GiveCash() method. It's passed an amount as a parameter, checks to make sure that amount is greater than zero, and then adds it to his cash. If the amount was positive, then the ReceiveCash() method returns the amount added. If it was zero or negative, the guy shows a message box and then returns 0. What happens if you pass a negative amount to a Guy object's ReceiveCash() or GiveCash() method?
```

<h2><span class="hh-en">Build a form to interact with the guys</span> <span class="hh-vi">Xây biểu mẫu tương tác với mấy anh chàng</span></h2>

<Parallel>
<template #en>

The Guy class is great, but it's just a start. Now put together a form that uses two instances of the Guy class. It's got labels that show you their names and how much cash they have, and buttons to give and take cash from them. They have to get their money from somewhere before they can lend it to each other, so we'll also need to add a bank.

</template>
<template #vi>

Lớp Guy rất hay, nhưng mới chỉ là khởi đầu. Giờ hãy ghép một biểu mẫu dùng hai instance của lớp Guy. Biểu mẫu có nhãn hiện tên và số tiền mặt của họ, cùng nút bấm để cho và nhận tiền. Họ cần có tiền từ đâu đó trước khi cho nhau vay, nên ta cũng cần thêm một ngân hàng.

</template>
</Parallel>

<h2><span class="hh-en">Add two buttons and three labels to your form.</span> <span class="hh-vi">Thêm hai nút bấm và ba nhãn vào biểu mẫu.</span></h2>

<Parallel>
<template #en>

The top two labels show how much cash each guy has. We'll also add a field called bank to the form-the third label shows how much cash is in it. We're going to have you name some of the labels that you drag onto the forms. You can do that by clicking on each label that you want to name and changing its "(Name)" row in the Properties window. That'll make your code a lot easier to read, because you'll be able to use "joesCashLabel" and "bobsCashLabel" instead of "label1" and "label2".

This button will call the Joe object's ReceiveCash() method, passing it 10 as the amount, and subtracting from the form's bank field the cash that Joe receives.

</template>
<template #vi>

Hai nhãn trên cùng hiện số tiền của mỗi anh chàng. Ta cũng thêm một trường tên bank vào biểu mẫu — nhãn thứ ba hiện số tiền trong đó. Chúng tôi sẽ yêu cầu bạn đặt tên cho một số nhãn kéo lên biểu mẫu. Bạn làm bằng cách nhấp từng nhãn cần đặt tên và đổi dòng "(Name)" trong cửa sổ Properties. Nhờ vậy code dễ đọc hơn, vì bạn dùng được "joesCashLabel" và "bobsCashLabel" thay vì "label1" và "label2".

Nút này gọi phương thức ReceiveCash() của đối tượng Joe, truyền 10 làm số tiền, và trừ số tiền Joe nhận được khỏi trường bank của biểu mẫu.

</template>
</Parallel>

<figure id="fig-03-042" data-figs="3.42">
  <img src="/figs-vi/ch03/fig-03-042.jpg" alt="Fig. 3.42" />
  <figcaption><strong>Fig. 3.42</strong> Figure from Chapter 3: Objects: Get Oriented — Add two buttons and three labels to your form.<br><strong>Hình 3.42</strong> Hình từ Chương 3: Đối tượng và Định hướng — Thêm hai nút bấm và ba nhãn vào biểu mẫu.</figcaption>
</figure>

<h2><span class="hh-en">Add fields to your form. 2</span> <span class="hh-vi">Thêm các trường vào biểu mẫu. 2</span></h2>

<Parallel>
<template #en>

Your form will need to keep track of the two guys, so you'll need a field for each of them. Call them joe and bob. Then add a field to the form called bank to keep track of how much money the form has to give to and receive from the guys.

</template>
<template #vi>

Biểu mẫu cần theo dõi hai anh chàng, nên bạn cần một trường cho mỗi người. Gọi là joe và bob. Rồi thêm trường bank vào biểu mẫu để theo dõi số tiền biểu mẫu có thể cho hoặc nhận từ hai anh.

</template>
</Parallel>

```
namespace Your_Project_Name { public partial class Form1 : Form { Guy joe; Guy bob; int bank = 100; public Form1() { InitializeComponent(); } Since we're using Guy objects to keep track of Joe and Bob, you declare their fields in the form using the Guy class.
```

<Parallel>
<template #en>

The amount of cash in the form's bank field goes up and down depending on how much money the form gave to and received from the Guy objects.

Name the top label joesCashLabel, the label underneath it bobsCashLabel, and the bottom label bankCashLabel. You can leave their Text properties alone; we'll add a method to the form to set them.

This button will call the Bob object's GiveCash() method, passing it 5 as the amount, and adding the cash that Bob gives to the form's bank field.

</template>
<template #vi>

Số tiền trong trường bank tăng giảm tùy theo số tiền biểu mẫu đã đưa cho và nhận từ các đối tượng Guy.

Đặt nhãn trên cùng là joesCashLabel, nhãn ngay dưới là bobsCashLabel, nhãn dưới cùng là bankCashLabel. Để nguyên thuộc tính Text của chúng; chúng ta sẽ thêm phương thức vào biểu mẫu để đặt các nhãn này.

Nút này gọi phương thức GiveCash() của đối tượng Bob, truyền 5 làm số tiền, và cộng số tiền Bob đưa vào trường bank của biểu mẫu.

</template>
</Parallel>

<figure id="fig-03-043" data-figs="3.43">
  <img src="/figs-vi/ch03/fig-03-043.jpg" alt="Fig. 3.43" />
  <figcaption><strong>Fig. 3.43</strong> Figure from Chapter 3: Objects: Get Oriented — Add fields to your form. 2<br><strong>Hình 3.43</strong> Hình từ Chương 3: Đối tượng và Định hướng — Thêm các trường vào biểu mẫu. 2</figcaption>
</figure>

<h2><span class="hh-en">Add a method to the form to update the labels.</span> <span class="hh-vi">Thêm phương thức cập nhật các nhãn vào biểu mẫu.</span></h2>

<Parallel>
<template #en>

The labels on the righthand side of the form show how much cash each guy has and how much is in the bank field. So add the UpdateForm() method to keep them up to date-make sure the return type is void to tell C# that the method doesn't return a value. Type this method into the form right underneath where you added the bank field:

</template>
<template #vi>

Các nhãn bên phải biểu mẫu hiện số tiền của mỗi anh và số tiền trong bank. Nên thêm phương thức UpdateForm() để giữ chúng cập nhật — đảm bảo kiểu trả về là void để báo cho C# biết phương thức không trả về giá trị. Gõ phương thức này vào biểu mẫu ngay dưới chỗ bạn thêm trường bank:

</template>
</Parallel>

```
joesCashLabel.Text = joe.Name + " has $" + joe.Cash; bobsCashLabel.Text = bob.Name + " has $" + bob.Cash; bankCashLabel.Text = "The bank has $" + bank;
```

```
public void UpdateForm() { } Notice how the labels are updated using the Guy objects' Name and Cash fields.
```

```
private void button1_Click(object sender, EventArgs e) { if (bank >= 10) { bank -= joe.ReceiveCash(10); UpdateForm(); } else { MessageBox.Show("The bank is out of money."); } } private void button2_Click(object sender, EventArgs e) { bank += bob.GiveCash(5); UpdateForm(); } The "Receive $5 from Bob" button doesn't need to check how much is in the bank, because it'll just add whatever Bob gives back. If Bob's out of money, GiveCash() will return zero. When the user clicks the "Give $10 to Joe" button, the form calls the Joe object's ReceiveCash() method-but only if the bank has enough money. The bank needs at least $10 to give to Joe. If there's not enough, it'll pop up this message box. You already know that you can choose names for controls. Are button1 and button2 really the best names we can find? What names would you choose for these buttons?
```

<Parallel>
<template #en>

This new method is simple. It just updates the three labels by setting their Text properties. You'll have each button call it to keep the labels up to date.

</template>
<template #vi>

Phương thức mới này rất đơn giản. Nó chỉ cập nhật ba nhãn bằng cách đặt thuộc tính Text. Bạn sẽ làm mỗi nút bấm gọi nó để giữ nhãn luôn đúng.

</template>
</Parallel>

<h2><span class="hh-en">Double-click on each button and add the code to interact with the objects.</span> <span class="hh-vi">Nhấp đúp từng nút và thêm code tương tác với các đối tượng.</span></h2>

<Parallel>
<template #en>

Make sure the lefthand button is called button1, and the righthand button is called button2. Then double-click each of the buttons-when you do, the IDE will add two methods called button1\_Click() and button2\_Click() to the form. Add this code to each of them:

</template>
<template #vi>

Đảm bảo nút bên trái tên button1, nút bên phải tên button2. Rồi nhấp đúp từng nút — IDE sẽ thêm hai phương thức button1_Click() và button2_Click() vào biểu mẫu. Thêm code sau vào mỗi phương thức:

</template>
</Parallel>

<figure id="fig-03-044" data-figs="3.44">
  <img src="/figs-vi/ch03/fig-03-044.jpg" alt="Fig. 3.44" />
  <figcaption><strong>Fig. 3.44</strong> Figure from Chapter 3: Objects: Get Oriented — Double-click on each button and add the code to interact with the objects.<br><strong>Hình 3.44</strong> Hình từ Chương 3: Đối tượng và Định hướng — Nhấp đúp từng nút và thêm code tương tác với các đối tượng.</figcaption>
</figure>

<h2><span class="hh-en">Start Joe out with $50 and start Bob out with $100.</span> <span class="hh-vi">Cho Joe bắt đầu với 50 đô la và Bob với 100 đô la.</span></h2>

<Parallel>
<template #en>

It's up to you to figure out how to get Joe and Bob to start out with their Cash and Name fields set properly. Put it right underneath InitializeComponent() in the form. That's part of that designer-generated method that gets run once, when the form is first initialized. Once you've done that, click both buttons a number of times-make sure that one button takes $10 from the bank and adds it to Joe, and the other takes $5 from Bob and adds it to the bank.

</template>
<template #vi>

Tự bạn tìm cách để Joe và Bob bắt đầu với trường Cash và Name được đặt đúng. Đặt ngay dưới InitializeComponent() trong biểu mẫu. Đó là một phần của phương thức do designer sinh, chỉ chạy một lần khi biểu mẫu được khởi tạo lần đầu. Xong rồi, nhấn cả hai nút vài lần — đảm bảo một nút lấy 10 đô la từ bank cộng cho Joe, nút kia lấy 5 đô la từ Bob cộng vào bank.

</template>
</Parallel>

<figure id="fig-03-045" data-figs="3.45">
  <img src="/figs-vi/ch03/fig-03-045.jpg" alt="Fig. 3.45" />
  <figcaption><strong>Fig. 3.45</strong> Figure from Chapter 3: Objects: Get Oriented — Start Joe out with $50 and start Bob out with $100.<br><strong>Hình 3.45</strong> Hình từ Chương 3: Đối tượng và Định hướng — Cho Joe bắt đầu với 50 đô la và Bob với 100 đô la.</figcaption>
</figure>

```
public Form1() { InitializeComponent(); // Initialize joe and bob here! } Add the lines of code here to create the two objects and set their Name and Cash fields.
```

<figure id="fig-03-046" data-figs="3.46">
  <img src="/figs-vi/ch03/fig-03-046.jpg" alt="Fig. 3.46" />
  <figcaption><strong>Fig. 3.46</strong> Figure from Chapter 3: Objects: Get Oriented — Start Joe out with $50 and start Bob out with $100.<br><strong>Hình 3.46</strong> Hình từ Chương 3: Đối tượng và Định hướng — Cho Joe bắt đầu với 50 đô la và Bob với 100 đô la.</figcaption>
</figure>

<Parallel>
<template #en>

It's up to you to figure out how to get Joe and Bob to start out with their Cash and Name fields set properly. Put it right underneath InitializeComponent() in the

</template>
<template #vi>

Tự bạn tìm cách để Joe và Bob bắt đầu với trường Cash và Name được đặt đúng. Đặt ngay dưới InitializeComponent() trong

</template>
</Parallel>

```
form. public Form1() { InitializeComponent(); bob = new Guy(); bob.Name = "Bob"; bob.Cash = 100; joe = new Guy(); joe.Name = "Joe"; joe.Cash = 50; UpdateForm(); } Here's where we set up the first instance of Guy. The first line creates the object, and the next two set its fields. Then we do the same for the second instance of the Guy class. Make sure you call UpdateForm() so the labels look right when the form first pops up.
```

<h2><span class="hh-en">Q: Why doesn't the solution start with "Guy bob = new Guy()"? Why did you leave off the first "Guy"?</span> <span class="hh-vi">Hỏi: Sao lời giải không bắt đầu bằng "Guy bob = new Guy()"? Sao bỏ chữ "Guy" đầu tiên đi?</span></h2>

<Parallel>
<template #en>

A: Because you already declared the bob field at the top of the form. Remember how the statement "int i = 5;" is the same as the two statements "int i" and "i = 5;"? This is the same thing. You could try to declare the bob field in one line like this: "Guy bob = new Guy();". But you already have the first part of that statement ("Guy bob;") at the top of your form. So you only need the second half of the line, the part that sets the bob field to create a new instance of Guy().

Q: OK, so then why not get rid of the "Guy bob;" line at the top of the form?

A: Then a variable called bob will only exist inside that special "public Form1()" method. When you declare a variable inside a method, it's only valid inside the method-you can't access it from any other method. But when you declare it outside of your method but inside the form or a class that you added, then you've added a field accessible from any other method inside the form.

</template>
<template #vi>

Đ: Vì bạn đã khai báo trường bob ở đầu biểu mẫu rồi. Nhớ không, lệnh "int i = 5;" tương đương với hai lệnh "int i" và "i = 5;"? Cũng giống vậy. Bạn có thể thử khai báo trường bob trong một dòng: "Guy bob = new Guy();". Nhưng phần đầu của lệnh đó ("Guy bob;") đã có ở đầu biểu mẫu rồi. Nên bạn chỉ cần nửa sau, phần gán bob thành một instance mới của Guy().

Hỏi: Ừ, vậy sao không bỏ luôn dòng "Guy bob;" ở đầu biểu mẫu đi?

Đ: Khi đó biến bob chỉ tồn tại bên trong phương thức đặc biệt "public Form1()". Biến khai báo trong phương thức chỉ hợp lệ trong phương thức đó — không truy cập được từ phương thức khác. Nhưng khai báo ngoài phương thức, bên trong biểu mẫu hoặc lớp bạn thêm, thì bạn đã tạo một trường truy cập được từ mọi phương thức trong biểu mẫu.

</template>
</Parallel>

<figure id="fig-03-047" data-figs="3.47">
  <img src="/figs-vi/ch03/fig-03-047.jpg" alt="Fig. 3.47" />
  <figcaption><strong>Fig. 3.47</strong> Figure from Chapter 3: Objects: Get Oriented — Q: Why doesn't the solution start with "Guy bob = new Guy()"? Why did you leave off the first "Guy"?<br><strong>Hình 3.47</strong> Hình từ Chương 3: Đối tượng và Định hướng — Hỏi: Sao lời giải không bắt đầu bằng "Guy bob = new Guy()"? Sao bỏ chữ "Guy" đầu tiên đi?</figcaption>
</figure>

<Parallel>
<template #en>

- Make sure you save the project now-we'll come back to it in a few pages.
- Q: What happens if I don't leave off that first "Guy"? What if it's Guy bob = new Guy() instead of bob = new Guy()?

A: You'll run into problems-your form won't work, because it won't ever set the form's bob variable. If you have this code at the top of your form:

</template>
<template #vi>

- Nhớ lưu dự án ngay bây giờ — vài trang nữa ta quay lại. / - Hỏi: Điều gì xảy ra nếu mình không bỏ chữ "Guy" đầu tiên? Nếu viết Guy bob = new Guy() thay vì bob = new Guy() thì sao?

Đ: Bạn sẽ gặp rắc rối — biểu mẫu không chạy đúng, vì biến bob của biểu mẫu không bao giờ được gán. Nếu có code này ở đầu biểu mẫu:

</template>
</Parallel>

```
public partial class Form1 : Form { Guy bob;
```

<Parallel>
<template #en>

and then you have this code later on, inside a method:

</template>
<template #vi>

rồi sau đó, bên trong một phương thức, bạn có code này:

</template>
</Parallel>

```
Guy bob = new Guy();
```

<Parallel>
<template #en>

then you've declared two variables. It's a little confusing, because they both have the same name. But one of them is valid throughout the entire form, and the other one-the new one you added-is only valid inside the method. The next line (bob.Name = "Bob";) only updates that local variable, and doesn't touch the one in the form. So when you try to run your code, it'll give you a nasty error message ("NullReferenceException not handled"), which just means you tried to use an object before you created it with new.

</template>
<template #vi>

thì bạn đã khai báo hai biến. Hơi rối vì cả hai cùng tên. Nhưng một cái hợp lệ trong suốt biểu mẫu, còn cái kia — cái mới thêm — chỉ hợp lệ trong phương thức. Dòng tiếp theo (bob.Name = "Bob";) chỉ cập nhật biến cục bộ đó, không đụng tới biến của biểu mẫu. Nên khi chạy, bạn sẽ gặp thông báo lỗi khó chịu ("NullReferenceException not handled"), nghĩa là bạn cố dùng một đối tượng trước khi tạo nó bằng new.

</template>
</Parallel>

<h2><span class="hh-en">There's an easier way to initialize objects</span> <span class="hh-vi">Có cách dễ hơn để khởi tạo đối tượng</span></h2>

<Parallel>
<template #en>

Almost every object that you create needs to be initialized in some way. And the Guy object is no exception-it's useless until you set its Name and Cash fields. It's so common to have to initialize fields that C# gives you a shortcut for doing it called an object initializer. And the IDE's IntelliSense will help you do it.

- wrote to initialize Joe's Guy object. 1

</template>
<template #vi>

Gần như mọi đối tượng bạn tạo đều cần khởi tạo bằng cách nào đó. Guy cũng không ngoại lệ — nó vô dụng cho tới khi bạn đặt các trường Name và Cash. Chuyện phải khởi tạo trường phổ biến đến mức C# cung cấp một lối tắt gọi là object initializer. IntelliSense của IDE sẽ giúp bạn viết nó.

- đã viết để khởi tạo đối tượng Guy của Joe. 1

</template>
</Parallel>

```
joe = new Guy(); joe.Cash = 50;
```

```
joe.Name = "Joe"; Here's the original code that you
```

<Parallel>
<template #en>

Object initializers save you time and make your code more compact and easier to read…and the IDE helps you write them.

- joe = new Guy() { Delete the second two lines and the semicolon after "Guy()," and add a right curly bracket. 2
- Press space. As soon as you do, the IDE pops up an IntelliSense window that shows you all of the fields that you're able to initialize. 3 joe = new Guy() {
- joe = new Guy() { Cash = 50 Press Tab to tell it to add the Cash field. Then set it equal to 50. 4
- Type in a comma. As soon as you do, the other field shows up. 5
- joe = new Guy() { Cash = 50,
- Finish the object initializer. Now you've saved yourself two lines of code! 6
- joe = new Guy() { Cash = 50, Name = "Joe" }; This new declaration does exactly the same thing as the three lines of code you wrote originally. It's just shorter and easier to read.

</template>
<template #vi>

Object initializer giúp tiết kiệm thời gian, làm code gọn và dễ đọc hơn… và IDE giúp bạn viết.

- joe = new Guy() { Xóa hai dòng sau và dấu chấm phẩy sau "Guy()," rồi thêm dấu ngoặc nhọn đóng. 2
- Nhấn phím cách. Ngay lập tức IDE bật cửa sổ IntelliSense liệt kê mọi trường bạn có thể khởi tạo. 3 joe = new Guy() {
- joe = new Guy() { Cash = 50 Nhấn Tab để IDE thêm trường Cash. Rồi gán bằng 50. 4
- Gõ dấu phẩy. Ngay lập tức trường còn lại hiện ra. 5
- joe = new Guy() { Cash = 50,
- Hoàn thiện object initializer. Giờ bạn tiết kiệm được hai dòng code! 6
- joe = new Guy() { Cash = 50, Name = "Joe" }; Khai báo mới này làm đúng y hệt ba dòng code bạn viết ban đầu. Chỉ ngắn gọn và dễ đọc hơn.

</template>
</Parallel>

<figure id="fig-03-048" data-figs="3.48">
  <img src="/figs-vi/ch03/fig-03-048.jpg" alt="Fig. 3.48" />
  <figcaption><strong>Fig. 3.48</strong> Figure from Chapter 3: Objects: Get Oriented — There's an easier way to initialize objects<br><strong>Hình 3.48</strong> Hình từ Chương 3: Đối tượng và Định hướng — Có cách dễ hơn để khởi tạo đối tượng</figcaption>
</figure>

<figure id="fig-03-049" data-figs="3.49">
  <img src="/figs-vi/ch03/fig-03-049.jpg" alt="Fig. 3.49" />
  <figcaption><strong>Fig. 3.49</strong> Figure from Chapter 3: Objects: Get Oriented — There's an easier way to initialize objects<br><strong>Hình 3.49</strong> Hình từ Chương 3: Đối tượng và Định hướng — Có cách dễ hơn để khởi tạo đối tượng</figcaption>
</figure>

<Parallel>
<template #en>

You used an object initializer in your "Save the Humans" game. Flip back and see if you can spot it!

</template>
<template #vi>

Bạn đã dùng object initializer trong trò "Save the Humans". Lật lại xem có nhận ra không!

</template>
</Parallel>

<h2><span class="hh-en">A few ideas for designing intuitive classes</span> <span class="hh-vi">Vài ý tưởng thiết kế lớp trực quan</span></h2>

<Parallel>
<template #en>

- ± You're building your program to solve a problem.

Spend some time thinking about that problem. Does it break down into pieces easily? How would you explain that problem to someone else? These are good things to think about when designing your classes.

It'd be great if I could compare a few routes and figure out which is fastest...

- ± What real-world things will your program use?

A program to help a zookeeper track her animals' feeding schedules might have classes for different kinds of food and types of animals.

</template>
<template #vi>

- ± Bạn xây chương trình để giải quyết một vấn đề.

Dành thời gian suy nghĩ về vấn đề đó. Nó có dễ chia thành từng phần không? Bạn sẽ giải thích vấn đề ấy cho người khác thế nào? Đó là những điều đáng nghĩ khi thiết kế lớp.

Ước gì mình so sánh được vài lộ trình và tìm ra lộ trình nhanh nhất…

- ± Chương trình sẽ dùng những sự vật thực tế nào?

Một chương trình giúp người quản lý sở thú theo dõi lịch cho ăn của các con vật có thể có lớp cho từng loại thức ăn và từng loài động vật.

</template>
</Parallel>

<figure id="fig-03-050" data-figs="3.50">
  <img src="/figs-vi/ch03/fig-03-050.jpg" alt="Fig. 3.50" />
  <figcaption><strong>Fig. 3.50</strong> Figure from Chapter 3: Objects: Get Oriented — A few ideas for designing intuitive classes<br><strong>Hình 3.50</strong> Hình từ Chương 3: Đối tượng và Định hướng — Vài ý tưởng thiết kế lớp trực quan</figcaption>
</figure>

<Parallel>
<template #en>

- ± Use descriptive names for classes and methods.

Someone should be able to figure out what your classes and methods do just by looking at their names.

</template>
<template #vi>

- ± Dùng tên mô tả cho lớp và phương thức.

Người khác chỉ cần nhìn vào tên là đoán được lớp và phương thức của bạn làm gì.

</template>
</Parallel>

<figure id="fig-03-051" data-figs="3.51">
  <img src="/figs-vi/ch03/fig-03-051.jpg" alt="Fig. 3.51" />
  <figcaption><strong>Fig. 3.51</strong> Figure from Chapter 3: Objects: Get Oriented — A few ideas for designing intuitive classes<br><strong>Hình 3.51</strong> Hình từ Chương 3: Đối tượng và Định hướng — Vài ý tưởng thiết kế lớp trực quan</figcaption>
</figure>

<Parallel>
<template #en>

- ± Look for similarities between classes.

Sometimes two classes can be combined into one if they're really similar. The candy manufacturing system might have three or four turbines, but there's only one method for closing the trip valve that takes the turbine number as a parameter.

</template>
<template #vi>

- ± Tìm điểm giống nhau giữa các lớp.

Đôi khi hai lớp có thể gộp thành một nếu chúng thật sự giống nhau. Hệ thống sản xuất kẹo có thể có ba hay bốn tuabin, nhưng chỉ cần một phương thức đóng van chuyến tiếp nhận số tuabin làm tham số.

</template>
</Parallel>

<figure id="fig-03-052" data-figs="3.52">
  <img src="/figs-vi/ch03/fig-03-052.jpg" alt="Fig. 3.52" />
  <figcaption><strong>Fig. 3.52</strong> Figure from Chapter 3: Objects: Get Oriented — A few ideas for designing intuitive classes<br><strong>Hình 3.52</strong> Hình từ Chương 3: Đối tượng và Định hướng — Vài ý tưởng thiết kế lớp trực quan</figcaption>
</figure>

<figure id="fig-03-053" data-figs="3.53">
  <img src="/figs-vi/ch03/fig-03-053.jpg" alt="Fig. 3.53" />
  <figcaption><strong>Fig. 3.53</strong> Figure from Chapter 3: Objects: Get Oriented — A few ideas for designing intuitive classes<br><strong>Hình 3.53</strong> Hình từ Chương 3: Đối tượng và Định hướng — Vài ý tưởng thiết kế lớp trực quan</figcaption>
</figure>

<figure id="fig-03-054" data-figs="3.54">
  <img src="/figs-vi/ch03/fig-03-054.jpg" alt="Fig. 3.54" />
  <figcaption><strong>Fig. 3.54</strong> Figure from Chapter 3: Objects: Get Oriented — A few ideas for designing intuitive classes<br><strong>Hình 3.54</strong> Hình từ Chương 3: Đối tượng và Định hướng — Vài ý tưởng thiết kế lớp trực quan</figcaption>
</figure>

<figure id="fig-03-055" data-figs="3.55">
  <img src="/figs-vi/ch03/fig-03-055.jpg" alt="Fig. 3.55" />
  <figcaption><strong>Fig. 3.55</strong> Figure from Chapter 3: Objects: Get Oriented — A few ideas for designing intuitive classes<br><strong>Hình 3.55</strong> Hình từ Chương 3: Đối tượng và Định hướng — Vài ý tưởng thiết kế lớp trực quan</figcaption>
</figure>

<Parallel>
<template #en>

Add buttons to the "Fun with Joe and Bob" program to make the guys give each other cash.

</template>
<template #vi>

Thêm nút bấm vào chương trình "Vui vẻ với Joe và Bob" để hai anh chuyển tiền cho nhau.

</template>
</Parallel>

<h2><span class="hh-en">Use an object initializer to initialize Bob's instance of Guy.</span> <span class="hh-vi">Dùng object initializer để khởi tạo instance Guy của Bob.</span></h2>

<Parallel>
<template #en>

You've already done it with Joe. Now make Bob's instance work with an object initializer too.

If you already clicked the button, just delete it, add it back to your form, and rename it. Then delete the old button3\_Click() method that the IDE added before, and use the new method it adds now.

- Add two more buttons to your form. The first button tells Joe to give 10 bucks to Bob, and the second tells Bob to give 5 bucks back to Joe. Before you double-click on the button, go to the Properties window and change each button's name using the "(Name)" row-it's at the top of the list of properties. Name the first button joeGivesToBob, and the second one bobGivesToJoe. 2

</template>
<template #vi>

Bạn đã làm với Joe. Giờ làm cho instance của Bob cũng dùng object initializer.

Nếu bạn đã nhấn nút, cứ xóa đi, thêm lại vào biểu mẫu rồi đổi tên. Rồi xóa phương thức button3_Click() cũ IDE đã thêm và dùng phương thức mới nó vừa tạo.

- Thêm hai nút nữa vào biểu mẫu. Nút đầu bảo Joe đưa 10 đô la cho Bob, nút hai bảo Bob trả 5 đô la lại cho Joe. Trước khi nhấp đúp vào nút, vào cửa sổ Properties và đổi tên từng nút ở dòng "(Name)" — nằm đầu danh sách thuộc tính. Đặt nút đầu là joeGivesToBob, nút hai là bobGivesToJoe. 2

</template>
</Parallel>

<figure id="fig-03-056" data-figs="3.56">
  <img src="/figs-vi/ch03/fig-03-056.jpg" alt="Fig. 3.56" />
  <figcaption><strong>Fig. 3.56</strong> Figure from Chapter 3: Objects: Get Oriented — Use an object initializer to initialize Bob's instance of Guy.<br><strong>Hình 3.56</strong> Hình từ Chương 3: Đối tượng và Định hướng — Dùng object initializer để khởi tạo instance Guy của Bob.</figcaption>
</figure>

<h2><span class="hh-en">3</span> <span class="hh-vi">3</span></h2>

<Parallel>
<template #en>

- Make the buttons work.

Double-click on the joeGivesToBob button in the designer. The IDE will add a method to the form called joeGivesToBob\_Click() that gets run any time the button's clicked. Fill in that method to make Joe give 10 bucks to Bob. Then doubleclick on the other button and fill in the new bobGivesToJoe\_Click() method that the IDE creates so that Bob gives 5 bucks to Joe. Make sure the form updates itself after the cash changes hands.

Here's a tip for designing your forms. You can use these buttons on the IDE's toolbar in the form designer to align controls, make them equal sizes, space them evenly, and bring them to the front or back.

</template>
<template #vi>

- Làm các nút hoạt động.

Nhấp đúp nút joeGivesToBob trong designer. IDE thêm phương thức joeGivesToBob_Click() chạy mỗi khi nút được nhấn. Điền vào để Joe đưa 10 đô la cho Bob. Rồi nhấp đúp nút kia, điền bobGivesToJoe_Click() để Bob đưa 5 đô la cho Joe. Đảm bảo biểu mẫu tự cập nhật sau khi tiền đổi tay.

Mẹo thiết kế biểu mẫu: bạn có thể dùng các nút trên thanh công cụ của IDE trong form designer để căn chỉnh điều khiển, làm bằng kích thước, chia khoảng đều và đưa lên trước/đẩy ra sau.

</template>
</Parallel>

<figure id="fig-03-057" data-figs="3.57">
  <img src="/figs-vi/ch03/fig-03-057.jpg" alt="Fig. 3.57" />
  <figcaption><strong>Fig. 3.57</strong> Figure from Chapter 3: Objects: Get Oriented — 3<br><strong>Hình 3.57</strong> Hình từ Chương 3: Đối tượng và Định hướng — 3</figcaption>
</figure>

<Parallel>
<template #en>

Add buttons to the "Fun with Joe and Bob" program to make the guys give each other cash.

</template>
<template #vi>

Thêm nút bấm vào chương trình "Vui vẻ với Joe và Bob" để hai anh chuyển tiền cho nhau.

</template>
</Parallel>

```
public partial class Form1 : Form { Guy joe; Guy bob; int bank = 100; public Form1() { InitializeComponent(); bob = new Guy() { Cash = 100, Name = "Bob" }; joe = new Guy() { Cash = 50, Name = "Joe" }; UpdateForm(); } public void UpdateForm() { joesCashLabel.Text = joe.Name + " has $" + joe.Cash; bobsCashLabel.Text = bob.Name + " has $" + bob.Cash; bankCashLabel.Text = "The bank has $" + bank; } private void button1_Click(object sender, EventArgs e) { if (bank >= 10) { bank -= joe.ReceiveCash(10); UpdateForm(); } else { MessageBox.Show("The bank is out of money."); } } private void button2_Click(object sender, EventArgs e) { bank += bob.GiveCash(5); UpdateForm(); } private void joeGivesToBob_Click(object sender, EventArgs e) { bob.ReceiveCash(joe.GiveCash(10)); UpdateForm(); } private void bobGivesToJoe_Click(object sender, EventArgs e) { joe.ReceiveCash(bob.GiveCash(5)); UpdateForm(); } } Here are the object initializers for the two instances of the Guy class. Bob gets initialized with 100 bucks and his name. The trick here is thinking through who's giving the cash and who's receiving it. Take a close look at how the Guy methods are being called. The results returned by GiveCash() are pumped right into ReceiveCash() as its parameter. To make Joe give cash to Bob, we call Joe's GiveCash() method and send its results into Bob's ReceiveCash() method.
```

<h2><span class="hh-en">Across</span> <span class="hh-vi">Ngang</span></h2>

<figure id="fig-03-058" data-figs="3.58">
  <img src="/figs-vi/ch03/fig-03-058.jpg" alt="Fig. 3.58" />
  <figcaption><strong>Fig. 3.58</strong> Figure from Chapter 3: Objects: Get Oriented — Across<br><strong>Hình 3.58</strong> Hình từ Chương 3: Đối tượng và Định hướng — Ngang</figcaption>
</figure>

<figure id="fig-03-059" data-figs="3.59">
  <img src="/figs-vi/ch03/fig-03-059.jpg" alt="Fig. 3.59" />
  <figcaption><strong>Fig. 3.59</strong> Figure from Chapter 3: Objects: Get Oriented — Across<br><strong>Hình 3.59</strong> Hình từ Chương 3: Đối tượng và Định hướng — Ngang</figcaption>
</figure>

<Parallel>
<template #en>

It's time to give your left brain a break, and put that right brain to work: all the words are object-related and from this chapter.

Across 2. If a method's return type is \_\_\_\_\_, it doesn't return anything. 2. If a method's return type is \_\_\_\_\_, it doesn't return anything 7. An object's fields define its \_\_\_\_\_\_\_ 9. A good method \_\_\_\_\_\_\_\_\_\_ makes it clear what the 7. An object's fields define its \_\_\_\_\_\_\_ method does.

10. Where objects live 11. What you use to build an object 13. What you use to pass information into a method 9. A good method \_\_\_\_\_\_\_\_\_\_ makes it clear what the method does 14. The statement you use to create an object 15. A special kind of field that's used by the form 10. Where objects live 2. controls 11. What you use to build an object 13. What you use to pass information into a method 14. The statement you use to create an object 15. Used to set an attribute on controls and other classes

</template>
<template #vi>

Đến lúc cho não trái nghỉ một chút, và bảo não phải làm việc: toàn bộ từ vựng đều liên quan đến đối tượng và lấy từ chương này.

Ngang 2. Nếu kiểu trả về của phương thức là _____, nó không trả về gì cả. 2. Nếu kiểu trả về của phương thức là _____, nó không trả về gì 7. Các trường của đối tượng định nghĩa _______ 9. Tên tốt của phương thức __________ làm rõ phương thức 7. Các trường của đối tượng định nghĩa _______ làm gì.

10. Nơi đối tượng nằm 11. Thứ bạn dùng để xây đối tượng 13. Thứ bạn dùng để truyền thông tin vào phương thức 9. Tên tốt của phương thức __________ làm rõ phương thức làm gì 14. Lệnh bạn dùng để tạo đối tượng 15. Một loại trường đặc biệt do biểu mẫu dùng 10. Nơi đối tượng nằm 2. controls 11. Thứ bạn dùng để xây đối tượng 13. Thứ bạn dùng để truyền thông tin vào phương thức 14. Lệnh bạn dùng để tạo đối tượng 15. Dùng để đặt thuộc tính trên điều khiển và các lớp khác

</template>
</Parallel>

<figure id="fig-03-060" data-figs="3.60">
  <img src="/figs-vi/ch03/fig-03-060.jpg" alt="Fig. 3.60" />
  <figcaption><strong>Fig. 3.60</strong> Figure from Chapter 3: Objects: Get Oriented — Across<br><strong>Hình 3.60</strong> Hình từ Chương 3: Đối tượng và Định hướng — Ngang</figcaption>
</figure>

<h2><span class="hh-en">Down Down</span> <span class="hh-vi">Dọc Dọc</span></h2>

<Parallel>
<template #en>

1. This form control lets the user choose a number from a range you set. 3. It's a great idea to create a class \_\_\_\_\_\_\_\_ on paper before you start writing code 1. This form control lets the user choose a number from a range you set 4. What an object uses to keep track of what it knows 5. These define what an object does 6. An object's methods define its \_\_\_\_\_\_\_\_ 3. It's a great idea to create a class \_\_\_\_\_\_\_\_ on paper before you start writing code 7. Don't use this keyword in your class declaration if

- you want to be able to create instances of it 4. An object uses this to keep track of what it knows

8. An object is an \_\_\_\_\_\_\_\_\_\_\_\_\_\_ of a class 12. This statement tells a method to immediately exit, 5. These define what an object does and specifies the value that should be passed back to

- the statement that called the method. 6. An object's methods define its \_\_\_\_\_\_\_\_

7. Don't use this keyword in your class declaration if you want to be able to create instances of it

</template>
<template #vi>

1. Điều khiển biểu mẫu này cho người dùng chọn một số trong phạm vi bạn đặt. 3. Rất nên vẽ sơ đồ lớp ________ trên giấy trước khi bắt đầu viết code 1. Điều khiển biểu mẫu này cho người dùng chọn một số trong phạm vi bạn đặt 4. Thứ đối tượng dùng để theo dõi những gì nó biết 5. Những thứ định nghĩa đối tượng làm gì 6. Phương thức của đối tượng định nghĩa ________ 3. Rất nên vẽ sơ đồ lớp ________ trên giấy trước khi bắt đầu viết code 7. Đừng dùng từ khóa này trong khai báo lớp nếu /- bạn muốn tạo được instance của nó 4. Đối tượng dùng thứ này để theo dõi những gì nó biết

8. Một đối tượng là một ______________ của một lớp 12. Lệnh này bảo phương thức thoát ngay và /- chỉ định giá trị cần trả về cho lệnh đã gọi phương thức. 5. Những thứ định nghĩa đối tượng làm gì 6. Phương thức của đối tượng định nghĩa ________

7. Đừng dùng từ khóa này trong khai báo lớp nếu bạn muốn tạo được instance của nó

</template>
</Parallel>

<Parallel>
<template #en>

8. An object is an \_\_\_\_\_\_\_\_\_\_\_\_\_\_ of a class 12. This statement tells a method to immediately exit, and can specify the value that should be passed back to the statement that called the method

</template>
<template #vi>

8. Một đối tượng là một ______________ của một lớp 12. Lệnh này bảo phương thức thoát ngay, và chỉ định giá trị cần trả về cho lệnh đã gọi phương thức

</template>
</Parallel>

<figure id="fig-03-061" data-figs="3.61">
  <img src="/figs-vi/ch03/fig-03-061.jpg" alt="Fig. 3.61" />
  <figcaption><strong>Fig. 3.61</strong> Figure from Chapter 3: Objects: Get Oriented — Down Down<br><strong>Hình 3.61</strong> Hình từ Chương 3: Đối tượng và Định hướng — Dọc Dọc</figcaption>
</figure>

<figure id="fig-03-062" data-figs="3.62">
  <img src="/figs-vi/ch03/fig-03-062.jpg" alt="Fig. 3.62" />
  <figcaption><strong>Fig. 3.62</strong> Figure from Chapter 3: Objects: Get Oriented — Down Down<br><strong>Hình 3.62</strong> Hình từ Chương 3: Đối tượng và Định hướng — Dọc Dọc</figcaption>
</figure>

<h2><span class="hh-en">Objectcross Solution</span> <span class="hh-vi">Đáp án Objectcross</span></h2>

<figure id="fig-03-063" data-figs="3.63">
  <img src="/figs-vi/ch03/fig-03-063.jpg" alt="Fig. 3.63" />
  <figcaption><strong>Fig. 3.63</strong> Figure from Chapter 3: Objects: Get Oriented — Objectcross Solution<br><strong>Hình 3.63</strong> Hình từ Chương 3: Đối tượng và Định hướng — Đáp án Objectcross</figcaption>
</figure>

<Parallel>
<template #en>

Across 2. If a method's return type is \_\_\_\_\_, it doesn't return anything. [void]

7. An object's fields define its \_\_\_\_\_\_\_ [state]

9. A good method \_\_\_\_\_\_\_\_\_\_ makes it clear what the method does. [name]

10. Where objects live [heap]

11. What you use to build an object [class]

13. What you use to pass information into a method [parameters]

14. The statement you use to create an object [new]

15. A special kind of field that's used by the form controls [property]

Down 1. This form control lets the user choose a number from a range you set. [numericupdown]

3. It's a great idea to create a class \_\_\_\_\_\_\_\_ on paper before you start writing code [diagram]

4. What an object uses to keep track of what it knows [field]

5. These define what an object does [methods]

6. An object's methods define its \_\_\_\_\_\_\_\_ [behavior]

7. Don't use this keyword in your class declaration if you want to be able to create instances of it [static]

</template>
<template #vi>

Ngang 2. Nếu kiểu trả về của phương thức là _____, nó không trả về gì cả. [void]

7. Các trường của đối tượng định nghĩa _______ [state]

9. Tên tốt của phương thức __________ làm rõ phương thức làm gì. [name]

10. Nơi đối tượng nằm [heap]

11. Thứ bạn dùng để xây đối tượng [class]

13. Thứ bạn dùng để truyền thông tin vào phương thức [parameters]

14. Lệnh bạn dùng để tạo đối tượng [new]

15. Một loại trường đặc biệt do điều khiển biểu mẫu dùng [property]

Dọc 1. Điều khiển biểu mẫu này cho người dùng chọn một số trong phạm vi bạn đặt. [numericupdown]

3. Rất nên vẽ sơ đồ lớp ________ trên giấy trước khi bắt đầu viết code [diagram]

4. Thứ đối tượng dùng để theo dõi những gì nó biết [field]

5. Những thứ định nghĩa đối tượng làm gì [methods]

6. Phương thức của đối tượng định nghĩa ________ [behavior]

7. Đừng dùng từ khóa này trong khai báo lớp nếu bạn muốn tạo được instance của nó [static]

</template>
</Parallel>

<Parallel>
<template #en>

8. An object is an \_\_\_\_\_\_\_\_\_\_\_\_\_\_ of a class [instance]

12. This statement tells a method to immediately exit, and specifies the value that should be passed back to the statement that called the method. [return]

</template>
<template #vi>

8. Một đối tượng là một ______________ của một lớp [instance]

12. Lệnh này bảo phương thức thoát ngay, và chỉ định giá trị cần trả về cho lệnh đã gọi phương thức. [return]

</template>
</Parallel>
