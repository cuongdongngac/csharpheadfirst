---
title: "Chapter 4: Types and references"
description: "Chương 4: Kiểu dữ liệu và Tham chiếu"
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 3: Đối tượng và Định hướng</span><span class=\"nav-en\">Chapter 3: Objects: Get Oriented</span></span>"
  link: "/ch03/objects-get-oriented"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">C# Lab 1: Một ngày đua ngựa</span><span class=\"nav-en\">C# Lab 1: A Day at the Races</span></span>"
  link: "/ch04/csharp-lab-1-a-day-at-the-races"
---

<h1><span class="hh-en">Chapter 4: Types and references</span> <span class="hh-vi">Chương 4: Kiểu dữ liệu và Tham chiếu</span></h1>

<h2><span class="hh-en">types and references 4</span> <span class="hh-vi">types and references 4</span></h2>

<h2><span class="hh-en">It's 10:00. Do you know where your data is?</span> <span class="hh-vi">Đã 10 giờ rồi. Bạn có biết dữ liệu của mình ở đâu không?</span></h2>

<figure id="fig-04-001" data-figs="4.1">
  <img src="/figs-vi/ch04/fig-04-001.jpg" alt="Fig. 4.1" />
  <figcaption><strong>Fig. 4.1</strong> Figure from Chapter 4: Types and references — It's 10:00. Do you know where your data is?<br><strong>Hình 4.1</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Đã 10 giờ rồi. Bạn có biết dữ liệu của mình ở đâu không?</figcaption>
</figure>

<figure id="fig-04-002" data-figs="4.2">
  <img src="/figs-vi/ch04/fig-04-002.jpg" alt="Fig. 4.2" />
  <figcaption><strong>Fig. 4.2</strong> Figure from Chapter 4: Types and references — It's 10:00. Do you know where your data is?<br><strong>Hình 4.2</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Đã 10 giờ rồi. Bạn có biết dữ liệu của mình ở đâu không?</figcaption>
</figure>

<h2><span class="hh-en">Data type, database, Lieutenant Commander Data… it's all important stuff. Without data, your programs are useless. You</span> <span class="hh-vi">Kiểu dữ liệu, cơ sở dữ liệu, Thiếu tá Data… tất cả đều quan trọng. Không có dữ liệu, chương trình của bạn vô dụng. Bạn</span></h2>

<Parallel>
<template #en>

need information from your users, and you use that to look up or produce new information to give back to them. In fact, almost everything you do in programming involves working with data in one way or another. In this chapter, you'll learn the ins and outs of C#'s data types, see how to work with data in your program, and even figure out a few dirty secrets about objects (pssst…objects are data, too).

</template>
<template #vi>

cần thông tin từ người dùng, và bạn dùng thông tin đó để tra cứu hoặc tạo ra thông tin mới trả lại cho họ. Thực tế, gần như mọi việc bạn làm trong lập trình đều liên quan đến dữ liệu bằng cách này hay cách khác. Trong chương này, bạn sẽ tìm hiểu tường tận các kiểu dữ liệu của C#, xem cách làm việc với dữ liệu trong chương trình, và thậm chí khám phá vài bí mật đen tối về đối tượng (pssst… đối tượng cũng là dữ liệu!).

</template>
</Parallel>

<figure id="fig-04-003" data-figs="4.3">
  <img src="/figs-vi/ch04/fig-04-003.jpg" alt="Fig. 4.3" />
  <figcaption><strong>Fig. 4.3</strong> Figure from Chapter 4: Types and references — Data type, database, Lieutenant Commander Data… it's all important stuff. Without data, your programs are u...<br><strong>Hình 4.3</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Kiểu dữ liệu, cơ sở dữ liệu, Thiếu tá Data… tất cả đều quan trọng.</figcaption>
</figure>

<h2><span class="hh-en">The variable's type determines what kind of data it can store</span> <span class="hh-vi">Kiểu của biến quyết định loại dữ liệu nó có thể chứa</span></h2>

<Parallel>
<template #en>

There are a bunch of types built into C#, and each one stores a different kind of data. You've already seen some of the most common ones, and you know how to use them. But there are a few that you haven't seen, and they can really come in handy, too.

</template>
<template #vi>

C# có sẵn nhiều kiểu dữ liệu, mỗi kiểu lưu một loại dữ liệu khác nhau. Bạn đã thấy vài kiểu phổ biến nhất và biết cách dùng chúng. Nhưng còn vài kiểu chưa từng gặp, và chúng cũng rất hữu ích.

</template>
</Parallel>

<h2><span class="hh-en">Types you'll use all the time</span> <span class="hh-vi">Những kiểu bạn sẽ dùng mãi</span></h2>

<Parallel>
<template #en>

It shouldn't come as a surprise that int, string, bool, and double are the most common types.

All of the projects in this chapter are Windows Forms applications. If we tell you to create a new project in this chapter but don't specify what type of project to create, assume it's a Windows Forms Application created with Visual Studio for Windows Desktop.

</template>
<template #vi>

Chẳng có gì bất ngờ khi int, string, bool và double là những kiểu phổ biến nhất.

Tất cả dự án trong chương này đều là ứng dụng Windows Forms. Nếu chúng tôi bảo tạo dự án mới mà không nói rõ loại nào, hãy hiểu đó là Windows Forms Application tạo bằng Visual Studio for Windows Desktop.

</template>
</Parallel>

<figure id="fig-04-004" data-figs="4.4">
  <img src="/figs-vi/ch04/fig-04-004.jpg" alt="Fig. 4.4" />
  <figcaption><strong>Fig. 4.4</strong> Figure from Chapter 4: Types and references — Types you'll use all the time<br><strong>Hình 4.4</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Những kiểu bạn sẽ dùng mãi</figcaption>
</figure>

<Parallel>
<template #en>

- ≥ ≥ int can store any whole number from -2,147,483,648 to 2,147,483,647.
- ≥ ≥ string can hold text of any length (including the empty string "").
- ≥ ≥ bool is a Boolean value-it's either true or false.
- ≥ ≥ double can store real numbers from ±5.0 × 10 -324 to ±1.7 × 10 308 with up to 16 significant figures. That range looks weird and complicated, but it's actually pretty simple. The "significant figures" part means the precision of the number: 35,048,410,000,000, 1,743,059, 14.43857, and 0.00004374155 all have seven significant figures. The 10 308 thing means that you can store any number as large as 10 308 (or 1 followed by 308 zeros)-as long as it only has 16 or fewer significant figures. On the other end of the range, 10 -324 means that you can store any number as small as 10 -324 (or a decimal point followed by 324 zeros followed by 1)…but, you guessed it, as long as it only has 16 or fewer significant figures.

</template>
<template #vi>

- ≥ ≥ int lưu được mọi số nguyên từ -2.147.483.648 đến 2.147.483.647.
- ≥ ≥ string chứa văn bản độ dài bất kỳ (kể cả chuỗi rỗng "").
- ≥ ≥ bool là giá trị Boolean — hoặc đúng, hoặc sai.
- ≥ ≥ double lưu số thực từ ±5,0 × 10^-324 đến ±1,7 × 10^308 với tối đa 16 chữ số có nghĩa. Phạm vi này trông lạ và phức tạp, nhưng thực ra khá đơn giản. Phần "chữ số có nghĩa" là độ chính xác của số: 35.048.410.000.000, 1.743.059, 14,43857 và 0,00004374155 đều có bảy chữ số có nghĩa. Cái 10^308 nghĩa là bạn lưu được số lớn tới 10^308 (tức 1 theo sau 308 số 0) — miễn nó có không quá 16 chữ số có nghĩa. Ở đầu kia của phạm vi, 10^-324 nghĩa là lưu được số nhỏ tới 10^-324 (dấu thập phân rồi 308 số 0 rồi 1)… nhưng như bạn đoán rồi, vẫn phải có không quá 16 chữ số có nghĩa.

</template>
</Parallel>

<h2><span class="hh-en">More types for whole numbers</span> <span class="hh-vi">Thêm các kiểu cho số nguyên</span></h2>

<figure id="fig-04-005" data-figs="4.5">
  <img src="/figs-vi/ch04/fig-04-005.jpg" alt="Fig. 4.5" />
  <figcaption><strong>Fig. 4.5</strong> Figure from Chapter 4: Types and references — More types for whole numbers<br><strong>Hình 4.5</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Thêm các kiểu cho số nguyên</figcaption>
</figure>

<Parallel>
<template #en>

Once upon a time, computer memory was really expensive, and processors were really slow. And, believe it or not, if you used the wrong type, it could seriously slow down your program. Luckily, times have changed, and most of the time if you need to store a whole number you can just use an int. But sometimes you really need something bigger…and once in a while, you need something smaller, too. That's why C# gives you more options:

- ≥ ≥ byte can store any whole number between 0 and 255.
- ≥ ≥ sbyte can store any whole number from -128 to 127.
- ≥ ≥ short can store any whole number from -32,768 to 32,767.
- ≥ ≥ ushort can store any whole number from 0 to 65,535.
- ≥ ≥ uint can store any whole number from 0 to 4,294,967,295.

</template>
<template #vi>

Xưa kia bộ nhớ máy tính rất đắt và bộ xử lý rất chậm. Và tin hay không, dùng sai kiểu có thể làm chương trình chậm nghiêm trọng. May là thời thế đã đổi, và hầu hết khi cần lưu số nguyên bạn chỉ dùng int. Nhưng đôi khi bạn thật sự cần cái lớn hơn… và thỉnh thoảng lại cần cái nhỏ hơn. Đó là lý do C# cho bạn thêm lựa chọn:

- ≥ ≥ byte lưu số nguyên từ 0 đến 255.
- ≥ ≥ sbyte lưu số nguyên từ -128 đến 127.
- ≥ ≥ short lưu số nguyên từ -32.768 đến 32.767.
- ≥ ≥ ushort lưu số nguyên từ 0 đến 65.535.
- ≥ ≥ uint lưu số nguyên từ 0 đến 4.294.967.295.

</template>
</Parallel>

<Parallel>
<template #en>

These numbers are called "floatingpoint"...as opposed to a "fixed point" number, which always has the same number of decimal places.

A lot of times, if you're using these types it's because you're solving a problem where it really helps to have the "wrapping around" effect that you'll read about in a few minutes.

The "s" in sbyte stands for "signed," which means it can be negative (the "sign" is a minus sign).

- ≥ ≥ long can store any whole number between minus and plus 9 billion billion.
- ≥ ≥ ulong can store any whole number between 0 and about 18 billion billion.

</template>
<template #vi>

Những số này gọi là "dấu phẩy động" (floating-point)... trái với số "dấu phẩy cố định" luôn có số chữ số thập phân không đổi.

Nhiều khi bạn dùng các kiểu này là vì bài toán cần hiệu ứng "quay vòng" (wrapping around) sẽ đọc ở sau một lát.

Chữ "s" trong sbyte là "signed" (có dấu), nghĩa là có thể âm (dấu trừ là "dấu").

- ≥ ≥ long lưu số nguyên từ âm đến dương 9 tỷ tỷ.
- ≥ ≥ ulong lưu số nguyên từ 0 đến khoảng 18 tỷ tỷ.

</template>
</Parallel>

<figure id="fig-04-006" data-figs="4.6">
  <img src="/figs-vi/ch04/fig-04-006.jpg" alt="Fig. 4.6" />
  <figcaption><strong>Fig. 4.6</strong> Figure from Chapter 4: Types and references — More types for whole numbers<br><strong>Hình 4.6</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Thêm các kiểu cho số nguyên</figcaption>
</figure>

<h2><span class="hh-en">Types for storing really HUGE and really tiny numbers</span> <span class="hh-vi">Các kiểu lưu số CỰC LỚN và CỰC NHỎ</span></h2>

<figure id="fig-04-007" data-figs="4.7">
  <img src="/figs-vi/ch04/fig-04-007.jpg" alt="Fig. 4.7" />
  <figcaption><strong>Fig. 4.7</strong> Figure from Chapter 4: Types and references — Types for storing really HUGE and really tiny numbers<br><strong>Hình 4.7</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Các kiểu lưu số CỰC LỚN và CỰC NHỎ</figcaption>
</figure>

<h2><span class="hh-en">A variable is like a data to-go cup</span> <span class="hh-vi">Biến giống như một cốc mang đi đựng dữ liệu</span></h2>

<Parallel>
<template #en>

All of your data takes up space in memory. (Remember the heap from last chapter?) So part of your job is to think about how much space you're going to need whenever you use a string or a number in your program. That's one of the reasons you use variables. They let you set aside enough space in memory to store your data.

Think of a variable like a cup that you keep your data in. C# uses a bunch of different kinds of cups to hold different kinds of data. And just like the different sizes of cups at the coffee shop, there are different sizes of variables, too.

These are the number of bits of memory set aside for the variable when you declare it.

Not all data ends up on the heap. Value types usually keep their data in another part of memory called the stack. You'll learn all about that in Chapter 14.

</template>
<template #vi>

Mọi dữ liệu đều chiếm chỗ trong bộ nhớ. (Nhớ heap ở chương trước chứ?) Nên một phần công việc của bạn là nghĩ xem cần bao nhiêu chỗ mỗi khi dùng chuỗi hay số trong chương trình. Đó là một lý do bạn dùng biến: chúng cho phép bạn dành sẵn đủ chỗ trong bộ nhớ để chứa dữ liệu.

Hãy nghĩ biến như một cái cốc đựng dữ liệu. C# dùng nhiều loại cốc khác nhau để đựng các loại dữ liệu khác nhau. Cũng như quán cà phê có cốc nhiều cỡ, biến cũng có nhiều kích cỡ.

Đây là số bit bộ nhớ được dành cho biến khi bạn khai báo.

Không phải dữ liệu nào cũng nằm trên heap. Kiểu giá trị thường giữ dữ liệu ở một vùng nhớ khác gọi là stack. Bạn sẽ học kỹ về nó ở Chương 14.

</template>
</Parallel>

<figure id="fig-04-008" data-figs="4.8">
  <img src="/figs-vi/ch04/fig-04-008.jpg" alt="Fig. 4.8" />
  <figcaption><strong>Fig. 4.8</strong> Figure from Chapter 4: Types and references — A variable is like a data to-go cup<br><strong>Hình 4.8</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Biến giống như một cốc mang đi đựng dữ liệu</figcaption>
</figure>

<Parallel>
<template #en>

Numbers that have decimal places are stored differently than whole numbers. You can handle most of your numbers that have decimal places using float, the smallest data type that stores decimals. If you need to be more precise, use a double. And if you're writing a financial application where you'll be storing currency values, you'll want to use the decimal type.

It's not always about numbers, though. (You wouldn't expect to get hot coffee in a plastic cup or cold coffee in a paper one.) The C# compiler also can handle characters and non-numeric types. The char type holds one character, and string is used for lots of characters "strung" together. There's no set size for a string object, either. It expands to hold as much data as you need to store in it. The bool data type is used to store true or false values, like the ones you've used for your if statements.

string depends on the size of the string

</template>
<template #vi>

Số có phần thập phân được lưu khác với số nguyên. Bạn xử lý hầu hết số có thập phân bằng float — kiểu nhỏ nhất lưu được số thập phân. Nếu cần chính xác hơn, dùng double. Còn nếu viết ứng dụng tài chính lưu giá trị tiền tệ, bạn muốn dùng kiểu decimal.

Nhưng không phải lúc nào cũng chỉ là số. (Bạn đâu mong nhận cà phê nóng trong cốc nhựa hay cà phê đá trong cốc giấy?) Trình biên dịch C# cũng xử lý được ký tự và kiểu phi số. Kiểu char giữ một ký tự, còn string dùng cho nhiều ký tự "nối" lại với nhau. Đối tượng string cũng không có kích thước cố định: nó giãn ra để chứa bao nhiêu dữ liệu bạn cần. Kiểu bool dùng để lưu giá trị đúng/sai, như bạn đã dùng trong lệnh if.

string phụ thuộc vào độ dài của chuỗi

</template>
</Parallel>

<figure id="fig-04-009" data-figs="4.9">
  <img src="/figs-vi/ch04/fig-04-009.jpg" alt="Fig. 4.9" />
  <figcaption><strong>Fig. 4.9</strong> Figure from Chapter 4: Types and references — A variable is like a data to-go cup<br><strong>Hình 4.9</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Biến giống như một cốc mang đi đựng dữ liệu</figcaption>
</figure>

<h2><span class="hh-en">10 pounds of data in a 5-pound bag</span> <span class="hh-vi">10 pound dữ liệu trong túi 5 pound</span></h2>

<figure id="fig-04-010" data-figs="4.10">
  <img src="/figs-vi/ch04/fig-04-010.jpg" alt="Fig. 4.10" />
  <figcaption><strong>Fig. 4.10</strong> Figure from Chapter 4: Types and references — 10 pounds of data in a 5-pound bag<br><strong>Hình 4.10</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — 10 pound dữ liệu trong túi 5 pound</figcaption>
</figure>

<h2><span class="hh-en">Even when a number is the right size, you can't just assign it to any variable</span> <span class="hh-vi">Dù số có đúng kích cỡ, bạn vẫn không thể gán nó vào bất kỳ biến nào</span></h2>

<Parallel>
<template #en>

Let's see what happens when you try to assign a decimal value to an int variable.

1

Create a new Windows Forms project and add a button to it. Then add these lines to the button's Click() method:

</template>
<template #vi>

Hãy xem chuyện gì xảy ra khi bạn thử gán một giá trị thập phân cho biến int.

1

Tạo dự án Windows Forms mới và thêm một nút bấm. Rồi thêm các dòng này vào phương thức Click() của nút:

</template>
</Parallel>

<figure id="fig-04-011" data-figs="4.11">
  <img src="/figs-vi/ch04/fig-04-011.jpg" alt="Fig. 4.11" />
  <figcaption><strong>Fig. 4.11</strong> Figure from Chapter 4: Types and references — Even when a number is the right size, you can't just assign it to any variable<br><strong>Hình 4.11</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Dù số có đúng kích cỡ, bạn vẫn không thể gán nó vào bất kỳ biến nào</figcaption>
</figure>

```
decimal myDecimalValue = 10; int myIntValue = myDecimalValue; MessageBox.Show("The myIntValue is " + myIntValue);
```

<Parallel>
<template #en>

- Try building your program. Uh oh-you got an error that looks like this: 2
- Make the error go away by casting the decimal to an int. Once you change the second line so it looks like this, your program will compile and run: 3

int myIntValue = (int) myDecimalValue;

</template>
<template #vi>

- Thử build chương trình. Úi ôi — bạn gặp lỗi đại loại thế này: 2
- Làm lỗi biến mất bằng cách ép kiểu (cast) số thập phân sang int. Khi đổi dòng hai thành thế này, chương trình biên dịch và chạy được: 3

int myIntValue = (int) myDecimalValue;

</template>
</Parallel>

<figure id="fig-04-012" data-figs="4.12">
  <img src="/figs-vi/ch04/fig-04-012.jpg" alt="Fig. 4.12" />
  <figcaption><strong>Fig. 4.12</strong> Figure from Chapter 4: Types and references — Even when a number is the right size, you can't just assign it to any variable<br><strong>Hình 4.12</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Dù số có đúng kích cỡ, bạn vẫn không thể gán nó vào bất kỳ biến nào</figcaption>
</figure>

<h2><span class="hh-en">So what happened?</span> <span class="hh-vi">Vậy chuyện gì đã xảy ra?</span></h2>

<Parallel>
<template #en>

Here's where you cast the decimal value to an int.

The compiler won't let you assign a value to a variable if it's the wrong type-even if that variable can hold the value just fine-because that's the underlying cause behind an enormous number of bugs, and the compiler is helping by nudging you in the right direction. When you use casting, you're essentially making a promise to the compiler that you know the types are different, and that in this particular instance it's OK for C# to cram the data into the new variable.

</template>
<template #vi>

Đây là chỗ bạn ép giá trị thập phân sang int.

Trình biên dịch không cho gán giá trị vào biến nếu kiểu không khớp — dù biến đó hoàn toàn chứa nổi giá trị ấy — vì đó là nguyên nhân gốc của vô số lỗi, và trình biên dịch đang nhắc bạn đi đúng hướng. Khi ép kiểu, bạn về cơ bản đang hứa với trình biên dịch rằng bạn biết hai kiểu khác nhau, và trong trường hợp này C# được phép nhét dữ liệu vào biến mới.

</template>
</Parallel>

<figure id="fig-04-013" data-figs="4.13">
  <img src="/figs-vi/ch04/fig-04-013.jpg" alt="Fig. 4.13" />
  <figcaption><strong>Fig. 4.13</strong> Figure from Chapter 4: Types and references — So what happened?<br><strong>Hình 4.13</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Vậy chuyện gì đã xảy ra?</figcaption>
</figure>

<Parallel>
<template #en>

Check out how the IDE figured out that you were probably missing a cast.

Take a minute to flip back to the beginning of the last chapter and check out how you used casting when you passed the NumericUpDown. Value to the Talker Tester form.

You can read more about the value types in C# here: http://msdn.microsoft.com/en-us/library/s1ax56ch.aspx

</template>
<template #vi>

Xem IDE đã đoán ra bạn có thể thiếu ép kiểu thế nào.

Dành một chút lật về đầu chương trước để xem bạn đã dùng ép kiểu ra sao khi truyền giá trị NumericUpDown.Value vào biểu mẫu Talker Tester.

Bạn đọc thêm về kiểu giá trị trong C# tại: http://msdn.microsoft.com/en-us/library/s1ax56ch.aspx

</template>
</Parallel>

<h2><span class="hh-en">When you cast a value that's too big, C# will adjust it automatically</span> <span class="hh-vi">Khi ép kiểu một giá trị quá lớn, C# tự động điều chỉnh nó</span></h2>

<Parallel>
<template #en>

You've already seen that a decimal can be cast to an int. It turns out that any number can be cast to any other number. But that doesn't mean the value stays intact through the casting. If you cast an int variable that's set to 365 to a byte variable, 365 is too big for the byte. But instead of giving you an error, the value will just wrap around: for example, 256 cast to a byte will have a value of 0. 257 would be converted to 1, 258 to 2, etc., up to 365, which will end up being 109. And once you get back to 255 again, the conversion value "wraps" back to zero.

</template>
<template #vi>

Bạn đã thấy có thể ép decimal sang int. Hóa ra số nào cũng ép được sang số nào khác. Nhưng điều đó không có nghĩa giá trị nguyên vẹn sau khi ép. Nếu ép biến int bằng 365 sang biến byte, 365 là quá lớn với byte. Nhưng thay vì báo lỗi, giá trị chỉ quay vòng: ví dụ 256 ép sang byte thành 0, 257 thành 1, 258 thành 2, v.v., đến 365 thành 109. Và khi quay lại tới 255 thì giá trị chuyển đổi lại "quay" về 0.

</template>
</Parallel>

<figure id="fig-04-014" data-figs="4.14">
  <img src="/figs-vi/ch04/fig-04-014.jpg" alt="Fig. 4.14" />
  <figcaption><strong>Fig. 4.14</strong> Figure from Chapter 4: Types and references — When you cast a value that's too big, C# will adjust it automatically<br><strong>Hình 4.14</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Khi ép kiểu một giá trị quá lớn, C# tự động điều chỉnh nó</figcaption>
</figure>

<Parallel>
<template #en>

When you're assigning a number value to a float, you need to add an F to the end of the number to tell the compiler that it's a float, and not a double. Otherwise, the code won't compile.

Hey, I've been combining numbers and strings in my message boxes since I learned about loops in Chapter 2! Have I been converting types all along?

</template>
<template #vi>

Khi gán giá trị số cho float, bạn cần thêm chữ F vào cuối số để báo trình biên dịch đây là float chứ không phải double. Nếu không, code không biên dịch.

Này, mình đã ghép số với chuỗi trong hộp thông báo từ hồi học vòng lặp ở Chương 2 rồi! Vậy mình đã chuyển đổi kiểu từ đầu đến giờ à?

</template>
</Parallel>

<h2><span class="hh-en">Yes! The + operator converts for you.</span> <span class="hh-vi">Đúng! Toán tử + tự chuyển đổi cho bạn.</span></h2>

<Parallel>
<template #en>

What you've been doing is using the + operator, which does a lot of converting for you automatically-but it's especially smart about it. When you use + to add a number or Boolean to a string, then it'll automatically convert that value to a string, too. If you use + (or *, /, or -) with two different types, it automatically converts the smaller type to the bigger one.

Here's an example:

</template>
<template #vi>

Điều bạn đã làm là dùng toán tử +, nó tự động chuyển đổi rất nhiều — và khá thông minh. Khi dùng + để cộng một số hay Boolean vào chuỗi, nó tự chuyển giá trị đó thành chuỗi. Nếu dùng + (hoặc *, /, -) với hai kiểu khác nhau, nó tự chuyển kiểu nhỏ sang kiểu lớn.

Đây là ví dụ:

</template>
</Parallel>

```
int myInt = 36; float myFloat = 16.4F; myFloat = myInt + myFloat;
```

<Parallel>
<template #en>

Since an int can fit into a float but a float can't fit into an int, the + operator converts myInt to a float before adding it to myFloat.

</template>
<template #vi>

Vì int nhét vừa vào float nhưng float không nhét vừa vào int, toán tử + chuyển myInt sang float trước khi cộng với myFloat.

</template>
</Parallel>

<h2><span class="hh-en">Wrap it yourself!</span> <span class="hh-vi">Tự quay vòng đi!</span></h2>

<Parallel>
<template #en>

There's no mystery to how casting "wraps" the numbers-you can do it yourself. Just pop up the Windows calculator, switch it to Scientific mode, and calculate 365 Mod 256 (using the Mod button, which does a modulo calculation). You'll get 109.

You can't always cast any type to any other type. Create a new project, drag a button onto a form, double-click on it, and type these statements in. Then build your program-it will give lots of errors. Cross out the ones that give errors. That'll help you figure out which types can be cast , and which can't!

</template>
<template #vi>

Chẳng có bí ẩn gì chuyện ép kiểu "quay vòng" số — bạn tự làm được. Mở máy tính Windows, chuyển sang chế độ Scientific và tính 365 Mod 256 (nhấn nút Mod, thực hiện phép modulo). Bạn được 109.

Không phải kiểu nào cũng ép sang kiểu bất kỳ được. Tạo dự án mới, kéo nút vào biểu mẫu, nhấp đúp và gõ các lệnh này vào. Rồi build — sẽ có nhiều lỗi. Gạch chéo những dòng bị lỗi. Điều đó giúp bạn nhận ra kiểu nào ép được, kiểu nào không!

</template>
</Parallel>

```
int myInt = 10; byte myByte = (byte)myInt; double myDouble = (double)myByte; bool myBool = (bool)myDouble; string myString = "false"; myBool = (bool)myString; myString = (string)myInt; myString = myInt.ToString(); myBool = (bool)myByte; myByte = (byte)myBool; short myShort = (short)myInt; char myChar = 'x'; myString = (string)myChar; long myLong = (long)myInt; decimal myDecimal = (decimal)myLong; myString = myString + myInt + myByte + myDouble + myChar;
```

<h2><span class="hh-en">C# does some casting automatically</span> <span class="hh-vi">C# tự động ép kiểu trong vài trường hợp</span></h2>

<Parallel>
<template #en>

There are two important conversions that don't require you to do the casting. The first is done automatically any time you use arithmetic operators, like in this example:

</template>
<template #vi>

Có hai phép chuyển đổi quan trọng không cần bạn tự ép kiểu. Thứ nhất diễn ra tự động mỗi khi bạn dùng toán tử số học, như ví dụ này:

</template>
</Parallel>

<figure id="fig-04-015" data-figs="4.15">
  <img src="/figs-vi/ch04/fig-04-015.jpg" alt="Fig. 4.15" />
  <figcaption><strong>Fig. 4.15</strong> Figure from Chapter 4: Types and references — C# does some casting automatically<br><strong>Hình 4.15</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — C# tự động ép kiểu trong vài trường hợp</figcaption>
</figure>

<Parallel>
<template #en>

The other way C# converts types for you automatically is when you use the + operator to concatenate strings (which just means sticking one string on the end of another, like you've been doing with message boxes). When you use + to concatenate a string with something that's another type, it automatically converts the numbers to strings for you. Here's an example. The first two lines are fine, but the third one won't compile.

</template>
<template #vi>

Cách thứ hai C# tự chuyển kiểu là khi bạn dùng + để nối chuỗi (ghép một chuỗi vào cuối chuỗi kia, như bạn vẫn làm với hộp thông báo). Khi dùng + nối chuỗi với giá trị kiểu khác, C# tự chuyển số sang chuỗi. Đây là ví dụ: hai dòng đầu ổn, dòng ba không biên dịch.

</template>
</Parallel>

```
long x = 139401930; MessageBox.Show("The answer is " + x); MessageBox.Show(x);
```

<Parallel>
<template #en>

The C# compiler spits out an error that mentions something about invalid arguments (an argument is what C# calls the value that you're passing into a method's parameter). That's because the parameter for MessageBox.Show() is a string, and this code passed a long, which is the wrong type for the method. But you can convert it to a string really easily by calling its ToString() method. That method is a member of every value type and object. (All of the classes you build yourself have a ToString() method that returns the class name.) That's how you can convert x to something that MessageBox.Show() can use:

</template>
<template #vi>

Trình biên dịch C# báo lỗi nhắc đến "invalid arguments" (đối số không hợp lệ — argument là giá trị bạn truyền vào tham số của phương thức). Đó là vì tham số của MessageBox.Show() là string, còn code này truyền một long, sai kiểu với phương thức. Nhưng bạn chuyển sang string rất dễ bằng cách gọi phương thức ToString(). Phương thức này là thành viên của mọi kiểu giá trị và mọi đối tượng. (Mọi lớp bạn tự xây đều có ToString() trả về tên lớp.) Đó là cách đổi x thành thứ MessageBox.Show() dùng được:

</template>
</Parallel>

```
MessageBox.Show(x.ToString());
```

<figure id="fig-04-016" data-figs="4.16">
  <img src="/figs-vi/ch04/fig-04-016.jpg" alt="Fig. 4.16" />
  <figcaption><strong>Fig. 4.16</strong> Figure from Chapter 4: Types and references — C# does some casting automatically<br><strong>Hình 4.16</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — C# tự động ép kiểu trong vài trường hợp</figcaption>
</figure>

<Parallel>
<template #en>

You can't always cast any type to any other type. Create a new project, drag a button onto a form, and type these statements into its method. Then build your program-it will give lots of errors. Cross out the ones that give errors. That'll help you figure out which types can be cast , and which can't!

</template>
<template #vi>

Không phải kiểu nào cũng ép sang kiểu bất kỳ được. Tạo dự án mới, kéo nút vào biểu mẫu và gõ các lệnh này vào phương thức. Rồi build — sẽ có nhiều lỗi. Gạch chéo những dòng lỗi để biết kiểu nào ép được, kiểu nào không!

</template>
</Parallel>

```
int myInt = 10; byte myByte = (byte)myInt; double myDouble = (double)myByte; bool myBool = (bool)myDouble; string myString = "false"; myBool = (bool)myString; myString = (string)myInt; myString = myInt.ToString(); myBool = (bool)myByte; myByte = (byte)myBool; short myShort = (short)myInt; char myChar = 'x'; myString = (string)myChar; long myLong = (long)myInt; decimal myDecimal = (decimal)myLong; myString = myString + myInt + myByte + myDouble + myChar;
```

<h2><span class="hh-en">When you call a method, the arguments must be compatible with the types of the parameters</span> <span class="hh-vi">Khi gọi phương thức, đối số phải tương thích với kiểu tham số</span></h2>

<Parallel>
<template #en>

Try calling MessageBox.Show(123)-passing MessageBox.Show() a literal (123) instead of a string. The IDE won't let you build your program. Instead, it'll show you an error in the IDE: "Argument '1': cannot convert from 'int' to 'string'." Sometimes C# can do the conversion automatically-like if your method expects an int, but you pass it a short-but it can't do that for ints and strings.

But MessageBox.Show() isn't the only method that will give you compiler errors if you try to pass it a variable whose type doesn't match the parameter. All methods will do that, even the ones you write yourself. Go ahead and try typing this completely valid method into a class:

</template>
<template #vi>

Thử gọi MessageBox.Show(123) — truyền một hằng số (123) thay vì chuỗi. IDE không cho build, mà hiện lỗi: "Argument '1': cannot convert from 'int' to 'string'." Đôi khi C# tự chuyển được — như phương thức cần int mà bạn truyền short — nhưng không tự chuyển được giữa int và string.

Nhưng MessageBox.Show() không phải phương thức duy nhất báo lỗi nếu truyền biến sai kiểu tham số. Mọi phương thức đều vậy, kể cả phương thức bạn tự viết. Cứ thử gõ phương thức hoàn toàn hợp lệ này vào một lớp:

</template>
</Parallel>

```
public int MyMethod(bool yesNo) { if (yesNo) { return 45; } else { return 61; } } One reminder-the code that calls this parameter doesn't have to pass it a variable called yesNo. It just has to pass it a Boolean value or variable. The only place it's called yesNo is inside the method's code.
```

<Parallel>
<template #en>

It works just fine if you pass it what it expects (a bool)-call MyMethod(true) or MyMethod(false), and it compiles just fine.

But what happens if you pass it an integer or a string instead? The IDE gives you a similar error to the one that you got when you passed 123 to MessageBox.Show(). Now try passing it a Boolean, but assigning the return value to a string or passing it on to MessageBox.Show(). That won't work, either-the method returns an int, not a long or the string that MessageBox.Show() expects.

A parameter is what you define in your method. An argument is what you pass to it. A method with an int parameter can take a byte argument.

When the compiler gives you an "invalid arguments" error, it means that you tried to call a method with variables whose types didn't match the method's parameters.

You can assign anything to a variable, parameter, or field with the type object.

</template>
<template #vi>

Nó chạy tốt nếu bạn truyền đúng thứ nó cần (một bool) — gọi MyMethod(true) hay MyMethod(false) đều biên dịch ổn.

Nhưng chuyện gì nếu truyền số nguyên hay chuỗi vào? IDE báo lỗi tương tự lúc bạn truyền 123 cho MessageBox.Show(). Giờ thử truyền bool nhưng gán kết quả trả về vào chuỗi, hoặc truyền tiếp vào MessageBox.Show(). Cũng không được — phương thức trả về int, không phải long hay string mà MessageBox.Show() cần.

Parameter (tham số) là cái bạn định nghĩa trong phương thức. Argument (đối số) là cái bạn truyền vào. Phương thức có tham số int nhận được đối số byte.

Khi trình biên dịch báo "invalid arguments", nghĩa là bạn gọi phương thức với biến có kiểu không khớp tham số.

Bạn có thể gán bất cứ gì vào biến, tham số hay trường có kiểu object.

</template>
</Parallel>

<h2><span class="hh-en">if statements always test to see if something's true</span> <span class="hh-vi">Lệnh if luôn kiểm tra xem điều gì đó có đúng không</span></h2>

<Parallel>
<template #en>

Did you notice how we wrote our if statement like this:

&lt;!-- formula-not-decoded --&gt; We didn't have to explicitly say "if (yesNo == true)". That's because an if statement always checks if something's true. You check if something's false using ! (an exclamation point, or the NOT operator). "if (!yesNo)" is the same thing as "if (yesNo == false)". In our code examples from now on, you'll usually just see us do "if (yesNo)" or "if (!yesNo)", and not explicitly check to see if a Boolean is true or false.

You did this in the code you wrote in "Save the Humans"-go back and have a look; see if you can spot it.

</template>
<template #vi>

Bạn có để ý chúng ta viết lệnh if thế này không:

&lt;!-- formula-not-decoded --&gt; Chúng tôi không cần viết rõ "if (yesNo == true)". Vì lệnh if luôn kiểm tra xem điều gì đó có đúng không. Để kiểm tra sai, dùng ! (dấu chấm than, toán tử NOT). "if (!yesNo)" tương đương "if (yesNo == false)". Từ giờ trong các ví dụ, bạn sẽ thường thấy "if (yesNo)" hoặc "if (!yesNo)", chứ không so sánh tường minh với true/false.

Bạn đã làm vậy trong code "Save the Humans" — quay lại xem có nhận ra không.

</template>
</Parallel>

<figure id="fig-04-017" data-figs="4.17">
  <img src="/figs-vi/ch04/fig-04-017.jpg" alt="Fig. 4.17" />
  <figcaption><strong>Fig. 4.17</strong> Figure from Chapter 4: Types and references — if statements always test to see if something's true<br><strong>Hình 4.17</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Lệnh if luôn kiểm tra xem điều gì đó có đúng không</figcaption>
</figure>

<Parallel>
<template #en>

namespace for class public else new using if while If you really want to use reserved keywords as variable names, you can put @ in front of it, but that's as close as the compiler will let you get to the reserved keyword. You can do that with nonreserved names too, if you want to.

There are about 77 reserved words called keywords in C#. These are words reserved by the C# compiler; you can't use them for variable names. You'll know a lot of them really well by the time you finish the book. Here are some you've already used. Write down what you think these words do in C#.

Answers on page 182.

</template>
<template #vi>

namespace for class public else new using if while Nếu thật sự muốn dùng từ khóa dành riêng làm tên biến, bạn có thể đặt @ trước nó, nhưng đó là mức gần nhất trình biên dịch cho phép. Bạn cũng làm được với tên không dành riêng nếu muốn.

C# có khoảng 77 từ dành riêng gọi là keywords. Đây là những từ trình biên dịch C# giữ lại; bạn không được dùng làm tên biến. Đến cuối sách bạn sẽ thuộc rất nhiều trong số đó. Dưới đây là vài từ bạn đã dùng. Hãy ghi lại ý nghĩa của chúng trong C#.

Đáp án ở trang 182.

</template>
</Parallel>

<figure id="fig-04-018" data-figs="4.18">
  <img src="/figs-vi/ch04/fig-04-018.jpg" alt="Fig. 4.18" />
  <figcaption><strong>Fig. 4.18</strong> Figure from Chapter 4: Types and references — if statements always test to see if something's true<br><strong>Hình 4.18</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Lệnh if luôn kiểm tra xem điều gì đó có đúng không</figcaption>
</figure>

<figure id="fig-04-019" data-figs="4.19">
  <img src="/figs-vi/ch04/fig-04-019.jpg" alt="Fig. 4.19" />
  <figcaption><strong>Fig. 4.19</strong> Figure from Chapter 4: Types and references — if statements always test to see if something's true<br><strong>Hình 4.19</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Lệnh if luôn kiểm tra xem điều gì đó có đúng không</figcaption>
</figure>

<h2><span class="hh-en">Debug the mileage calculator</span> <span class="hh-vi">Gỡ lỗi máy tính quãng đường</span></h2>

<Parallel>
<template #en>

There's something wrong with the mileage calculator. Whenever your code doesn't work the way you expect it to, there's always a reason for it, and your job is to figure out what that reason is. Let's figure out what went wrong here and see if we can fix it.

- Now add another button to the form. 1

Let's track down that problem by adding a button to your form that shows the value of the milesTraveled field. (You could also use the debugger for this!)

When you're done with the form, double-click on the Display Miles button to add some code to the project.

</template>
<template #vi>

Máy tính quãng đường bị lỗi. Bất cứ khi nào code không chạy như mong đợi, luôn có lý do, và nhiệm vụ của bạn là tìm ra lý do đó. Hãy tìm hiểu lỗi ở đây và sửa xem.

- Giờ thêm một nút nữa vào biểu mẫu. 1

Ta lần ra vấn đề bằng cách thêm nút vào biểu mẫu để hiện giá trị của trường milesTraveled. (Bạn cũng có thể dùng debugger!)

Xong biểu mẫu, nhấp đúp nút Display Miles để thêm code vào dự án.

</template>
</Parallel>

<figure id="fig-04-020" data-figs="4.20">
  <img src="/figs-vi/ch04/fig-04-020.jpg" alt="Fig. 4.20" />
  <figcaption><strong>Fig. 4.20</strong> Figure from Chapter 4: Types and references — Debug the mileage calculator<br><strong>Hình 4.20</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Gỡ lỗi máy tính quãng đường</figcaption>
</figure>

<h2><span class="hh-en">One line should do it. 2</span> <span class="hh-vi">Một dòng là đủ. 2</span></h2>

<Parallel>
<template #en>

All we need to do is get the form to display the milesTraveled variable, right? So this line should do that:

</template>
<template #vi>

Ta chỉ cần làm biểu mẫu hiện biến milesTraveled, đúng không? Vậy dòng này sẽ làm được:

</template>
</Parallel>

```
private void button2_Click(object sender, EventArgs e) { MessageBox.Show(milesTraveled + " miles", "Miles Traveled"); }
```

<Parallel>
<template #en>

Type in some values and see what happens. First enter a starting mileage and ending mileage, and click the Calculate button. Then click the Display Miles

- Run it. button to see what's stored in the milesTraveled field.
- Um, something's not right… No matter what numbers you use, the number of miles always matches the amount owed. Why? 4

</template>
<template #vi>

Gõ vài giá trị và xem chuyện gì xảy ra. Đầu tiên nhập số dặm đầu và cuối, nhấn Calculate. Rồi nhấn nút Display Miles

- Chạy đi. để xem gì đang lưu trong trường milesTraveled.
- Ủa, có gì đó không đúng… Dù nhập số nào, số dặm luôn bằng số tiền phải trả. Tại sao? 4

</template>
</Parallel>

<figure id="fig-04-021" data-figs="4.21">
  <img src="/figs-vi/ch04/fig-04-021.jpg" alt="Fig. 4.21" />
  <figcaption><strong>Fig. 4.21</strong> Figure from Chapter 4: Types and references — One line should do it. 2<br><strong>Hình 4.21</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Một dòng là đủ. 2</figcaption>
</figure>

<Parallel>
<template #en>

types and references

</template>
<template #vi>

types and references

</template>
</Parallel>

<figure id="fig-04-022" data-figs="4.22">
  <img src="/figs-vi/ch04/fig-04-022.jpg" alt="Fig. 4.22" />
  <figcaption><strong>Fig. 4.22</strong> Figure from Chapter 4: Types and references — One line should do it. 2<br><strong>Hình 4.22</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Một dòng là đủ. 2</figcaption>
</figure>

<h2><span class="hh-en">Combining = with an operator</span> <span class="hh-vi">Kết hợp = với một toán tử</span></h2>

<Parallel>
<template #en>

Take a good look at the operator we used to subtract ending mileage from starting mileage (-=). The problem is it doesn't just subtract, it also assigns a value to the variable on the left side of the subtraction sign. The same thing happens in the line where we multiply the number of miles traveled by the reimbursement rate. We should replace the -= and the *= with just - and *:

</template>
<template #vi>

Nhìn kỹ toán tử ta dùng để lấy số dặm đầu trừ số dặm cuối (-=). Vấn đề là nó không chỉ trừ, mà còn gán giá trị lại vào biến bên trái dấu trừ. Chuyện tương tự cũng xảy ra ở dòng nhân số dặm đã đi với đơn giá bồi hoàn. Ta nên thay -= và *= bằng chỉ - và *:

</template>
</Parallel>

<figure id="fig-04-023" data-figs="4.23">
  <img src="/figs-vi/ch04/fig-04-023.jpg" alt="Fig. 4.23" />
  <figcaption><strong>Fig. 4.23</strong> Figure from Chapter 4: Types and references — Combining = with an operator<br><strong>Hình 4.23</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Kết hợp = với một toán tử</figcaption>
</figure>

<Parallel>
<template #en>

So can good variable names help you out here? Definitely! Take a close look at what each variable is supposed to do. You already get a lot of clues from the name milesTraveled-you know that's the variable that the form is displaying incorrectly, and you've got a good idea of how that value ought to be calculated. So you can take advantage of that when you're looking through your code to try to track down the bug. It'd be a whole lot harder to find the problem if the incorrect lines looked like this instead:

</template>
<template #vi>

Vậy tên biến tốt có giúp ích ở đây không? Chắc chắn rồi! Nhìn kỹ xem mỗi biến nên làm gì. Bạn đã có nhiều gợi ý từ tên milesTraveled — biết đó là biến biểu mẫu đang hiện sai, và đoán được giá trị đó phải tính thế nào. Nên bạn tận dụng được điều đó khi lục code để tìm lỗi. Sẽ khó hơn nhiều nếu những dòng sai trông như thế này:

</template>
</Parallel>

<figure id="fig-04-024" data-figs="4.24">
  <img src="/figs-vi/ch04/fig-04-024.jpg" alt="Fig. 4.24" />
  <figcaption><strong>Fig. 4.24</strong> Figure from Chapter 4: Types and references — Combining = with an operator<br><strong>Hình 4.24</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Kết hợp = với một toán tử</figcaption>
</figure>

<h2><span class="hh-en">Objects use variables, too</span> <span class="hh-vi">Đối tượng cũng dùng biến</span></h2>

<Parallel>
<template #en>

So far, we've looked at objects separate from other types. But an object is just another data type. Your code treats objects exactly like it treats numbers, strings, and Booleans. It uses variables to work with them:

</template>
<template #vi>

Đến giờ ta mới nhìn đối tượng tách rời khỏi các kiểu khác. Nhưng đối tượng cũng chỉ là một kiểu dữ liệu. Code bạn đối xử với đối tượng y hệt số, chuỗi và Boolean. Nó dùng biến để làm việc với chúng:

</template>
</Parallel>

<h2><span class="hh-en">Using an int</span> <span class="hh-vi">Dùng một int</span></h2>

<h2><span class="hh-en">Using an object</span> <span class="hh-vi">Dùng một đối tượng</span></h2>

<Parallel>
<template #en>

- Write a statement to declare the integer. 1

int myInt;

- Assign a value to the new variable. 2

myInt = 3761;

- 3
- Use the integer in your code.

while (i &lt; myInt) {

- Write a statement to declare the object. 1
- Assign a value to the object. 2
- spot = new Dog();
- 3
- Check one of the object's fields.

</template>
<template #vi>

- Viết lệnh khai báo số nguyên. 1

int myInt;

- Gán giá trị cho biến mới. 2

myInt = 3761;

- 3
- Dùng số nguyên trong code.

while (i < myInt) {

- Viết lệnh khai báo đối tượng. 1
- Gán giá trị cho đối tượng. 2
- spot = new Dog();
- 3
- Kiểm tra một trường của đối tượng.

</template>
</Parallel>

<figure id="fig-04-025" data-figs="4.25">
  <img src="/figs-vi/ch04/fig-04-025.jpg" alt="Fig. 4.25" />
  <figcaption><strong>Fig. 4.25</strong> Figure from Chapter 4: Types and references — Using an object<br><strong>Hình 4.25</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Dùng một đối tượng</figcaption>
</figure>

<Parallel>
<template #en>

while (spot.IsHappy) { So it doesn't matter if I'm working with an object or a numeric value. If it's going into memory, and my program needs to use it, I use a variable.

</template>
<template #vi>

while (spot.IsHappy) { Vậy chẳng khác gì làm việc với đối tượng hay giá trị số. Cứ thứ gì vào bộ nhớ và chương trình cần dùng, ta dùng biến cho nó.

</template>
</Parallel>

<figure id="fig-04-026" data-figs="4.26">
  <img src="/figs-vi/ch04/fig-04-026.jpg" alt="Fig. 4.26" />
  <figcaption><strong>Fig. 4.26</strong> Figure from Chapter 4: Types and references — Using an object<br><strong>Hình 4.26</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Dùng một đối tượng</figcaption>
</figure>

<h2><span class="hh-en">Objects are just one more type of variable your program can use.</span> <span class="hh-vi">Đối tượng chỉ là một kiểu biến nữa mà chương trình có thể dùng.</span></h2>

<Parallel>
<template #en>

If your program needs to work with a whole number that's really big, use a long. If it needs a whole number that's small, use a short. If it needs a yes/no value, use a boolean. And if it needs something that barks and sits, use a Dog. No matter what type of data your program needs to work with, it'll use a variable.

</template>
<template #vi>

Nếu chương trình cần số nguyên rất lớn, dùng long. Cần số nguyên nhỏ, dùng short. Cần giá trị có/không, dùng bool. Cần thứ biết sủa và ngồi, dùng Dog. Dù cần làm việc với kiểu dữ liệu nào, chương trình đều dùng biến.

</template>
</Parallel>

<h2><span class="hh-en">Refer to your objects with reference variables</span> <span class="hh-vi">Tham chiếu tới đối tượng bằng biến tham chiếu</span></h2>

<Parallel>
<template #en>

When you create a new object, you use code like new Guy(). But that's not enough; even though that code creates a new Guy object on the heap, it doesn't give you a way to access that object. You need a reference to the object. So you create a reference variable: a variable of type Guy with a name, like joe. So joe is a reference to the new Guy object you created. Any time you want to use that particular guy, you can reference it with the reference variable called joe.

So when you have a variable that is an object type, it's a reference variable: a reference to a particular object. Take a look:

</template>
<template #vi>

Khi tạo đối tượng mới, bạn dùng code như new Guy(). Nhưng thế chưa đủ; dù code đó tạo một đối tượng Guy mới trên heap, nó không cho bạn cách truy cập đối tượng ấy. Bạn cần một tham chiếu (reference) tới đối tượng. Nên bạn tạo một biến tham chiếu: biến kiểu Guy có tên, như joe. Vậy joe là tham chiếu tới đối tượng Guy mới bạn tạo. Bất cứ khi nào muốn dùng đúng anh chàng đó, bạn tham chiếu qua biến joe.

Nên khi có biến mang kiểu đối tượng, đó là biến tham chiếu: một tham chiếu tới một đối tượng cụ thể. Nhìn đây:

</template>
</Parallel>

<figure id="fig-04-027" data-figs="4.27">
  <img src="/figs-vi/ch04/fig-04-027.jpg" alt="Fig. 4.27" />
  <figcaption><strong>Fig. 4.27</strong> Figure from Chapter 4: Types and references — Refer to your objects with reference variables<br><strong>Hình 4.27</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Tham chiếu tới đối tượng bằng biến tham chiếu</figcaption>
</figure>

<figure id="fig-04-028" data-figs="4.28">
  <img src="/figs-vi/ch04/fig-04-028.jpg" alt="Fig. 4.28" />
  <figcaption><strong>Fig. 4.28</strong> Figure from Chapter 4: Types and references — Refer to your objects with reference variables<br><strong>Hình 4.28</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Tham chiếu tới đối tượng bằng biến tham chiếu</figcaption>
</figure>

<h2><span class="hh-en">References are like labels for your object</span> <span class="hh-vi">Tham chiếu giống như nhãn dán cho đối tượng</span></h2>

<Parallel>
<template #en>

In your kitchen, you probably have containers of salt and sugar. If you switched their labels, it would make for a pretty disgusting meal-even though the labels changed, the contents of the containers stayed the same. References are like labels. You can move labels around and point them at different things, but it's the object that dictates what methods and data are available, not the reference itself.

</template>
<template #vi>

Trong bếp bạn hẳn có hũ muối và hũ đường. Nếu đổi nhãn hai hũ, bữa ăn sẽ rất kinh khủng — dù nhãn đổi rồi, nội dung trong hũ vẫn thế. Tham chiếu cũng như nhãn. Bạn di chuyển nhãn, dán nó vào thứ khác được, nhưng chính đối tượng mới quyết định phương thức và dữ liệu nào có sẵn, chứ không phải nhãn.

</template>
</Parallel>

<figure id="fig-04-029" data-figs="4.29">
  <img src="/figs-vi/ch04/fig-04-029.jpg" alt="Fig. 4.29" />
  <figcaption><strong>Fig. 4.29</strong> Figure from Chapter 4: Types and references — References are like labels for your object<br><strong>Hình 4.29</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Tham chiếu giống như nhãn dán cho đối tượng</figcaption>
</figure>

<Parallel>
<template #en>

Every one of these labels is a different reference variable, but they all point to the SAME Guy object.

You never refer to your object directly. For example, you can't write code like Guy.GiveCash() if Guy is your object type. The C# compiler doesn't know which Guy you're talking about, since you might have several instances of Guy on the heap. So you need a reference variable, like joe, that you assign to a specific instance, like Guy joe = new Guy().

Now you can call (non-static) methods like joe.GiveCash(). joe refers to a specific instance of the Guy class, and your C# compiler knows exactly which instance to use. And, as you saw above, you might have multiple labels pointing to the same instance. So you could say Guy dad = joe, and then call dad.GiveCash(). That's OK, too-that's what Joe's kid does every day.

</template>
<template #vi>

Mỗi nhãn này là một biến tham chiếu khác nhau, nhưng tất cả trỏ tới CÙNG một đối tượng Guy.

Bạn không bao giờ tham chiếu trực tiếp tới đối tượng. Ví dụ, không thể viết Guy.GiveCash() nếu Guy là kiểu đối tượng, vì trình biên dịch không biết bạn nói về Guy nào, khi có thể có nhiều instance Guy trên heap. Nên bạn cần biến tham chiếu như joe, gán nó vào một instance cụ thể: Guy joe = new Guy().

Giờ bạn gọi được phương thức (không static) như joe.GiveCash(). joe trỏ tới một instance cụ thể của lớp Guy, và trình biên dịch biết đúng instance cần dùng. Như bạn thấy ở trên, có thể nhiều nhãn cùng trỏ một instance. Nên bạn viết Guy dad = joe, rồi gọi dad.GiveCash() cũng được — đó là điều con của Joe làm mỗi ngày.

</template>
</Parallel>

<Parallel>
<template #en>

When your code needs to work with an object in memory, it uses a reference, which is a variable whose type is a class of the object it's going to point to. A reference is like a label that your code uses to talk about a specific object.

There are lots of different references to this same Guy, because a lot of different methods use him for different things. Each reference has a different name that makes sense in its context.

</template>
<template #vi>

Khi code cần làm việc với một đối tượng trong bộ nhớ, nó dùng tham chiếu — biến có kiểu là lớp của đối tượng mà nó sẽ trỏ tới. Tham chiếu giống như nhãn để code gọi tên một đối tượng cụ thể.

Có rất nhiều tham chiếu khác nhau tới cùng một Guy này, vì nhiều phương thức khác nhau dùng anh cho nhiều việc. Mỗi tham chiếu có tên riêng hợp lý trong ngữ cảnh của nó.

</template>
</Parallel>

<h2><span class="hh-en">If there aren't any more references, your object gets garbage-collected</span> <span class="hh-vi">Nếu không còn tham chiếu nào, đối tượng sẽ bị thu gom rác</span></h2>

<Parallel>
<template #en>

If all of the labels come off of an object, programs can no longer access that object. That means C# can mark the object for garbage collection. That's when C# gets rid of any unreferenced objects, and reclaims the memory those objects took up for your program's use.

</template>
<template #vi>

Nếu mọi nhãn đều bị bóc khỏi một đối tượng, chương trình không còn cách nào truy cập đối tượng đó. Nghĩa là C# có thể đánh dấu nó để thu gom rác (garbage collection). Đó là lúc C# dọn bỏ các đối tượng không còn tham chiếu và thu lại bộ nhớ chúng chiếm cho chương trình dùng.

</template>
</Parallel>

<h2><span class="hh-en">Here's some code that creates an object.</span> <span class="hh-vi">Đây là đoạn code tạo một đối tượng.</span></h2>

<figure id="fig-04-030" data-figs="4.30">
  <img src="/figs-vi/ch04/fig-04-030.jpg" alt="Fig. 4.30" />
  <figcaption><strong>Fig. 4.30</strong> Figure from Chapter 4: Types and references — Here's some code that creates an object.<br><strong>Hình 4.30</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Đây là đoạn code tạo một đối tượng.</figcaption>
</figure>

<Parallel>
<template #en>

For an object to stay in the heap, it has to be referenced. Some time after the last reference to the object disappears, so does the object.

</template>
<template #vi>

Để tồn tại trên heap, một đối tượng phải có tham chiếu. Một thời gian sau khi tham chiếu cuối cùng tới đối tượng biến mất, chính đối tượng cũng biến mất.

</template>
</Parallel>

<figure id="fig-04-031" data-figs="4.31">
  <img src="/figs-vi/ch04/fig-04-031.jpg" alt="Fig. 4.31" />
  <figcaption><strong>Fig. 4.31</strong> Figure from Chapter 4: Types and references — Here's some code that creates an object.<br><strong>Hình 4.31</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Đây là đoạn code tạo một đối tượng.</figcaption>
</figure>

<figure id="fig-04-032" data-figs="4.32">
  <img src="/figs-vi/ch04/fig-04-032.jpg" alt="Fig. 4.32" />
  <figcaption><strong>Fig. 4.32</strong> Figure from Chapter 4: Types and references — Here's some code that creates an object.<br><strong>Hình 4.32</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Đây là đoạn code tạo một đối tượng.</figcaption>
</figure>

<Parallel>
<template #en>

Take a break, sit back, and give your right brain something to do. It's your standard crossword; all of the solution words are from this chapter.

When you're done, turn the page and take on the rest of the chapter.

</template>
<template #vi>

Nghỉ một chút, ngả lưng và cho não phải việc gì đó làm. Đây là ô chữ thông thường; mọi từ đáp án đều lấy từ chương này.

Xong rồi lật trang để tiếp tục phần còn lại.

</template>
</Parallel>

<h2><span class="hh-en">Across</span> <span class="hh-vi">Ngang</span></h2>

<Parallel>
<template #en>

1. The second part of a variable declaration Across 4. namespace, for, while, using, and new are examples of \_\_\_\_\_\_\_\_\_\_\_\_\_ words 1. The second part of a variable declaration 4. "namespace", "for", "while", "using" and "new" are examples of \_\_\_\_\_\_\_\_\_\_\_\_\_ words.

</template>
<template #vi>

1. Phần thứ hai của khai báo biến Ngang 4. "namespace", "for", "while", "using" và "new" là ví dụ về các từ _____________ 1. Phần thứ hai của khai báo biến 4. "namespace", "for", "while", "using" và "new" là ví dụ về các từ _____________.

</template>
</Parallel>

<figure id="fig-04-033" data-figs="4.33">
  <img src="/figs-vi/ch04/fig-04-033.jpg" alt="Fig. 4.33" />
  <figcaption><strong>Fig. 4.33</strong> Figure from Chapter 4: Types and references — Across<br><strong>Hình 4.33</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Ngang</figcaption>
</figure>

<h2><span class="hh-en">Down</span> <span class="hh-vi">Dọc</span></h2>

<Parallel>
<template #en>

2. You can combine the variable declaration and the \_\_\_\_\_\_\_\_\_ into one statement Down 2. You can combine the variable declaration and \_\_\_\_\_\_\_\_\_\_\_\_ into one statement.

3. A variable that points to an object 3. A variable that points to an object 6. What (int) is doing in this line of code: x = (int) y; 6. What (int) does in this line of code: x = (int) y; 8. When an object no longer has any references 5. What your program uses to work with data that's in memory 5. What your program uses to work with data th memory 7. If you want to store a currency value, use this type 7. If you want to store a currency value, use this t 9. += and -= are this kind of operator 11. A variable declaration always starts with th 9. += and -= are this kind of operator 8. When an object no longer has any references pointing to it, it's removed from the heap using \_\_\_\_\_\_\_\_\_\_\_\_ collection pointing to it, it's removed from the heap using \_\_\_\_\_\_\_\_\_\_\_\_ collection.

</template>
<template #vi>

2. Bạn có thể gộp khai báo biến và _________ vào một lệnh Dọc 2. Bạn có thể gộp khai báo biến và ____________ vào một lệnh.

3. Biến trỏ tới một đối tượng 3. Biến trỏ tới một đối tượng 6. (int) đang làm gì trong dòng code: x = (int) y; 6. (int) làm gì trong dòng code: x = (int) y; 8. Khi một đối tượng không còn tham chiếu nào 5. Thứ chương trình dùng để làm việc với dữ liệu trong bộ nhớ 5. Thứ chương trình dùng để làm việc với dữ liệu trong bộ nhớ 7. Nếu lưu giá trị tiền tệ, dùng kiểu này 7. Nếu lưu giá trị tiền tệ, dùng kiểu này 9. += và -= là loại toán tử nào 11. Khai báo biến luôn bắt đầu bằng thứ này 9. += và -= là loại toán tử nào 8. Khi một đối tượng không còn tham chiếu nào trỏ tới, nó bị xóa khỏi heap bằng phép thu gom ____________

</template>
</Parallel>

<Parallel>
<template #en>

10. What you're doing when you use the + operator to 11. A variable declaration always starts with this 12. Every object has this method that converts i string.

10. What you're doing when you use the + operator to stick two strings together stick two strings together. 14. The type that holds the biggest numbers.

12. Every object has this method that converts it to a string 13. When you've got a variable of this type, you c 14. The numeric type that holds the biggest numbers 15. The type that stores a single letter or number 16. \n and \r are \_\_\_\_\_\_\_ sequences 15. The type that stores a single letter or number 17. The four whole number types that only hold 16. \n and \r are \_\_\_\_\_\_\_ sequences positive numbers 17. The four whole-number types that only hold positive numbers 13. When you've got a variable of this type, you can assign any value to it assign any value to it Answers on page 183.

</template>
<template #vi>

10. Bạn đang làm gì khi dùng + để 11. Khai báo biến luôn bắt đầu bằng cái này 12. Mọi đối tượng đều có phương thức chuyển nó thành chuỗi.

10. Bạn đang làm gì khi dùng toán tử + để nối hai chuỗi lại 14. Kiểu lưu số lớn nhất.

12. Mọi đối tượng đều có phương thức chuyển nó thành chuỗi 13. Khi có biến kiểu này, bạn có thể gán bất kỳ giá trị nào vào 14. Kiểu số lưu giá trị lớn nhất 15. Kiểu lưu một ký tự hoặc chữ số 16. \n và \r là các chuỗi _______ 15. Kiểu lưu một ký tự hoặc chữ số 17. Bốn kiểu số nguyên chỉ lưu số dương 16. \n và \r là các chuỗi _______ 17. Bốn kiểu số nguyên chỉ lưu số dương 13. Khi có biến kiểu này, bạn gán được bất kỳ giá trị nào vào Đáp án ở trang 183.

</template>
</Parallel>

<h2><span class="hh-en">Multiple references and their side effects</span> <span class="hh-vi">Nhiều tham chiếu và tác dụng phụ của chúng</span></h2>

<Parallel>
<template #en>

You've got to be careful when you start moving around reference variables. Lots of times, it might seem like you're simply pointing a variable to a different object. But you could end up removing all references to another object in the process. That's not a bad thing, but it may not be what you intended. Take a look:

</template>
<template #vi>

Bạn phải cẩn thận khi bắt đầu di chuyển các biến tham chiếu. Nhiều lúc tưởng như bạn chỉ đơn giản trỏ một biến tới đối tượng khác, nhưng có thể bạn vô tình xóa mất mọi tham chiếu tới một đối tượng khác. Đó không hẳn là xấu, nhưng có thể không phải ý bạn. Nhìn đây:

</template>
</Parallel>

<figure id="fig-04-034" data-figs="4.34">
  <img src="/figs-vi/ch04/fig-04-034.jpg" alt="Fig. 4.34" />
  <figcaption><strong>Fig. 4.34</strong> Figure from Chapter 4: Types and references — Multiple references and their side effects<br><strong>Hình 4.34</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Nhiều tham chiếu và tác dụng phụ của chúng</figcaption>
</figure>

<figure id="fig-04-035" data-figs="4.35">
  <img src="/figs-vi/ch04/fig-04-035.jpg" alt="Fig. 4.35" />
  <figcaption><strong>Fig. 4.35</strong> Figure from Chapter 4: Types and references — Multiple references and their side effects<br><strong>Hình 4.35</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Nhiều tham chiếu và tác dụng phụ của chúng</figcaption>
</figure>

<Parallel>
<template #en>

Now it's your turn. Here's one long block of code. Figure out how many objects and references there are at each stage. On the righthand side, draw a picture of the objects and labels in the heap.

</template>
<template #vi>

Đến lượt bạn. Đây là một khối code dài. Hãy xác định có bao nhiêu đối tượng và tham chiếu ở mỗi giai đoạn. Bên phải, vẽ tranh các đối tượng và nhãn trong heap.

</template>
</Parallel>

```
Dog rover = new Dog(); rover.Breed = "Greyhound"; Dog rinTinTin = new Dog(); Dog fido = new Dog(); Dog quentin = fido;
```

<Parallel>
<template #en>

Objects:\_\_\_\_\_\_ References:\_\_\_\_\_

- Dog spot = new Dog(); spot.Breed = "Dachshund"; spot = rover; 2

Objects:\_\_\_\_\_\_ References:\_\_\_\_\_

- Dog lucky = new Dog(); lucky.Breed = "Beagle"; Dog charlie = fido; 3

fido = rover;

Objects:\_\_\_\_\_\_ References:\_\_\_\_\_

- rinTinTin = lucky; Dog laverne = new Dog(); laverne.Breed = "pug"; 4

Objects:\_\_\_\_\_\_ References:\_\_\_\_\_

- charlie = laverne; lucky = rinTinTin; 5

Objects:\_\_\_\_\_\_ References:\_\_\_\_\_ swapping elephants Create a program with an Elephant class. Make two Elephant instances and then swap the reference values that point to them, without getting any Elephant instances garbage-collected.

</template>
<template #vi>

Đối tượng:______ Tham chiếu:_____

- Dog spot = new Dog(); spot.Breed = "Dachshund"; spot = rover; 2

Đối tượng:______ Tham chiếu:_____

- Dog lucky = new Dog(); lucky.Breed = "Beagle"; Dog charlie = fido; 3

fido = rover;

Đối tượng:______ Tham chiếu:_____

- rinTinTin = lucky; Dog laverne = new Dog(); laverne.Breed = "pug"; 4

Đối tượng:______ Tham chiếu:_____

- charlie = laverne; lucky = rinTinTin; 5

Đối tượng:______ Tham chiếu:_____ swapping elephants Tạo chương trình với lớp Elephant. Tạo hai instance Elephant rồi đổi giá trị tham chiếu trỏ tới chúng, sao cho không instance Elephant nào bị thu gom rác.

</template>
</Parallel>

<figure id="fig-04-036" data-figs="4.36">
  <img src="/figs-vi/ch04/fig-04-036.jpg" alt="Fig. 4.36" />
  <figcaption><strong>Fig. 4.36</strong> Figure from Chapter 4: Types and references — Multiple references and their side effects<br><strong>Hình 4.36</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Nhiều tham chiếu và tác dụng phụ của chúng</figcaption>
</figure>

<figure id="fig-04-037" data-figs="4.37">
  <img src="/figs-vi/ch04/fig-04-037.jpg" alt="Fig. 4.37" />
  <figcaption><strong>Fig. 4.37</strong> Figure from Chapter 4: Types and references — Multiple references and their side effects<br><strong>Hình 4.37</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Nhiều tham chiếu và tác dụng phụ của chúng</figcaption>
</figure>

<figure id="fig-04-038" data-figs="4.38">
  <img src="/figs-vi/ch04/fig-04-038.jpg" alt="Fig. 4.38" />
  <figcaption><strong>Fig. 4.38</strong> Figure from Chapter 4: Types and references — Multiple references and their side effects<br><strong>Hình 4.38</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Nhiều tham chiếu và tác dụng phụ của chúng</figcaption>
</figure>

```
using System.Windows.Forms; class Elephant { public int EarSize; public string Name; public void WhoAmI() { MessageBox.Show("My ears are " + EarSize + " inches tall.", Name + " says…"); } } You can put the using statements inside the namespace curly brackets if you want.
```

<Parallel>
<template #en>

Here's the Form1 class code from Form1.cs.

If you just point Lloyd to Lucinda, there won't be any more references pointing to Lloyd, and his object will be lost. That's why you need to have the Holder reference hold onto the Lloyd object until Lucinda can get there.

This is the Elephant class definition code in the Elephant.cs file we added to the project. Don't forget the "using System. Windows.Forms;" line at the top of the class. Without it, the MessageBox statement won't work.

</template>
<template #vi>

Đây là mã lớp Form1 từ Form1.cs.

Nếu chỉ trỏ Lloyd tới Lucinda, sẽ không còn tham chiếu nào trỏ tới Lloyd và đối tượng của anh sẽ mất. Đó là lý do bạn cần tham chiếu Holder giữ tạm đối tượng Lloyd cho tới khi Lucinda tới được.

Đây là định nghĩa lớp Elephant trong tệp Elephant.cs thêm vào dự án. Đừng quên dòng "using System.Windows.Forms;" ở đầu lớp. Thiếu nó, lệnh MessageBox không chạy.

</template>
</Parallel>

```
public partial class Form1 : Form { Elephant lucinda; Elephant lloyd; public Form1() { InitializeComponent(); lucinda = new Elephant() { Name = "Lucinda", EarSize = 33 }; lloyd = new Elephant() { Name = "Lloyd", EarSize = 40 }; } private void button1_Click(object sender, EventArgs e) { lloyd.WhoAmI(); } private void button2_Click(object sender, EventArgs e) { lucinda.WhoAmI(); } private void button3_Click(object sender, EventArgs e) { Elephant holder; holder = lloyd; lloyd = lucinda; lucinda = holder; MessageBox.Show("Objects swapped"); } } There's no "new" statement for the reference because we don't want to create another instance of Elephant.
```

<figure id="fig-04-039" data-figs="4.39">
  <img src="/figs-vi/ch04/fig-04-039.jpg" alt="Fig. 4.39" />
  <figcaption><strong>Fig. 4.39</strong> Figure from Chapter 4: Types and references — Multiple references and their side effects<br><strong>Hình 4.39</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Nhiều tham chiếu và tác dụng phụ của chúng</figcaption>
</figure>

<Parallel>
<template #en>

Why do you think we didn't add a Swap() method to the Elephant class?

</template>
<template #vi>

Bạn nghĩ tại sao chúng tôi không thêm phương thức Swap() vào lớp Elephant?

</template>
</Parallel>

<figure id="fig-04-040" data-figs="4.40">
  <img src="/figs-vi/ch04/fig-04-040.jpg" alt="Fig. 4.40" />
  <figcaption><strong>Fig. 4.40</strong> Figure from Chapter 4: Types and references — Multiple references and their side effects<br><strong>Hình 4.40</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Nhiều tham chiếu và tác dụng phụ của chúng</figcaption>
</figure>

<h2><span class="hh-en">A special case: arrays</span> <span class="hh-vi">Một trường hợp đặc biệt: mảng</span></h2>

<Parallel>
<template #en>

Strings and arrays are different from the other data types you've seen so far, because they're the only ones without a set size (think about that for a bit).

</template>
<template #vi>

Chuỗi và mảng khác với các kiểu dữ liệu bạn đã thấy đến nay, vì chúng là những kiểu duy nhất không có kích thước cố định (nghĩ về điều đó một chút).

</template>
</Parallel>

<figure id="fig-04-041" data-figs="4.41">
  <img src="/figs-vi/ch04/fig-04-041.jpg" alt="Fig. 4.41" />
  <figcaption><strong>Fig. 4.41</strong> Figure from Chapter 4: Types and references — A special case: arrays<br><strong>Hình 4.41</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Một trường hợp đặc biệt: mảng</figcaption>
</figure>

<h2><span class="hh-en">Arrays can contain a bunch of reference variables, too</span> <span class="hh-vi">Mảng cũng có thể chứa nhiều biến tham chiếu</span></h2>

<figure id="fig-04-042" data-figs="4.42">
  <img src="/figs-vi/ch04/fig-04-042.jpg" alt="Fig. 4.42" />
  <figcaption><strong>Fig. 4.42</strong> Figure from Chapter 4: Types and references — Arrays can contain a bunch of reference variables, too<br><strong>Hình 4.42</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Mảng cũng có thể chứa nhiều biến tham chiếu</figcaption>
</figure>

<h2><span class="hh-en">Welcome to Sloppy Joe's Budget House o' Discount Sandwiches!</span> <span class="hh-vi">Chào mừng đến Quán bánh mì giá rẻ của Sloppy Joe!</span></h2>

<Parallel>
<template #en>

Sloppy Joe has a pile of meat, a whole lotta bread, and more condiments than you can shake a stick at. But what he doesn't have is a menu! Can you build a program that makes a new random menu for him every day?

</template>
<template #vi>

Sloppy Joe có một đống thịt, rất nhiều bánh mì và đủ loại gia vị hơn cả bạn có thể đếm. Nhưng thứ anh không có là thực đơn! Bạn có xây được chương trình tạo thực đơn ngẫu nhiên mới mỗi ngày cho anh không?

</template>
</Parallel>

<figure id="fig-04-043" data-figs="4.43">
  <img src="/figs-vi/ch04/fig-04-043.jpg" alt="Fig. 4.43" />
  <figcaption><strong>Fig. 4.43</strong> Figure from Chapter 4: Types and references — Welcome to Sloppy Joe's Budget House o' Discount Sandwiches!<br><strong>Hình 4.43</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Chào mừng đến Quán bánh mì giá rẻ của Sloppy Joe!</figcaption>
</figure>

<h2><span class="hh-en">Start a new project and add a MenuMaker class.</span> <span class="hh-vi">Tạo dự án mới và thêm lớp MenuMaker.</span></h2>

<Parallel>
<template #en>

If you need to build a menu, you need ingredients. And arrays would be perfect for those lists. We'll also need some way of choosing random ingredients to combine together into a sandwich. Luckily, the .NET Framework has a built-in class called Random that generates random numbers. So we'll have four fields in our class: a Randomizer field that holds a reference to a Random object, and three arrays of strings to hold the meats, condiments, and breads.

</template>
<template #vi>

Muốn làm thực đơn thì cần nguyên liệu. Và mảng rất phù hợp cho mấy danh sách đó. Ta cũng cần cách chọn nguyên liệu ngẫu nhiên để ghép thành một ổ bánh mì. May là .NET Framework có lớp dựng sẵn tên Random sinh số ngẫu nhiên. Vậy lớp của ta có bốn trường: một trường Randomizer giữ tham chiếu tới đối tượng Random, và ba mảng chuỗi chứa thịt, gia vị và bánh mì.

</template>
</Parallel>

<h2><span class="hh-en">MenuMaker</span> <span class="hh-vi">MenuMaker</span></h2>

<Parallel>
<template #en>

Randomizer Meats Condiments Breads GetMenuItem()

</template>
<template #vi>

Randomizer Meats Condiments Breads GetMenuItem()

</template>
</Parallel>

<figure id="fig-04-044" data-figs="4.44">
  <img src="/figs-vi/ch04/fig-04-044.jpg" alt="Fig. 4.44" />
  <figcaption><strong>Fig. 4.44</strong> Figure from Chapter 4: Types and references — MenuMaker<br><strong>Hình 4.44</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — MenuMaker</figcaption>
</figure>

<Parallel>
<template #en>

Notice how you're initializing these arrays? That's called a collection initializer, and you'll learn all about it in Chapter 8.

</template>
<template #vi>

Bạn có nhận ra cách khởi tạo các mảng này không? Đó gọi là collection initializer, bạn sẽ học kỹ ở Chương 8.

</template>
</Parallel>

<h2><span class="hh-en">Add a GetMenuItem() method to the class that generates a random sandwich.</span> <span class="hh-vi">Thêm phương thức GetMenuItem() vào lớp để tạo một món bánh mì ngẫu nhiên.</span></h2>

<Parallel>
<template #en>

The point of the class is to generate sandwiches, so let's add a method to do exactly that. It'll use the Random object's Next() method to choose a random meat, condiment, and bread from each array. When you pass an int parameter to Next(), the method returns a random number that's less than that parameter. So if your Random object is called Randomizer, then calling Randomizer.Next(7) will return a random number between 0 and 6.

So how do you know what parameter to pass into the Next() method? Well, that's easy-just pass in each array's Length. That will return the index of a random item in the array.

The GetMenuItem() method returns a string that contains a sandwich built from random elements in the three arrays.

</template>
<template #vi>

Mục đích của lớp là tạo bánh mì, nên hãy thêm phương thức làm đúng việc đó. Nó dùng phương thức Next() của đối tượng Random để chọn ngẫu nhiên một loại thịt, gia vị và bánh mì từ mỗi mảng. Khi bạn truyền một tham số int vào Next(), phương thức trả về số ngẫu nhiên nhỏ hơn tham số đó. Nên nếu đối tượng Random tên Randomizer, gọi Randomizer.Next(7) trả về số ngẫu nhiên từ 0 đến 6.

Vậy làm sao biết truyền tham số gì vào Next()? Rất dễ — truyền Length của từng mảng. Khi đó bạn nhận được chỉ số của một phần tử ngẫu nhiên trong mảng.

Phương thức GetMenuItem() trả về chuỗi mô tả một ổ bánh mì ghép từ các phần tử ngẫu nhiên của ba mảng.

</template>
</Parallel>

```
public string GetMenuItem() { string randomMeat = Meats[Randomizer.Next(Meats.Length)]; string randomBread = Breads[Randomizer.Next(Breads.Length)];
```

<Parallel>
<template #en>

passing Meats.Length to the Random object's Next() method. Since there are five items in the Meats array, Meats.Length is 5, so Next(5) will return a random number between 0 and 4.

</template>
<template #vi>

truyền Meats.Length vào phương thức Next() của đối tượng Random. Vì mảng Meats có năm phần tử, Meats.Length là 5, nên Next(5) trả về số ngẫu nhiên từ 0 đến 4.

</template>
</Parallel>

```
string randomCondiment = Condiments[Randomizer.Next(Condiments.Length)]; return randomMeat + " with " + randomCondiment + " on " + randomBread; } The method puts a random item from the Meats array into randomMeat by
```

<figure id="fig-04-045" data-figs="4.45">
  <img src="/figs-vi/ch04/fig-04-045.jpg" alt="Fig. 4.45" />
  <figcaption><strong>Fig. 4.45</strong> Figure from Chapter 4: Types and references — Add a GetMenuItem() method to the class that generates a random sandwich.<br><strong>Hình 4.45</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Thêm phương thức GetMenuItem() vào lớp để tạo một món bánh mì ngẫu nhiên.</figcaption>
</figure>

<h2><span class="hh-en">How it works…</span> <span class="hh-vi">Cách hoạt động…</span></h2>

<Parallel>
<template #en>

The randomizer.Next(7) method gets a random int that's less than 7. Meats.Length returns the number of elements in Meats. So randomizer.Next(Meats.Length) gives you a random number that's greater than or equal to zero, but less than the number of elements in the Meats array.

</template>
<template #vi>

Phương thức randomizer.Next(7) lấy một int ngẫu nhiên nhỏ hơn 7. Meats.Length trả về số phần tử trong Meats. Nên randomizer.Next(Meats.Length) cho số ngẫu nhiên ≥ 0 và nhỏ hơn số phần tử của mảng Meats.

</template>
</Parallel>

<h2><span class="hh-en">Meats[Randomizer.Next(Meats.Length)]</span> <span class="hh-vi">Meats[Randomizer.Next(Meats.Length)]</span></h2>

<figure id="fig-04-046" data-figs="4.46">
  <img src="/figs-vi/ch04/fig-04-046.jpg" alt="Fig. 4.46" />
  <figcaption><strong>Fig. 4.46</strong> Figure from Chapter 4: Types and references — Meats[Randomizer.Next(Meats.Length)]<br><strong>Hình 4.46</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Meats[Randomizer.Next(Meats.Length)]</figcaption>
</figure>

<Parallel>
<template #en>

Meats is an array of strings. It's got five elements, numbered from 0 to 4. So Meats[0] equals "Roast Beef", and Meats[3] equals "Ham".

</template>
<template #vi>

Meats là mảng chuỗi. Nó có năm phần tử, đánh số từ 0 đến 4. Nên Meats[0] là "Roast Beef", còn Meats[3] là "Ham".

</template>
</Parallel>

<h2><span class="hh-en">Build your form. 3</span> <span class="hh-vi">Xây biểu mẫu của bạn. 3</span></h2>

<Parallel>
<template #en>

Add six labels to the form, label1 through label6. Then add code to set each label's Text property using a MenuMaker object. You'll need to initialize the object using a new instance of the Random class. Here's the code:

</template>
<template #vi>

Thêm sáu nhãn vào biểu mẫu, label1 đến label6. Rồi thêm code đặt thuộc tính Text cho mỗi nhãn bằng một đối tượng MenuMaker. Bạn cần khởi tạo đối tượng với một instance mới của lớp Random. Đây là code:

</template>
</Parallel>

```
public Form1() {
```

```
InitializeComponent(); MenuMaker menu = new MenuMaker() { Randomizer = new Random() }; label1.Text = menu.GetMenuItem(); label2.Text = menu.GetMenuItem(); label3.Text = menu.GetMenuItem(); label4.Text = menu.GetMenuItem(); label5.Text = menu.GetMenuItem(); label6.Text = menu.GetMenuItem(); } Now you're all set to generate six different random sandwiches using the GetMenuItem() method.
```

<Parallel>
<template #en>

When you run the program, the six labels show six different random sandwiches.

</template>
<template #vi>

Khi chạy chương trình, sáu nhãn hiện sáu món bánh mì ngẫu nhiên khác nhau.

</template>
</Parallel>

<figure id="fig-04-047" data-figs="4.47">
  <img src="/figs-vi/ch04/fig-04-047.jpg" alt="Fig. 4.47" />
  <figcaption><strong>Fig. 4.47</strong> Figure from Chapter 4: Types and references — Build your form. 3<br><strong>Hình 4.47</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Xây biểu mẫu của bạn. 3</figcaption>
</figure>

<figure id="fig-04-048" data-figs="4.48">
  <img src="/figs-vi/ch04/fig-04-048.jpg" alt="Fig. 4.48" />
  <figcaption><strong>Fig. 4.48</strong> Figure from Chapter 4: Types and references — Build your form. 3<br><strong>Hình 4.48</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Xây biểu mẫu của bạn. 3</figcaption>
</figure>

<Parallel>
<template #en>

Use an object initializer to set the MenuMaker object's Randomizer field to a new instance of the Random class.

Here's something to think about. What would happen if you forgot to initialize the MenuMaker object's Randomizer field? Can you think of a way to keep this from happening?

</template>
<template #vi>

Dùng object initializer để đặt trường Randomizer của MenuMaker thành một instance mới của lớp Random.

Có một điều đáng nghĩ: điều gì xảy ra nếu bạn quên khởi tạo trường Randomizer của MenuMaker? Bạn có nghĩ ra cách ngăn chuyện đó không?

</template>
</Parallel>

<h2><span class="hh-en">Objects use references to talk to each other</span> <span class="hh-vi">Đối tượng dùng tham chiếu để trò chuyện với nhau</span></h2>

<Parallel>
<template #en>

So far, you've seen forms talk to objects by using reference variables to call their methods and check their fields. Objects can call one another's methods using references, too. In fact, there's nothing that a form can do that your objects can't do, because your form is just another object. And when objects talk to each other, one useful keyword that they have is this. Any time an object uses the this keyword, it's referring to itself-it's a reference that points to the object that calls it.

</template>
<template #vi>

Đến nay bạn thấy biểu mẫu nói chuyện với đối tượng bằng biến tham chiếu để gọi phương thức và kiểm tra trường. Đối tượng cũng gọi phương thức lẫn nhau qua tham chiếu. Thực ra, biểu mẫu làm được gì thì đối tượng của bạn cũng làm được, vì biểu mẫu chỉ là một đối tượng khác. Và khi các đối tượng trò chuyện, có một từ khóa rất hữu ích là this. Bất cứ khi nào đối tượng dùng this, nó đang nói về chính nó — một tham chiếu trỏ tới đối tượng gọi ra nó.

</template>
</Parallel>

<h2><span class="hh-en">Elephant</span> <span class="hh-vi">Elephant</span></h2>

<Parallel>
<template #en>

Name EarSize WhoAmI()

TellMe()

SpeakTo()

</template>
<template #vi>

Name EarSize WhoAmI()

TellMe()

SpeakTo()

</template>
</Parallel>

<h2><span class="hh-en">Here's a method to tell an elephant to speak.</span> <span class="hh-vi">Đây là phương thức bảo một con voi nói.</span></h2>

<Parallel>
<template #en>

Let's add a method to the Elephant class. Its first parameter is a message from an elephant. Its second parameter is the elephant that said it:

</template>
<template #vi>

Hãy thêm phương thức vào lớp Elephant. Tham số đầu là một lời nhắn từ một con voi. Tham số hai là con voi đã nói lời đó:

</template>
</Parallel>

```
public void TellMe(string message, Elephant whoSaidIt) {
```

```
MessageBox.Show(whoSaidIt.Name + " says: " + message); } Here's what it looks like when it's called. You can add to button4_Click(), but add it
```

<Parallel>
<template #en>

before the statement that resets the references! (lloyd = lucinda;)

</template>
<template #vi>

trước lệnh đặt lại các tham chiếu! (lloyd = lucinda;)

</template>
</Parallel>

```
lloyd.TellMe("Hi", lucinda);
```

<Parallel>
<template #en>

We called Lloyd's TellMe() method, and passed it two parameters: "Hi" and a reference to Lucinda's object. The method uses its whoSaidIt parameter to access the Name parameter of whatever elephant was passed into TellMe() using its second parameter.

</template>
<template #vi>

Chúng ta gọi phương thức TellMe() của Lloyd, truyền hai tham số: "Hi" và tham chiếu tới đối tượng của Lucinda. Phương thức dùng tham số whoSaidIt để truy cập trường Name của con voi được truyền vào qua tham số hai.

</template>
</Parallel>

<h2><span class="hh-en">Here's a method that calls another method.</span> <span class="hh-vi">Đây là phương thức gọi một phương thức khác.</span></h2>

<Parallel>
<template #en>

Now let's add this SpeakTo() method to the Elephant class. It uses a special keyword: this. That's a reference that lets an object talk about itself.

</template>
<template #vi>

Giờ thêm phương thức SpeakTo() này vào lớp Elephant. Nó dùng một từ khóa đặc biệt: this. Đó là tham chiếu cho phép đối tượng nói về chính nó.

</template>
</Parallel>

```
This method in the Elephant class calls another elephant's TalkTo() method. It lets one elephant communicate with another one. public void SpeakTo(Elephant whoToTalkTo, string message) { whoToTalkTo.TellMe(message, this); }
```

```
Let's take a closer look at how this works. lloyd.SpeakTo(lucinda, "Hello");
```

<Parallel>
<template #en>

When Lloyd's SpeakTo() method is called, it uses its whoToTalkTo parameter (which has a reference to Lucinda) to call Lucinda's TellMe() method.

So Lucinda acts as if she was called with ("Hello", lloyd), and shows this message:

</template>
<template #vi>

Khi phương thức SpeakTo() của Lloyd được gọi, nó dùng tham số whoToTalkTo (chứa tham chiếu tới Lucinda) để gọi TellMe() của Lucinda.

Nên Lucinda hành xử như thể được gọi với ("Hello", lloyd), và hiện thông báo này:

</template>
</Parallel>

<figure id="fig-04-049" data-figs="4.49">
  <img src="/figs-vi/ch04/fig-04-049.jpg" alt="Fig. 4.49" />
  <figcaption><strong>Fig. 4.49</strong> Figure from Chapter 4: Types and references — Here's a method that calls another method.<br><strong>Hình 4.49</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Đây là phương thức gọi một phương thức khác.</figcaption>
</figure>

<figure id="fig-04-050" data-figs="4.50">
  <img src="/figs-vi/ch04/fig-04-050.jpg" alt="Fig. 4.50" />
  <figcaption><strong>Fig. 4.50</strong> Figure from Chapter 4: Types and references — Here's a method that calls another method.<br><strong>Hình 4.50</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Đây là phương thức gọi một phương thức khác.</figcaption>
</figure>

<h2><span class="hh-en">Where no object has gone before</span> <span class="hh-vi">Nơi chưa đối tượng nào từng đặt chân</span></h2>

<figure id="fig-04-051" data-figs="4.51">
  <img src="/figs-vi/ch04/fig-04-051.jpg" alt="Fig. 4.51" />
  <figcaption><strong>Fig. 4.51</strong> Figure from Chapter 4: Types and references — Where no object has gone before<br><strong>Hình 4.51</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Nơi chưa đối tượng nào từng đặt chân</figcaption>
</figure>

<h2><span class="hh-en">Q: One more time-my form is an object?</span> <span class="hh-vi">Hỏi: Một lần nữa nhé — biểu mẫu của mình là một đối tượng à?</span></h2>

<Parallel>
<template #en>

A: Yes! That's why your form's code starts with a class declaration. Open up code for a form and see for yourself. Then open up Program.cs in any program you've written so far and look inside the Main() methodyou'll find "new Form1()".

</template>
<template #vi>

Đ: Đúng! Đó là lý do code biểu mẫu của bạn bắt đầu bằng khai báo lớp. Mở code của một biểu mẫu và tự kiểm chứng. Rồi mở Program.cs trong bất kỳ chương trình nào bạn đã viết, nhìn vào Main() — bạn sẽ thấy "new Form1()".

</template>
</Parallel>

<h2><span class="hh-en">Q: Why would I ever use null?</span> <span class="hh-vi">Hỏi: Khi nào mình cần dùng null?</span></h2>

<figure id="fig-04-052" data-figs="4.52">
  <img src="/figs-vi/ch04/fig-04-052.jpg" alt="Fig. 4.52" />
  <figcaption><strong>Fig. 4.52</strong> Figure from Chapter 4: Types and references — Q: Why would I ever use null?<br><strong>Hình 4.52</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Hỏi: Khi nào mình cần dùng null?</figcaption>
</figure>

<Parallel>
<template #en>

A: There are a few ways you see null used in typical programs. The most common way is testing for it: if (lloyd == null) { That test will return true if the lloyd reference is set to null.

Another way you'll see the null keyword used is when you want your object to get garbage-collected. If you've got a reference to an object and you're finished with the object, setting the reference to null will immediately mark it for collection (unless there's another reference to it somewhere).

Q: You keep talking about garbage collecting, but what's actually doing the collecting?

A: Remember how we talked about the Common Language Runtime (or CLR) back at the beginning of Chapter 2? That's the virtual machine that runs all .NET programs. A virtual machine is a way for it to isolate running programs from the rest of the operating system. One thing that virtual machines do is manage the memory that they use. That means that it keeps track of all of your objects, figures out when the last reference to the object disappears, and frees up the memory that it was using.

</template>
<template #vi>

Đ: Có vài cách null thường được dùng trong chương trình. Phổ biến nhất là kiểm tra nó: if (lloyd == null) { Phép kiểm tra trả về true nếu tham chiếu lloyd được đặt bằng null.

Cách khác dùng null là khi muốn đối tượng bị thu gom rác. Nếu bạn có tham chiếu tới đối tượng và dùng xong, gán tham chiếu đó bằng null sẽ đánh dấu nó thu gom ngay (trừ khi còn tham chiếu khác trỏ tới nó).

Hỏi: Cứ nói về thu gom rác mãi, nhưng thực ra cái gì đang thu gom thế?

Đ: Nhớ hồi đầu Chương 2 chúng ta nói về Common Language Runtime (CLR) không? Đó là máy ảo chạy mọi chương trình .NET. Máy ảo là cách cô lập chương trình đang chạy khỏi phần còn lại của hệ điều hành. Một việc máy ảo làm là quản lý bộ nhớ nó dùng: theo dõi mọi đối tượng của bạn, xác định khi tham chiếu cuối cùng biến mất, và giải phóng bộ nhớ đối tượng ấy.

</template>
</Parallel>

<Parallel>
<template #en>

Q: I'm still not sure I get how references work.

A: References are the way you use all of the methods and fields in an object. If you create a reference to a Dog object, you can then use that reference to access any methods you've created for the Dog object. If you have a (nonstatic) method called Dog.Bark() or Dog.Beg(), you can create a reference called spot. Then you can use that to access spot.Bark() or spot.Beg(). You could also change information in the fields for the object using the reference. So you could change a Breed field using spot.Breed.

Q: Wait, then doesn't that mean that every time I change a value through a reference I'm changing it for all of the other references to that object, too?

A: Yes. If rover is a reference to the same object as spot, changing rover. Breed to "beagle" would make it so that spot.Breed was "beagle."

</template>
<template #vi>

Hỏi: Mình vẫn chưa chắc hiểu tham chiếu hoạt động thế nào.

Đ: Tham chiếu là cách bạn dùng mọi phương thức và trường trong đối tượng. Nếu tạo tham chiếu tới đối tượng Dog, bạn dùng tham chiếu đó để gọi mọi phương thức đã định nghĩa cho Dog. Nếu có phương thức (không static) Dog.Bark() hay Dog.Beg(), bạn tạo tham chiếu tên spot, rồi dùng spot.Bark() hay spot.Beg(). Bạn cũng đổi thông tin trong trường của đối tượng qua tham chiếu, như spot.Breed.

Hỏi: Khoan, vậy có phải mỗi lần đổi giá trị qua một tham chiếu là đổi luôn cho mọi tham chiếu khác tới cùng đối tượng không?

Đ: Đúng. Nếu rover là tham chiếu tới cùng đối tượng với spot, đổi rover.Breed thành "beagle" thì spot.Breed cũng thành "beagle".

</template>
</Parallel>

<figure id="fig-04-053" data-figs="4.53">
  <img src="/figs-vi/ch04/fig-04-053.jpg" alt="Fig. 4.53" />
  <figcaption><strong>Fig. 4.53</strong> Figure from Chapter 4: Types and references — Q: Why would I ever use null?<br><strong>Hình 4.53</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Hỏi: Khi nào mình cần dùng null?</figcaption>
</figure>

<Parallel>
<template #en>

Q: I still don't get that stuff about different types holding different sized values. What's the deal with that?

A: OK. The thing about variables is they assign a size to your number no matter how big its value is. So if you name a variable and give it a long type even though the number is really small (like, say, 5), the CLR sets aside enough memory for it to get really big. When you think about it, that's really useful. After all, they're called variables because they change all the time.

The CLR assumes you know what you're doing and you're not going to give a variable a type that you don't need. So even though the number might not be big now, there's a chance that after some math happens, it'll change. The CLR gives it enough memory to handle whatever type of number you call it.

Q: Remind me again-what does

</template>
<template #vi>

Hỏi: Mình vẫn chưa hiểu chuyện các kiểu khác nhau chứa giá trị kích cỡ khác nhau. Là sao vậy?

Đ: Được. Vấn đề là biến ấn định kích thước cho số của bạn bất kể giá trị nó lớn hay nhỏ. Nếu bạn đặt tên biến và khai báo kiểu long dù số rất nhỏ (như 5), CLR vẫn dành đủ bộ nhớ để nó có thể phình to. Nghĩ mà xem, điều đó thực sự hữu ích. Sau cùng, chúng gọi là biến vì chúng thay đổi liên tục mà.

CLR giả định bạn biết mình đang làm gì và không gán cho biến kiểu thừa thãi. Nên dù số hiện chưa lớn, sau một phép tính nó có thể đổi. CLR cấp đủ bộ nhớ để xử lý bất cứ số thuộc kiểu bạn đã khai báo.

Hỏi: Nhắc mình lại — cái

</template>
</Parallel>

<figure id="fig-04-054" data-figs="4.54">
  <img src="/figs-vi/ch04/fig-04-054.jpg" alt="Fig. 4.54" />
  <figcaption><strong>Fig. 4.54</strong> Figure from Chapter 4: Types and references — Q: Why would I ever use null?<br><strong>Hình 4.54</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Hỏi: Khi nào mình cần dùng null?</figcaption>
</figure>

<Parallel>
<template #en>

this do?

A: this is a special variable that you can only use inside an object. When you're inside a class, you use this to refer to any field or method of that particular instance. It's especially useful when you're working with a class whose methods call other classes. One object can use it to send a reference to itself to another object. So if Spot calls one of Rover's methods passing this as a parameter, he's giving Rover a reference to the Spot object.

Any time you've got code in an object that's going to be instantiated, the instance can use the special this variable that has a reference to itself.

There's a very specific case where you don't declare a type. You'll learn about it when you use the var keyword in Chapter 14.

</template>
<template #vi>

this làm gì vậy?

Đ: this là biến đặc biệt chỉ dùng được bên trong một đối tượng. Khi ở trong lớp, bạn dùng this để chỉ bất kỳ trường hay phương thức của đúng instance đó. Nó đặc biệt hữu ích khi làm việc với lớp có phương thức gọi lớp khác: một đối tượng dùng it để gửi tham chiếu tới chính nó cho đối tượng khác. Nên nếu Spot gọi phương thức của Rover và truyền this làm tham số, anh đang đưa Rover tham chiếu tới đối tượng Spot.

Bất cứ khi nào có code trong đối tượng sẽ được khởi tạo, instance đó dùng được biến đặc biệt this chứa tham chiếu tới chính nó.

Có một trường hợp rất cụ thể bạn không khai báo kiểu. Bạn sẽ học khi dùng từ khóa var ở Chương 14.

</template>
</Parallel>

<Parallel>
<template #en>

- ¢ ¢ When you declare a variable you specify a type and a variable name. Sometimes you combine it with setting the value on the same line of code.
- ¢ ¢ There are value types for variables that hold different sizes of numbers. The biggest numbers should be of the type long and the smallest ones (up to 255) can be declared as bytes.
- ¢ ¢ Every value type has a size, and you can't put a value of a bigger type into a smaller variable, no matter what the actual size of the data is.
- ¢ ¢ When you're using literal values, use the F suffix to indicate a float (15.6F) and M for a decimal (36.12M).
- ¢ ¢ There are a few types (like short to int) that C# knows how to convert automatically. When the compiler won't let you set a variable equal to a value of a different type, that's when you need to cast it.

</template>
<template #vi>

- ¢ ¢ Khi khai báo biến bạn chỉ định kiểu và tên biến. Đôi khi bạn gộp luôn việc gán giá trị trên cùng dòng.
- ¢ ¢ Có các kiểu giá trị cho biến chứa số cỡ khác nhau. Số lớn nhất nên kiểu long, số nhỏ nhất (đến 255) khai báo byte.
- ¢ ¢ Mỗi kiểu giá trị có kích thước riêng, và bạn không thể đưa giá trị của kiểu lớn vào biến nhỏ hơn, bất kể dữ liệu thực tế nhỏ thế nào.
- ¢ ¢ Khi dùng hằng số, thêm hậu tố F cho float (15.6F) và M cho decimal (36.12M).
- ¢ ¢ Có vài kiểu (như short sang int) C# biết tự chuyển. Khi trình biên dịch không cho gán giá trị kiểu khác vào biến, đó là lúc bạn cần ép kiểu.

</template>
</Parallel>

<Parallel>
<template #en>

- ¢ ¢ There are some words that are reserved by the language and you can't name your variables with them. They're words like for, while, using, new, and others that do specific things in the language.
- ¢ ¢ References are like labels: you can have as many references to an object as you want, and they all refer to the same thing.
- ¢ ¢ If an object doesn't have any references to it, it eventually gets garbage-collected.

</template>
<template #vi>

- ¢ ¢ Có những từ ngôn ngữ dành riêng, bạn không được đặt tên biến trùng. Đó là for, while, using, new và những từ làm việc cụ thể trong ngôn ngữ.
- ¢ ¢ Tham chiếu giống nhãn: bạn có bao nhiêu tham chiếu tới một đối tượng cũng được, tất cả đều trỏ cùng một thứ.
- ¢ ¢ Nếu đối tượng không còn tham chiếu nào, cuối cùng nó sẽ bị thu gom rác.

</template>
</Parallel>

<figure id="fig-04-055" data-figs="4.55">
  <img src="/figs-vi/ch04/fig-04-055.jpg" alt="Fig. 4.55" />
  <figcaption><strong>Fig. 4.55</strong> Figure from Chapter 4: Types and references — Q: Why would I ever use null?<br><strong>Hình 4.55</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Hỏi: Khi nào mình cần dùng null?</figcaption>
</figure>

<figure id="fig-04-056" data-figs="4.56">
  <img src="/figs-vi/ch04/fig-04-056.jpg" alt="Fig. 4.56" />
  <figcaption><strong>Fig. 4.56</strong> Figure from Chapter 4: Types and references — Q: Why would I ever use null?<br><strong>Hình 4.56</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Hỏi: Khi nào mình cần dùng null?</figcaption>
</figure>

<figure id="fig-04-057" data-figs="4.57">
  <img src="/figs-vi/ch04/fig-04-057.jpg" alt="Fig. 4.57" />
  <figcaption><strong>Fig. 4.57</strong> Figure from Chapter 4: Types and references — Q: Why would I ever use null?<br><strong>Hình 4.57</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Hỏi: Khi nào mình cần dùng null?</figcaption>
</figure>

<Parallel>
<template #en>

Answers on page 185.

</template>
<template #vi>

Đáp án ở trang 185.

</template>
</Parallel>

<h2><span class="hh-en">types and references</span> <span class="hh-vi">types and references</span></h2>

<figure id="fig-04-058" data-figs="4.58">
  <img src="/figs-vi/ch04/fig-04-058.jpg" alt="Fig. 4.58" />
  <figcaption><strong>Fig. 4.58</strong> Figure from Chapter 4: Types and references — types and references<br><strong>Hình 4.58</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — types and references</figcaption>
</figure>

<h2><span class="hh-en">Build a typing game</span> <span class="hh-vi">Xây trò chơi gõ phím</span></h2>

<Parallel>
<template #en>

You've reached a milestone...you know enough to build a game! Here's how your game will work. The form will display random letters. If the player types one of them, it disappears and the accuracy rate goes up. If the player types an incorrect letter, the accuracy rate goes down. As the player keeps typing letters, the game goes faster and faster, getting more difficult with each correct letter. If the form fills up with letters, the game is over!

</template>
<template #vi>

Bạn đã tới một cột mốc... đủ kiến thức để xây một trò chơi rồi! Đây là cách trò chơi hoạt động. Biểu mẫu hiện các chữ cái ngẫu nhiên. Nếu người chơi gõ đúng một chữ, chữ đó biến mất và tỷ lệ chính xác tăng lên. Nếu gõ sai, tỷ lệ chính xác giảm. Càng gõ nhiều chữ đúng, trò chơi càng nhanh và khó dần lên. Nếu biểu mẫu đầy chữ, cuộc chơi kết thúc!

</template>
</Parallel>

<figure id="fig-04-059" data-figs="4.59">
  <img src="/figs-vi/ch04/fig-04-059.jpg" alt="Fig. 4.59" />
  <figcaption><strong>Fig. 4.59</strong> Figure from Chapter 4: Types and references — Build a typing game<br><strong>Hình 4.59</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Xây trò chơi gõ phím</figcaption>
</figure>

<figure id="fig-04-060" data-figs="4.60">
  <img src="/figs-vi/ch04/fig-04-060.jpg" alt="Fig. 4.60" />
  <figcaption><strong>Fig. 4.60</strong> Figure from Chapter 4: Types and references — Build a typing game<br><strong>Hình 4.60</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Xây trò chơi gõ phím</figcaption>
</figure>

<Parallel>
<template #en>

- Build the form. Here's what the form will look like in the form designer: 1

You'll need to:

- ≥ ≥ Turn off the minimize box and maximize box. Then set the form's FormBorderStyle property to Fixed3D. That way, the player won't be able to accidentally drag and resize it. Then resize it so that it's much wider than it is tall (we set our form's size to 876, 174).
- ≥ ≥ Drag a ListBox out of the toolbox onto the form. Set its Dock property to Fill, and its MultiColumn property to True. Set its Font to 72 point bold.
- ≥ ≥ In the toolbox, expand the All Windows Forms group at the top. This will display many controls. Find the Timer control and double-click on it to add it to your form.
- ≥ ≥ Find the StatusStrip in the All Windows Forms group in the toolbox and double-click on it to add a status bar to your form. You should now see the StatusStrip and Timer icons in the gray area at the bottom of the form designer:

</template>
<template #vi>

- Xây biểu mẫu. Đây là dạng biểu mẫu trong form designer: 1

Bạn cần:

- ≥ ≥ Tắt ô thu nhỏ và ô phóng to. Rồi đặt FormBorderStyle của biểu mẫu thành Fixed3D. Nhờ vậy người chơi không kéo đổi kích thước lỡ tay. Rồi chỉnh kích thước để rộng hơn nhiều so với cao (chúng tôi đặt 876, 174).
- ≥ ≥ Kéo ListBox từ toolbox vào biểu mẫu. Đặt Dock = Fill, MultiColumn = True, Font = 72 point bold.
- ≥ ≥ Trong toolbox, mở rộng nhóm All Windows Forms ở trên cùng. Nhiều điều khiển sẽ hiện ra. Tìm Timer và nhấp đúp để thêm vào biểu mẫu.
- ≥ ≥ Tìm StatusStrip trong nhóm All Windows Forms và nhấp đúp để thêm thanh trạng thái. Giờ bạn sẽ thấy biểu tượng StatusStrip và Timer ở vùng xám dưới form designer:

</template>
</Parallel>

<figure id="fig-04-061" data-figs="4.61">
  <img src="/figs-vi/ch04/fig-04-061.jpg" alt="Fig. 4.61" />
  <figcaption><strong>Fig. 4.61</strong> Figure from Chapter 4: Types and references — Build a typing game<br><strong>Hình 4.61</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Xây trò chơi gõ phím</figcaption>
</figure>

<figure id="fig-04-062" data-figs="4.62">
  <img src="/figs-vi/ch04/fig-04-062.jpg" alt="Fig. 4.62" />
  <figcaption><strong>Fig. 4.62</strong> Figure from Chapter 4: Types and references — Build a typing game<br><strong>Hình 4.62</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Xây trò chơi gõ phím</figcaption>
</figure>

<Parallel>
<template #en>

See how you can use a Timer to make your form do more than one thing at once? Take a minute and flip to #4 in the "Leftovers" appendix to learn about another way to do that.

</template>
<template #vi>

Thấy chưa, dùng Timer giúp biểu mẫu làm nhiều việc cùng lúc? Dành chút lật sang mục #4 trong phụ lục "Leftovers" để xem cách khác làm điều đó.

</template>
</Parallel>

<figure id="fig-04-063" data-figs="4.63">
  <img src="/figs-vi/ch04/fig-04-063.jpg" alt="Fig. 4.63" />
  <figcaption><strong>Fig. 4.63</strong> Figure from Chapter 4: Types and references — Build a typing game<br><strong>Hình 4.63</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Xây trò chơi gõ phím</figcaption>
</figure>

<figure id="fig-04-064" data-figs="4.64">
  <img src="/figs-vi/ch04/fig-04-064.jpg" alt="Fig. 4.64" />
  <figcaption><strong>Fig. 4.64</strong> Figure from Chapter 4: Types and references — Build a typing game<br><strong>Hình 4.64</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Xây trò chơi gõ phím</figcaption>
</figure>

<h2><span class="hh-en">Set up the StatusStrip control. 2</span> <span class="hh-vi">Thiết lập điều khiển StatusStrip. 2</span></h2>

<Parallel>
<template #en>

Take a closer look at the status bar at the bottom of the screenshot. On one side, it's got a series of labels:

And on the other side, it's got a label and a progress bar:

</template>
<template #vi>

Nhìn kỹ thanh trạng thái dưới ảnh chụp. Một bên là dãy nhãn:

Còn bên kia là một nhãn và một thanh tiến trình:

</template>
</Parallel>

<figure id="fig-04-065" data-figs="4.65">
  <img src="/figs-vi/ch04/fig-04-065.jpg" alt="Fig. 4.65" />
  <figcaption><strong>Fig. 4.65</strong> Figure from Chapter 4: Types and references — Set up the StatusStrip control. 2<br><strong>Hình 4.65</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Thiết lập điều khiển StatusStrip. 2</figcaption>
</figure>

<Parallel>
<template #en>

You'll be using three new controls, but they're easy to work with!

Even though you haven't seen a ListBox, StatusStrip, or Timer before, you already know how to set their properties and work with them in your code. You'll learn a lot more about them in the next few chapters.

Add a StatusLabel to your StatusStrip by clicking its drop-down and selecting StatusLabel. Then do the following:

- ≥ ≥ Use the Properties window to set its (Name) to correctLabel and its Text to "Correct: 0". Add three more StatusLabels: missedLabel, totalLabel, and accuracyLabel, and set their Text properties to "Missed: 0", "Total: 0", and "Accuracy: 0%".
- ≥ ≥ Add one more StatusLabel. Set its Spring to True, TextAlign to MiddleRight, and Text to "Difficulty". Finally, add a ProgressBar and name it difficultyProgressBar.

</template>
<template #vi>

Bạn sẽ dùng ba điều khiển mới, nhưng dễ làm lắm!

Dù chưa từng thấy ListBox, StatusStrip hay Timer, bạn đã biết cách đặt thuộc tính và làm việc với chúng trong code. Bạn sẽ học thêm nhiều về chúng ở mấy chương tới.

Thêm StatusLabel vào StatusStrip bằng cách nhấn mũi tên thả xuống và chọn StatusLabel. Rồi làm:

- ≥ ≥ Dùng Properties đặt (Name) là correctLabel và Text là "Correct: 0". Thêm ba StatusLabels nữa: missedLabel, totalLabel, accuracyLabel, với Text lần lượt "Missed: 0", "Total: 0", "Accuracy: 0%".
- ≥ ≥ Thêm một StatusLabel nữa. Đặt Spring = True, TextAlign = MiddleRight, Text = "Difficulty". Cuối cùng thêm ProgressBar và đặt tên difficultyProgressBar.

</template>
</Parallel>

<Parallel>
<template #en>

- ≥ ≥ Set the StatusStrip's SizingGrip property to False (hit Escape if you've got a child StatusLabel or ProgressBar selected to return the IDE's focus to the parent StatusStrip).

</template>
<template #vi>

- ≥ ≥ Đặt SizingGrip của StatusStrip thành False (nhấn Escape nếu đang chọn StatusLabel hay ProgressBar con để trả tiêu điểm về StatusStrip cha).

</template>
</Parallel>

<figure id="fig-04-066" data-figs="4.66">
  <img src="/figs-vi/ch04/fig-04-066.jpg" alt="Fig. 4.66" />
  <figcaption><strong>Fig. 4.66</strong> Figure from Chapter 4: Types and references — Set up the StatusStrip control. 2<br><strong>Hình 4.66</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Thiết lập điều khiển StatusStrip. 2</figcaption>
</figure>

<h2><span class="hh-en">Set up the Timer control. 3</span> <span class="hh-vi">Thiết lập điều khiển Timer. 3</span></h2>

<Parallel>
<template #en>

Did you notice how your Timer control didn't show up on your form? That's because the Timer is a nonvisual control. It doesn't actually change the look and feel of the form. It does exactly one thing: it calls a method over and over again. Set the Timer control's Interval property to 800, so that it calls its method every 800 milliseconds. Then double-click on the timer1 icon in the designer. The IDE will do what it always does when you double-click on a control: it will add a method to your form. This time, it'll add one called timer1\_Tick. Here's the code for it:

</template>
<template #vi>

Bạn có để ý điều khiển Timer không xuất hiện trên biểu mẫu không? Vì Timer là điều khiển phi trực quan. Nó không đổi giao diện biểu mẫu. Nó làm đúng một việc: gọi đi gọi lại một phương thức. Đặt Interval của Timer là 800 để nó gọi phương thức mỗi 800 mili-giây. Rồi nhấp đúp biểu tượng timer1 trong designer. IDE sẽ thêm phương thức, lần này tên timer1_Tick. Đây là code:

</template>
</Parallel>

```
You'll add a field called "random" in just a minute. Can you guess what its type will be? The Timer class has a Start() method, but
```

```
private void timer1_Tick(object sender, EventArgs e) { // Add a random key to the ListBox listBox1.Items.Add((Keys)random.Next(65, 90)); if (listBox1.Items.Count > 7) { listBox1.Items.Clear(); listBox1.Items.Add("Game over"); timer1.Stop(); } } you don't need to call it for this project. Instead, you'll set its Enabled property to True, which makes it start automatically.
```

<figure id="fig-04-067" data-figs="4.67">
  <img src="/figs-vi/ch04/fig-04-067.jpg" alt="Fig. 4.67" />
  <figcaption><strong>Fig. 4.67</strong> Figure from Chapter 4: Types and references — Set up the Timer control. 3<br><strong>Hình 4.67</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Thiết lập điều khiển Timer. 3</figcaption>
</figure>

<h2><span class="hh-en">Add a class to keep track of the player stats. 4</span> <span class="hh-vi">Thêm lớp theo dõi thống kê của người chơi. 4</span></h2>

<Parallel>
<template #en>

If the form is going to display the total number of keys the player pressed, the number that were missed and the number that were correct, and the player's accuracy, then we'll need a way to keep track of all that data. Sounds like a job for a new class! Add a class called Stats to your project. It'll have four int fields called Total, Missed, Correct, and Accuracy, and a method called Update with one bool parameter: true if the player typed a correct letter that was in the ListBox, or false if the player missed one.

</template>
<template #vi>

Nếu biểu mẫu cần hiện tổng số phím người chơi gõ, số phím trượt, số phím đúng và độ chính xác, ta cần cách lưu hết dữ liệu đó. Nghe như việc của một lớp mới! Thêm lớp Stats vào dự án. Nó có bốn trường int Total, Missed, Correct, Accuracy và phương thức Update với một tham số bool: true nếu người chơi gõ đúng chữ có trong ListBox, false nếu gõ trượt.

</template>
</Parallel>

<figure id="fig-04-068" data-figs="4.68">
  <img src="/figs-vi/ch04/fig-04-068.jpg" alt="Fig. 4.68" />
  <figcaption><strong>Fig. 4.68</strong> Figure from Chapter 4: Types and references — Add a class to keep track of the player stats. 4<br><strong>Hình 4.68</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Thêm lớp theo dõi thống kê của người chơi. 4</figcaption>
</figure>

<h2><span class="hh-en">Stats</span> <span class="hh-vi">Stats</span></h2>

<Parallel>
<template #en>

Total Missed Correct Accuracy Update()

</template>
<template #vi>

Total Missed Correct Accuracy Update()

</template>
</Parallel>

```
class Stats { public int Total = 0; public int Missed = 0; public int Correct = 0; public int Accuracy = 0; public void Update(bool correctKey) { Total++; if (!correctKey) { Missed++; } else { Correct++; } Accuracy = 100 * Correct / (Missed + Correct); } } Every time the Update() method is called, it recalculates the % correct and puts it in the Accuracy field.
```

<h2><span class="hh-en">Add fields to your form to hold a Stats object and a Random object. 5</span> <span class="hh-vi">Thêm trường vào biểu mẫu để chứa đối tượng Stats và đối tượng Random. 5</span></h2>

<Parallel>
<template #en>

You'll need an instance of your new Stats class to actually store the information, so add a field called stats to store it. And you already saw that you'll need a field called random-it'll contain a Random object.

</template>
<template #vi>

Bạn cần một instance của lớp Stats mới để thực sự lưu thông tin, nên thêm trường stats để chứa nó. Và như bạn thấy, cần trường random chứa đối tượng Random.

</template>
</Parallel>

```
Add the two fields to the top of your form: public partial class Form1 : Form { Random random = new Random(); Stats stats = new Stats(); ...
```

<Parallel>
<template #en>

Before you go on, there are three properties you need to set. Set the Timer control's Enabled property to True, the ProgressBar control's Maximum property to 701, and the Form's KeyPreview property to True. Take a minute and figure out why you need those properties. What happens if you don't set them?

</template>
<template #vi>

Trước khi đi tiếp, có ba thuộc tính bạn cần đặt: Enabled của Timer = True, Maximum của ProgressBar = 701, và KeyPreview của Form = True. Dành chút suy nghĩ xem tại sao cần các thuộc tính này. Chuyện gì xảy ra nếu không đặt?

</template>
</Parallel>

<figure id="fig-04-069" data-figs="4.69">
  <img src="/figs-vi/ch04/fig-04-069.jpg" alt="Fig. 4.69" />
  <figcaption><strong>Fig. 4.69</strong> Figure from Chapter 4: Types and references — Add fields to your form to hold a Stats object and a Random object. 5<br><strong>Hình 4.69</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Thêm trường vào biểu mẫu để chứa đối tượng Stats và đối tượng Random. 5</figcaption>
</figure>

<h2><span class="hh-en">Handle the keystrokes. 6</span> <span class="hh-vi">Xử lý các lần nhấn phím. 6</span></h2>

<Parallel>
<template #en>

There's one last thing your game needs to do: any time the player hits a key, it needs to check if that key is correct (and remove the letter from the ListBox if it is), and update the stats on the StatusStrip.

</template>
<template #vi>

Còn một việc cuối cùng trò chơi cần làm: bất cứ khi nào người chơi gõ phím, cần kiểm tra phím đó đúng không (và xóa chữ khỏi ListBox nếu đúng), rồi cập nhật thống kê trên StatusStrip.

</template>
</Parallel>

<figure id="fig-04-070" data-figs="4.70">
  <img src="/figs-vi/ch04/fig-04-070.jpg" alt="Fig. 4.70" />
  <figcaption><strong>Fig. 4.70</strong> Figure from Chapter 4: Types and references — Handle the keystrokes. 6<br><strong>Hình 4.70</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Xử lý các lần nhấn phím. 6</figcaption>
</figure>

```
private void Form1_KeyDown(object sender, KeyEventArgs e) { // If the user pressed a key that's in the ListBox, remove it // and then make the game a little faster if (listBox1.Items.Contains(e.KeyCode)) { listBox1.Items.Remove(e.KeyCode); listBox1.Refresh(); if (timer1.Interval > 400) timer1.Interval -= 10; if (timer1.Interval > 250) timer1.Interval -= 7; if (timer1.Interval > 100) timer1.Interval -= 2; difficultyProgressBar.Value = 800 - timer1.Interval; // The user pressed a correct key, so update the Stats object // by calling its Update() method with the argument true stats.Update(true); } else { // The user pressed an incorrect key, so update the Stats object // by calling its Update() method with the argument false stats.Update(false); } // Update the labels on the StatusStrip correctLabel.Text = "Correct: " + stats.Correct; missedLabel.Text = "Missed: " + stats.Missed; totalLabel.Text = "Total: " + stats.Total; accuracyLabel.Text = "Accuracy: " + stats.Accuracy + "%"; } This is the part that increases the difficulty as the player gets more keys right. You can make the game easier by reducing the amounts that are subtracted from timer1.Interval, or make it harder by increasing them. This if statement checks the ListBox to see if it contains the key the player pressed. If it does, then the key gets removed from the ListBox and the game difficulty is increased. When the player presses a key, the Form1_KeyDown() method calls the Stats object's Update() method to update the player stats, and then it displays them in the StatusStrip. These are called events, and you'll learn a lot more
```

<h2><span class="hh-en">Run your game. 7</span> <span class="hh-vi">Chạy trò chơi. 7</span></h2>

<Parallel>
<template #en>

Your game's done! Give it a shot and see how well you do. You may need to adjust the font size of the ListBox to make sure it holds exactly seven letters, and you can change the difficulty by adjusting the values that are subtracted from timer1.Interval in the Form1\_KeyDown() method.

</template>
<template #vi>

Trò chơi xong rồi! Thử chơi xem bạn làm được bao nhiêu. Bạn có thể chỉnh cỡ chữ ListBox để nó chứa đúng bảy chữ, và đổi độ khó bằng cách chỉnh giá trị bị trừ khỏi timer1.Interval trong Form1_KeyDown().

</template>
</Parallel>

<figure id="fig-04-071" data-figs="4.71">
  <img src="/figs-vi/ch04/fig-04-071.jpg" alt="Fig. 4.71" />
  <figcaption><strong>Fig. 4.71</strong> Figure from Chapter 4: Types and references — Run your game. 7<br><strong>Hình 4.71</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Chạy trò chơi. 7</figcaption>
</figure>

<figure id="fig-04-072" data-figs="4.72">
  <img src="/figs-vi/ch04/fig-04-072.jpg" alt="Fig. 4.72" />
  <figcaption><strong>Fig. 4.72</strong> Figure from Chapter 4: Types and references — Run your game. 7<br><strong>Hình 4.72</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Chạy trò chơi. 7</figcaption>
</figure>

<Parallel>
<template #en>

Go back to the form designer and select the form. Then go to the Properties window and click on the lightning bolt button. Scroll to the KeyDown row and double-click on it. This tells the IDE to add a method called Form1\_KeyDown() that gets called every time the user presses a key. Here's the code for the method: Click this button to change the Properties window's view. The button to the left of it switches the Properties window back to showing you properties. about them later on.

This game only runs once. Can you figure out how to modify it so the player can start a new game when it's displaying "Game Over"?

</template>
<template #vi>

Quay lại form designer và chọn biểu mẫu. Vào Properties nhấn nút tia sét. Cuộn tới dòng KeyDown và nhấp đúp. IDE thêm phương thức Form1_KeyDown() chạy mỗi khi người dùng nhấn phím. Đây là code:

Nhấn nút này để đổi chế độ xem của cửa sổ Properties. Nút bên trái chuyển về xem thuộc tính.

Trò chơi này chỉ chạy một lần. Bạn có nghĩ ra cách sửa để người chơi bắt đầu ván mới khi hiện "Game Over" không?

</template>
</Parallel>

<h2><span class="hh-en">Controls are objects, just like any other object</span> <span class="hh-vi">Điều khiển cũng là đối tượng, như mọi đối tượng khác</span></h2>

<Parallel>
<template #en>

You've built plenty of forms by dragging controls out of the toolbox. It turns out that those controls are just regular old objects. And since they're objects, you can add references to them and work with them like you'd work with an instance of a class that you wrote yourself. Let's see a live example of that by building a program that animates some Label controls by bouncing them back and forth on a form.

</template>
<template #vi>

Bạn đã xây nhiều biểu mẫu bằng cách kéo điều khiển từ toolbox. Hóa ra mấy điều khiển đó cũng chỉ là đối tượng thường. Vì là đối tượng, bạn thêm tham chiếu tới chúng và làm việc như với instance của lớp tự viết. Hãy xem ví dụ thực tế bằng cách xây chương trình cho các điều khiển Label nảy qua nảy lại trên biểu mẫu.

</template>
</Parallel>

<figure id="fig-04-073" data-figs="4.73">
  <img src="/figs-vi/ch04/fig-04-073.jpg" alt="Fig. 4.73" />
  <figcaption><strong>Fig. 4.73</strong> Figure from Chapter 4: Types and references — Controls are objects, just like any other object<br><strong>Hình 4.73</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Điều khiển cũng là đối tượng, như mọi đối tượng khác</figcaption>
</figure>

<figure id="fig-04-074" data-figs="4.74">
  <img src="/figs-vi/ch04/fig-04-074.jpg" alt="Fig. 4.74" />
  <figcaption><strong>Fig. 4.74</strong> Figure from Chapter 4: Types and references — Controls are objects, just like any other object<br><strong>Hình 4.74</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Điều khiển cũng là đối tượng, như mọi đối tượng khác</figcaption>
</figure>

<Parallel>
<template #en>

- Add a class called LabelBouncer. Here's the code for it: 2

</template>
<template #vi>

- Thêm lớp LabelBouncer. Đây là code: 2

</template>
</Parallel>

```
180 Chapter 4 using System.Windows.Forms; class LabelBouncer { public Label MyLabel; public bool GoingForward = true; public void Move() { if (MyLabel != null) { if (GoingForward == true) { MyLabel.Left += 5; if (MyLabel.Left >= MyLabel.Parent.Width - MyLabel.Width) { GoingForward = false; } } else { MyLabel.Left -= 5; if (MyLabel.Left <= 0) { GoingForward = true; } } } } } This class has a field called MyLabel with the type Label, which means it holds a reference to a Label object. Like all references, it starts out null. It will get set to one of the labels on the form. You'll need this "using" line because Label is in this namespace. This Boolean flips from true to false to true again as the label bounces back and forth across the form. All you need to do to bounce a label across a form is to create a new instance of the LabelBouncer class, set its MyLabel field to point to a Label control on the form, and then call its Move() method over and over again. Each time the Move() method is called, the LabelBouncer nudges the label by changing its Left property. If the GoingForward field is true, then it nudges it to the right by adding 5; otherwise, it nudges it to the left by subtracting 5. Every control has a Parent property that contains a reference to the form, because the The Move() method figures out if the label has hit the right edge of the form by using >= to check if its Left property is greater than or equal to the width of the form. When you drag a control around a form, the IDE sets the Top and Left properties. Your programs can use these properties to move controls around the form. Why do you think we need to subtract the width of the label from the width of the form?
```

<Parallel>
<template #en>

form is an object too!

- Here's the code for the form. See if you can figure out exactly what's going on here. It uses an array of LabelBouncer objects to bounce labels back and forth, and has the Timer's Tick event handler method call their Move() methods over and over again.

</template>
<template #vi>

form cũng là một đối tượng! / - Đây là code của biểu mẫu. Xem bạn đoán được chuyện gì đang xảy ra không. Nó dùng mảng đối tượng LabelBouncer để nảy nhãn qua lại, và để trình xử lý Tick của Timer gọi Move() lặp đi lặp lại.

</template>
</Parallel>

<figure id="fig-04-075" data-figs="4.75">
  <img src="/figs-vi/ch04/fig-04-075.jpg" alt="Fig. 4.75" />
  <figcaption><strong>Fig. 4.75</strong> Figure from Chapter 4: Types and references — Controls are objects, just like any other object<br><strong>Hình 4.75</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Điều khiển cũng là đối tượng, như mọi đối tượng khác</figcaption>
</figure>

<figure id="fig-04-076" data-figs="4.76">
  <img src="/figs-vi/ch04/fig-04-076.jpg" alt="Fig. 4.76" />
  <figcaption><strong>Fig. 4.76</strong> Figure from Chapter 4: Types and references — Controls are objects, just like any other object<br><strong>Hình 4.76</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Điều khiển cũng là đối tượng, như mọi đối tượng khác</figcaption>
</figure>

<Parallel>
<template #en>

public partial class Form1 : Form { public Form1() { InitializeComponent(); } LabelBouncer[] bouncers = new LabelBouncer[3]; private void ToggleBouncing(int index, Label labelToBounce) { if (bouncers[index] == null) { bouncers[index] = new LabelBouncer(); bouncers[index].MyLabel = labelToBounce; } else { bouncers[index] = null; } } private void button1\_Click(object sender, EventArgs e) { ToggleBouncing(0, label1); } private void button2\_Click(object sender, EventArgs e) { ToggleBouncing(1, label2); } private void button3\_Click(object sender, EventArgs e) { ToggleBouncing(2, label3); } private void timer1\_Tick(object sender, EventArgs e) { for (int i = 0; i &lt; 3; i++) { if (bouncers[i] != null) { bouncers[i].Move(); } } } } Click button1 to start label1 bouncing. Click it again to stop it. The other two buttons control the other two labels. The labels will keep bouncing off the edges of the form, even if you drag it wider or narrower. Since controls are just objects, you can pass references to them as method parameters and store them in arrays, fields, and variables. Each button calls the ToggleBouncing() method, passing it an index of an array and a reference to one of the Labels on the form. The form stores an array of LabelBouncer references in a field called bouncers. When the ToggleBouncing() method is called, it uses the index parameter to check an element of the array. If the element is null, it creates a new LabelBouncer object and stores its reference in the array; otherwise, it clears the element by setting it to null. The Timer uses a for loop to call each LabelBouncer's Move() method, but only if it's not null. Setting the element to null stops it from bouncing on the form. Can you follow exactly what's going on with the button event handlers? Your job is to figure out how they turn the bouncing on and off for the labels.

</template>
<template #vi>

public partial class Form1 : Form { public Form1() { InitializeComponent(); } LabelBouncer[] bouncers = new LabelBouncer[3]; private void ToggleBouncing(int index, Label labelToBounce) { if (bouncers[index] == null) { bouncers[index] = new LabelBouncer(); bouncers[index].MyLabel = labelToBounce; } else { bouncers[index] = null; } } private void button1_Click(object sender, EventArgs e) { ToggleBouncing(0, label1); } private void button2_Click(object sender, EventArgs e) { ToggleBouncing(1, label2); } private void button3_Click(object sender, EventArgs e) { ToggleBouncing(2, label3); } private void timer1_Tick(object sender, EventArgs e) { for (int i = 0; i < 3; i++) { if (bouncers[i] != null) { bouncers[i].Move(); } } } } Nhấn button1 để label1 bắt đầu nảy. Nhấn lại để dừng. Hai nút kia điều khiển hai nhãn còn lại. Các nhãn cứ nảy tới lui ở mép biểu mẫu, dù bạn kéo rộng hay hẹp hơn. Vì điều khiển chỉ là đối tượng, bạn truyền tham chiếu tới chúng làm tham số phương thức và lưu trong mảng, trường, biến. Mỗi nút gọi ToggleBouncing(), truyền chỉ số mảng và tham chiếu tới một Label trên biểu mẫu. Biểu mẫu lưu mảng tham chiếu LabelBouncer trong trường bouncers. Khi ToggleBouncing() được gọi, nó dùng chỉ số để kiểm tra một phần tử. Nếu phần tử là null, nó tạo đối tượng LabelBouncer mới và lưu tham chiếu vào mảng; ngược lại xóa phần tử bằng null. Timer dùng vòng for gọi Move() của từng LabelBouncer, nhưng chỉ khi không null. Gán phần tử bằng null sẽ dừng nhãn không nảy nữa. Bạn theo dõi nổi trình xử lý sự kiện nút bấm chứ? Nhiệm vụ của bạn là tìm hiểu chúng bật/tắt việc nảy của các nhãn thế nào.

</template>
</Parallel>

<figure id="fig-04-077" data-figs="4.77">
  <img src="/figs-vi/ch04/fig-04-077.jpg" alt="Fig. 4.77" />
  <figcaption><strong>Fig. 4.77</strong> Figure from Chapter 4: Types and references — Controls are objects, just like any other object<br><strong>Hình 4.77</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Điều khiển cũng là đối tượng, như mọi đối tượng khác</figcaption>
</figure>

<figure id="fig-04-078" data-figs="4.78">
  <img src="/figs-vi/ch04/fig-04-078.jpg" alt="Fig. 4.78" />
  <figcaption><strong>Fig. 4.78</strong> Figure from Chapter 4: Types and references — Controls are objects, just like any other object<br><strong>Hình 4.78</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Điều khiển cũng là đối tượng, như mọi đối tượng khác</figcaption>
</figure>

<Parallel>
<template #en>

There are about 77 reserved words called keywords in C#. These are words reserved by the C# compiler; you can't use them for variable names. You'll know a lot of them really well by the time you finish the book. Here are some you've already used. Write down what you think these words do in C#.

</template>
<template #vi>

C# có khoảng 77 từ dành riêng gọi là keywords. Đây là những từ trình biên dịch C# giữ lại; bạn không được dùng làm tên biến. Đến cuối sách bạn sẽ thuộc rất nhiều. Dưới đây là vài từ bạn đã dùng. Hãy ghi lại bạn nghĩ chúng làm gì trong C#.

</template>
</Parallel>

<figure id="fig-04-079" data-figs="4.79">
  <img src="/figs-vi/ch04/fig-04-079.jpg" alt="Fig. 4.79" />
  <figcaption><strong>Fig. 4.79</strong> Figure from Chapter 4: Types and references — Controls are objects, just like any other object<br><strong>Hình 4.79</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Điều khiển cũng là đối tượng, như mọi đối tượng khác</figcaption>
</figure>

<Parallel>
<template #en>

| namespace   | Namespaces make sure that the names you are using in your program don't collide with the ones in the .NET Framework or other external classes you've used in your program. All of the classes and methods in a program are inside a namespace.   |
|-------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| for         | This lets you do a loop that executes three statements. First it declares the variable it's going to use, then there's the statement that evaluates the variable against a condition. The third statement does something to the value.           |
| class       | A class is how you define an object. Classes have properties and methods. Properties are what they know and methods are what they do.                                                                                                            |
| public      | A public class can be used by every other class in the project. When a variable or method is declared as public, it can be used by classes and called by methods that are outside of the one it's being declared in.                             |
| else        | Code that starts with else will get executed if the if statement preceding it fails.                                                                                                                                                             |
| new         | You use this to create a new instance of an object.                                                                                                                                                                                              |
| using       | This is a way of listing off all of the namespaces you are using in your program. using lets you use code from the .NET Framework and predefined classes from third parties as well as classes you can make yourself.                            |
| if          | This is one way of setting up a conditional statement in a program. It says if one thing is true, do one thing; if not, do something else. while loops are loops that keep on going as long as the condition in them is true.                    |

</template>
<template #vi>

| namespace   | Namespace đảm bảo tên bạn dùng trong chương trình không đụng hàng với tên trong .NET Framework hay các lớp ngoài khác mà bạn dùng. Mọi lớp và phương thức trong chương trình đều nằm trong một namespace.   |
|-------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| for         | Cho phép vòng lặp thực hiện ba lệnh: đầu khai báo biến sẽ dùng, tiếp là lệnh kiểm tra biến với điều kiện, lệnh thứ ba thay đổi giá trị.           |
| class       | Cách bạn định nghĩa một đối tượng. Lớp có thuộc tính và phương thức. Thuộc tính là cái nó biết, phương thức là cái nó làm.                                                                                                            |
| public      | Lớp public dùng được bởi mọi lớp khác trong dự án. Khi biến hay phương thức khai báo public, nó dùng được bởi lớp ngoài và gọi được từ phương thức khác.                             |
| else        | Code bắt đầu bằng else chạy nếu lệnh if đứng trước không đúng.                                                                                                                                                             |
| new         | Dùng để tạo một instance mới của đối tượng.                                                                                                                                                                                              |
| using       | Cách liệt kê các namespace bạn dùng trong chương trình. using cho phép dùng code từ .NET Framework, lớp dựng sẵn của bên thứ ba, và cả lớp bạn tự tạo.                            |
| if          | Một cách thiết lập lệnh điều kiện: nếu một việc đúng thì làm việc này, nếu không thì làm việc khác. Vòng while lặp tiếp miễn điều kiện còn đúng.                    |

</template>
</Parallel>

<Parallel>
<template #en>

while Across 1. The second part of a variable declaration [name]

4. "namespace", "for", "while", "using" and "new" are examples of \_\_\_\_\_\_\_\_\_\_\_\_\_ words. [reserved]

6. What (int) does in this line of code: x = (int) y;

[casting]

8. When an object no longer has any references pointing to it, it's removed from the heap using \_\_\_\_\_\_\_\_\_\_\_\_ collection. [garbage]

10. What you're doing when you use the + operator to Down

</template>
<template #vi>

while Ngang 1. Phần thứ hai của khai báo biến [name]

4. "namespace", "for", "while", "using" và "new" là ví dụ về các từ _____________. [reserved]

6. (int) làm gì trong dòng: x = (int) y; / [casting]

8. Khi đối tượng không còn tham chiếu nào trỏ tới, nó bị xóa khỏi heap bằng thu gom ____________. [garbage]

10. Bạn đang làm gì khi dùng + để Dọc

</template>
</Parallel>

<figure id="fig-04-080" data-figs="4.80">
  <img src="/figs-vi/ch04/fig-04-080.jpg" alt="Fig. 4.80" />
  <figcaption><strong>Fig. 4.80</strong> Figure from Chapter 4: Types and references — Controls are objects, just like any other object<br><strong>Hình 4.80</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Điều khiển cũng là đối tượng, như mọi đối tượng khác</figcaption>
</figure>

<figure id="fig-04-081" data-figs="4.81">
  <img src="/figs-vi/ch04/fig-04-081.jpg" alt="Fig. 4.81" />
  <figcaption><strong>Fig. 4.81</strong> Figure from Chapter 4: Types and references — Controls are objects, just like any other object<br><strong>Hình 4.81</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Điều khiển cũng là đối tượng, như mọi đối tượng khác</figcaption>
</figure>

<Parallel>
<template #en>

2. You can combine the variable declaration and the \_\_\_\_\_\_\_\_\_\_\_\_ into one statement. [assignment]

3. A variable that points to an object [reference]

5. What your program uses to work with data that's in memory [variable]

7. If you want to store a currency value, use this type [decimal]

9. += and -= are this kind of operator [compound]

11. A variable declaration always starts with this.

</template>
<template #vi>

2. Bạn có thể gộp khai báo biến và ____________ vào một lệnh. [assignment]

3. Biến trỏ tới một đối tượng [reference]

5. Thứ chương trình dùng để làm việc với dữ liệu trong bộ nhớ [variable]

7. Nếu lưu giá trị tiền tệ, dùng kiểu này [decimal]

9. += và -= là loại toán tử nào [compound]

11. Khai báo biến luôn bắt đầu bằng cái này.

</template>
</Parallel>

<figure id="fig-04-082" data-figs="4.82">
  <img src="/figs-vi/ch04/fig-04-082.jpg" alt="Fig. 4.82" />
  <figcaption><strong>Fig. 4.82</strong> Figure from Chapter 4: Types and references — Controls are objects, just like any other object<br><strong>Hình 4.82</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Điều khiển cũng là đối tượng, như mọi đối tượng khác</figcaption>
</figure>

<Parallel>
<template #en>

Here's an array of Elephant objects and a loop that will go through it and find the one with the biggest ears. What's the value of the biggestEars.Ears after each iteration of the for loop?

</template>
<template #vi>

Đây là mảng đối tượng Elephant và vòng lặp duyệt qua để tìm con có tai lớn nhất. Giá trị của biggestEars.Ears sau mỗi lần lặp của for là bao nhiêu?

</template>
</Parallel>

```
private void button1_Click(object sender, EventArgs e) { Elephant[] elephants = new Elephant[7]; elephants[0] = new Elephant() { Name = "Lloyd", EarSize = 40 }; elephants[1] = new Elephant() { Name = "Lucinda", EarSize = 33 }; elephants[2] = new Elephant() { Name = "Larry", EarSize = 42 }; elephants[3] = new Elephant() { Name = "Lucille", EarSize = 32 }; elephants[4] = new Elephant() { Name = "Lars", EarSize = 44 }; elephants[5] = new Elephant() { Name = "Linda", EarSize = 37 }; elephants[6] = new Elephant() { Name = "Humphrey", EarSize = 45 }; Elephant biggestEars = elephants[0]; for (int i = 1; i < elephants.Length; i++) { if (elephants[i].EarSize > biggestEars.EarSize) { biggestEars = elephants[i]; } } MessageBox.Show(biggestEars.EarSize.ToString()); } Iteration #1 biggestEars.EarSize = _________ Iteration #2 biggestEars.EarSize = _________ Iteration #3 biggestEars.EarSize = _________ Iteration #4 biggestEars.EarSize = _________ Iteration #5 biggestEars.EarSize = _________ Iteration #6 biggestEars.EarSize = _________ 40 42 42 44 44 45 Did you remember that the loop starts with the second element of the array? Why do you think that is? The biggestEars reference is used to keep track of which element we've seen while going through the for loop has the biggest ears so far. The for loop starts with the second elephant and compares it to whatever elephant biggestEars points to. If its ears are bigger, it points biggestEars at that elephant instead. Then it moves to the next one, then the next one…by the end of the loop, biggestEars points to the one with the biggest ears. Use the debugger to check this! Put your breakpoint here and watch biggestEars.EarSize.
```

<figure id="fig-04-083" data-figs="4.83">
  <img src="/figs-vi/ch04/fig-04-083.jpg" alt="Fig. 4.83" />
  <figcaption><strong>Fig. 4.83</strong> Figure from Chapter 4: Types and references — Controls are objects, just like any other object<br><strong>Hình 4.83</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Điều khiển cũng là đối tượng, như mọi đối tượng khác</figcaption>
</figure>

<h2><span class="hh-en">Pool Puzzle Solution</span> <span class="hh-vi">Đáp án Câu đố hồ bơi</span></h2>

<figure id="fig-04-084" data-figs="4.84">
  <img src="/figs-vi/ch04/fig-04-084.jpg" alt="Fig. 4.84" />
  <figcaption><strong>Fig. 4.84</strong> Figure from Chapter 4: Types and references — Pool Puzzle Solution<br><strong>Hình 4.84</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Đáp án Câu đố hồ bơi</figcaption>
</figure>

<figure id="fig-04-085" data-figs="4.85">
  <img src="/figs-vi/ch04/fig-04-085.jpg" alt="Fig. 4.85" />
  <figcaption><strong>Fig. 4.85</strong> Figure from Chapter 4: Types and references — Pool Puzzle Solution<br><strong>Hình 4.85</strong> Hình từ Chương 4: Kiểu dữ liệu và Tham chiếu — Đáp án Câu đố hồ bơi</figcaption>
</figure>

<h2><span class="hh-en">Name:</span> <span class="hh-vi">Tên:</span></h2>
