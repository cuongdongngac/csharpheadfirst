---
title: "Chapter 9: Reading and writing files"
description: "Chương 9: Đọc và Ghi tệp"
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 8: Kiểu liệt kê và Tập hợp</span><span class=\"nav-en\">Chapter 8: Enums and collections</span></span>"
  link: "/ch08/enums-and-collections"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">C# Lab 2: Cuộc tìm kiếm</span><span class=\"nav-en\">C# Lab 2: The Quest</span></span>"
  link: "/ch09/csharp-lab-2-the-quest"
---

<h1><span class="hh-en">Chapter 9: Reading and writing files</span> <span class="hh-vi">Chương 9: Đọc và Ghi tệp</span></h1>

<h2><span class="hh-en">reading and writing files 9</span> <span class="hh-vi">reading and writing files 9</span></h2>

<figure id="fig-09-001" data-figs="9.1">
  <img src="/figs-vi/ch09/fig-09-001.jpg" alt="Fig. 9.1" />
  <figcaption><strong>Fig. 9.1</strong> Figure from Chapter 9: Reading and writing files — reading and writing files 9<br><strong>Hình 9.1</strong> Hình từ Chương 9: Đọc và Ghi tệp — reading and writing files 9</figcaption>
</figure>

<h2><span class="hh-en">Save the last byte for me!</span> <span class="hh-vi">Lưu lại byte cuối cùng cho tôi!</span></h2>

<figure id="fig-09-002" data-figs="9.2">
  <img src="/figs-vi/ch09/fig-09-002.jpg" alt="Fig. 9.2" />
  <figcaption><strong>Fig. 9.2</strong> Figure from Chapter 9: Reading and writing files — Save the last byte for me!<br><strong>Hình 9.2</strong> Hình từ Chương 9: Đọc và Ghi tệp — Lưu lại byte cuối cùng cho tôi!</figcaption>
</figure>

<Parallel>
<template #en>

OK, go ahead with our shopping list…chicken wire… tequila…grape jelly…bandages… yes, dear, I am writing this down.

</template>
<template #vi>

Được rồi, đọc danh sách mua sắm... dây gà... rượu tequila... mứt nho... băng gạc... vâng em yêu, anh đang ghi đây.

</template>
</Parallel>

<h2><span class="hh-en">Sometimes it pays to be a little persistent.</span> <span class="hh-vi">Đôi khi nên bền bỉ một chút.</span></h2>

<Parallel>
<template #en>

So far, all of your programs have been pretty short-lived. They fire up, run for a while, and shut down. But that's not always enough, especially when you're dealing with important information. You need to be able to save your work. In this chapter, we'll look at how to write data to a file, and then how to read that information back in from a file. You'll learn about the .NET stream classes, and also take a look at the mysteries of hexadecimal and binary.

</template>
<template #vi>

Đến nay chương trình của bạn khá ngắn ngủi: khởi động, chạy một lúc rồi tắt. Nhưng chưa đủ, nhất là khi xử lý thông tin quan trọng. Bạn cần lưu được công việc. Chương trình này ta xem cách ghi dữ liệu ra tệp rồi đọc lại. Bạn học các lớp luồng .NET, và mở khóa bí ẩn của thập lục phân cùng nhị phân.

</template>
</Parallel>

<figure id="fig-09-003" data-figs="9.3">
  <img src="/figs-vi/ch09/fig-09-003.jpg" alt="Fig. 9.3" />
  <figcaption><strong>Fig. 9.3</strong> Figure from Chapter 9: Reading and writing files — Sometimes it pays to be a little persistent.<br><strong>Hình 9.3</strong> Hình từ Chương 9: Đọc và Ghi tệp — Đôi khi nên bền bỉ một chút.</figcaption>
</figure>

<h2><span class="hh-en">.NET uses streams to read and write data</span> <span class="hh-vi">.NET dùng luồng (stream) để đọc ghi dữ liệu</span></h2>

<Parallel>
<template #en>

A stream is the .NET Framework's way of getting data in and out of your program. Any time your program reads or writes a file, connects to another computer over a network, or generally does anything where it sends or receives bytes from one place to another, you're using streams.

Let's say you have a simple program-a form with an event handler that needs to read data from a file. You'll use a Stream object to do it.

Whenever you want to read data from a file or write data to a file, you'll use a Stream object.

And if your program needs to write data out to the file, it can use another Stream object.

</template>
<template #vi>

Luồng (stream) là cách .NET Framework đưa dữ liệu vào/ra chương trình. Bất cứ khi nào đọc/ghi tệp, kết nối máy khác qua mạng, hay nói chung gửi/nhận byte từ nơi này sang nơi khác, bạn đang dùng luồng.

Giả sử có chương trình đơn giản — biểu mẫu với handler cần đọc dữ liệu từ tệp. Bạn dùng đối tượng Stream.

Muốn đọc hoặc ghi tệp, dùng đối tượng Stream.

Nếu cần ghi ra tệp, dùng một đối tượng Stream khác.

</template>
</Parallel>

<figure id="fig-09-004" data-figs="9.4">
  <img src="/figs-vi/ch09/fig-09-004.jpg" alt="Fig. 9.4" />
  <figcaption><strong>Fig. 9.4</strong> Figure from Chapter 9: Reading and writing files — .NET uses streams to read and write data<br><strong>Hình 9.4</strong> Hình từ Chương 9: Đọc và Ghi tệp — .NET dùng luồng (stream) để đọc ghi dữ liệu</figcaption>
</figure>

<figure id="fig-09-005" data-figs="9.5">
  <img src="/figs-vi/ch09/fig-09-005.jpg" alt="Fig. 9.5" />
  <figcaption><strong>Fig. 9.5</strong> Figure from Chapter 9: Reading and writing files — .NET uses streams to read and write data<br><strong>Hình 9.5</strong> Hình từ Chương 9: Đọc và Ghi tệp — .NET dùng luồng (stream) để đọc ghi dữ liệu</figcaption>
</figure>

<h2><span class="hh-en">Different streams read and write different things</span> <span class="hh-vi">Mỗi loại luồng đọc ghi một thứ khác nhau</span></h2>

<Parallel>
<template #en>

Every stream is a subclass of the abstract Stream class, and there are a bunch of built-in stream classes to do different things. We'll be concentrating on reading and writing regular files, but everything you learn in this chapter will just as easily apply to compressed or encrypted files, or network streams that don't use files at all.

</template>
<template #vi>

Mọi luồng đều là lớp con của lớp trừu tượng Stream, có nhiều lớp dựng sẵn cho mục đích khác nhau. Ta tập trung đọc ghi tệp thường, nhưng mọi thứ học được áp dụng cả cho tệp nén, mã hóa, hay luồng mạng chẳng dùng tệp.

</template>
</Parallel>

<figure id="fig-09-006" data-figs="9.6">
  <img src="/figs-vi/ch09/fig-09-006.jpg" alt="Fig. 9.6" />
  <figcaption><strong>Fig. 9.6</strong> Figure from Chapter 9: Reading and writing files — Different streams read and write different things<br><strong>Hình 9.6</strong> Hình từ Chương 9: Đọc và Ghi tệp — Mỗi loại luồng đọc ghi một thứ khác nhau</figcaption>
</figure>

<h2><span class="hh-en">Things you can do with a stream:</span> <span class="hh-vi">Những việc làm được với một luồng:</span></h2>

<Parallel>
<template #en>

You can write your data to a stream through a stream's Write()

- Write to the stream. method. 1
- Read from the stream. 2

You can use the Read() method to get data from a file, or a network, or memory, or just about anything else, using a stream. You can even read data from really big files, even if they're too big to fit into memory.

- 3
- Change your position within the stream.

Most streams support a Seek() method that lets you find a position within the stream so you can read or insert data at a specific place.

Streams let you read and write data. Use the right kind of stream for the data you're working with.

</template>
<template #vi>

Ghi dữ liệu vào luồng qua Write() / - Ghi vào luồng. method. 1
- Đọc từ luồng. 2

Dùng Read() lấy dữ liệu từ tệp, mạng, bộ nhớ hay bất cứ đâu qua luồng. Đọc được cả tệp rất lớn, dù không vừa bộ nhớ.

- 3
- Đổi vị trí trong luồng.

Hầu hết luồng có Seek() để tới vị trí nhất định đọc hoặc chèn dữ liệu.

Luồng cho đọc ghi. Chọn đúng loại luồng cho dữ liệu đang xử lý.

</template>
</Parallel>

<h2><span class="hh-en">A FileStream reads and writes bytes to a file</span> <span class="hh-vi">FileStream đọc ghi byte vào tệp</span></h2>

<Parallel>
<template #en>

When your program needs to write a few lines of text to a file, there are a lot of things that have to happen:

</template>
<template #vi>

Khi chương trình cần ghi vài dòng chữ vào tệp, nhiều việc phải xảy ra:

</template>
</Parallel>

<figure id="fig-09-007" data-figs="9.7">
  <img src="/figs-vi/ch09/fig-09-007.jpg" alt="Fig. 9.7" />
  <figcaption><strong>Fig. 9.7</strong> Figure from Chapter 9: Reading and writing files — A FileStream reads and writes bytes to a file<br><strong>Hình 9.7</strong> Hình từ Chương 9: Đọc và Ghi tệp — FileStream đọc ghi byte vào tệp</figcaption>
</figure>

<h2><span class="hh-en">Write text to a file in three simple steps</span> <span class="hh-vi">Ghi văn bản vào tệp trong ba bước đơn giản</span></h2>

<Parallel>
<template #en>

C# comes with a convenient class called StreamWriter that does all of those things in one easy step. All you have to do is create a new StreamWriter object and give it a filename. It automatically creates a FileStream and opens the file. Then you can use the StreamWriter's Write() and WriteLine() methods to write everything to the file you want.

StreamWriter creates and manages a FileStream object for you automatically.

</template>
<template #vi>

C# có lớp tiện lợi StreamWriter lo hết những việc đó một bước. Chỉ cần tạo StreamWriter mới và đưa tên tệp: nó tự tạo FileStream và mở tệp. Rồi dùng Write() và WriteLine() ghi mọi thứ.

StreamWriter tự tạo và quản lý FileStream cho bạn.

</template>
</Parallel>

<h2><span class="hh-en">Use the StreamWriter's constructor to open or create a file. You can pass a filename to the StreamWriter() constructor. When you do, the writer automatically 1</span> <span class="hh-vi">Dùng hàm khởi tạo StreamWriter để mở hoặc tạo tệp. Truyền tên tệp vào StreamWriter(), writer tự động 1</span></h2>

<Parallel>
<template #en>

opens the file. StreamWriter also has an overloaded constructor that lets you specify its append mode: passing it true tells it to add data to the end of an existing file (or append), while false tells the stream to delete the existing file and create a new file with the same name.

</template>
<template #vi>

mở tệp. StreamWriter cũng có hàm khởi tạo nạp chồng chỉ chế độ nối: truyền true để thêm vào cuối tệp hiện có (append), false để xóa tệp cũ tạo tệp mới cùng tên.

</template>
</Parallel>

<figure id="fig-09-008" data-figs="9.8">
  <img src="/figs-vi/ch09/fig-09-008.jpg" alt="Fig. 9.8" />
  <figcaption><strong>Fig. 9.8</strong> Figure from Chapter 9: Reading and writing files — Use the StreamWriter's constructor to open or create a file. You can pass a filename to the StreamWriter()...<br><strong>Hình 9.8</strong> Hình từ Chương 9: Đọc và Ghi tệp — Dùng hàm khởi tạo StreamWriter để mở hoặc tạo tệp. Truyền tên tệp vào StreamWriter(), writer tự động 1</figcaption>
</figure>

<h2><span class="hh-en">Use the Write() and WriteLine() methods to write to the file.</span> <span class="hh-vi">Dùng Write() và WriteLine() để ghi vào tệp.</span></h2>

<Parallel>
<template #en>

These methods work just like the ones in the Console class: Write() writes text, and WriteLine() writes text and adds a line break to the end. If you include "{0}", "{1}", "{2}", etc., inside the string you're writing, the methods include parameters in the strings being written: "{0}" is replaced with the first parameter after the string being written, "{1}" is replaced with the second, etc. writer.WriteLine("The {0} is set to {1} degrees.", appliance, temp);

</template>
<template #vi>

Các phương thức này như trong Console: Write() ghi chữ, WriteLine() ghi chữ rồi xuống dòng. Nếu đưa "{0}", "{1}", "{2}"... vào chuỗi, các phương thức chèn tham số: "{0}" thay tham số đầu sau chuỗi, "{1}" tham số hai... writer.WriteLine("The {0} is set to {1} degrees.", appliance, temp);

</template>
</Parallel>

<figure id="fig-09-009" data-figs="9.9">
  <img src="/figs-vi/ch09/fig-09-009.jpg" alt="Fig. 9.9" />
  <figcaption><strong>Fig. 9.9</strong> Figure from Chapter 9: Reading and writing files — Use the Write() and WriteLine() methods to write to the file.<br><strong>Hình 9.9</strong> Hình từ Chương 9: Đọc và Ghi tệp — Dùng Write() và WriteLine() để ghi vào tệp.</figcaption>
</figure>

<h2><span class="hh-en">Call the Close() method to release the file.</span> <span class="hh-vi">Gọi Close() để giải phóng tệp.</span></h2>

<Parallel>
<template #en>

If you leave the stream open and attached to a file, then it'll keep the file locked open and no other program will be able to use it. So make sure you always close your files! writer.Close();

2 3

</template>
<template #vi>

Nếu để luồng mở dính với tệp, tệp bị khóa và chương trình khác không dùng được. Nên luôn đóng tệp! writer.Close();

2 3

</template>
</Parallel>

<h2><span class="hh-en">The Swindler launches another diabolical plan</span> <span class="hh-vi">Kẻ Lừa bịp tung ra âm mưu tà ác khác</span></h2>

<Parallel>
<template #en>

The citizens of Objectville have long lived in fear of the Swindler. Now he's using a StreamWriter to implement another evil plan. Let's take a look at what's going on. Create a new Console Application and add this to the Main() method: tells it where the file will be.

It's probably not a good idea to write to your root folder, and your OS might not even let you do it. So pick another directory you want to write to.

The path starts with an @ sign so interpret the "\" as the start of that the StreamWriter doesn't an escape sequence.

StreamWriter sw = new StreamWriter(@"C:\secret\_plan.txt"); sw.WriteLine("How I'll defeat Captain Amazing"); sw.WriteLine("Another genius secret plan by The Swindler");

</template>
<template #vi>

Dân Objectville từ lâu sợ Kẻ Lừa bịp. Giờ hắn dùng StreamWriter cho âm mưu tà ác khác. Tạo Console Application thêm vào Main(): báo vị trí tệp.

Ghi vào thư mục gốc không hay, hệ điều hành có thể không cho. Chọn thư mục khác.

Đường dẫn bắt đầu @ để StreamWriter không hiểu "\" là chuỗi thoát.

StreamWriter sw = new StreamWriter(@"C:\secret_plan.txt"); sw.WriteLine("How I'll defeat Captain Amazing"); sw.WriteLine("Another genius secret plan by The Swindler");

</template>
</Parallel>

<Parallel>
<template #en>

sw.Write("I'll create an army of clones and "); sw.WriteLine("unleash them upon the citizens of Objectville."); string location = "the mall"; for (int number = 0; number &lt;= 6; number++){ going on with the location Can you figure out what's variable in this code? sw.WriteLine("Clone #{0} attacks {1}", number, location); if (location == "the mall") { location = "downtown"; } else { location = "the mall"; } } sw.Close();

Close() frees up any connections to the using. The text doesn't get written if you file and any resources the StreamWriter is don't close the stream.

This is what the above code produces.

WriteLine() after writing. adds a new line Write() sends with no extra just the text, line feeds at the end.

</template>
<template #vi>

sw.Write("I'll create an army of clones and "); sw.WriteLine("unleash them upon the citizens of Objectville."); string location = "the mall"; for (int number = 0; number <= 6; number++){ Bạn đoán được biến location đang làm gì trong code này không? sw.WriteLine("Clone #{0} attacks {1}", number, location); if (location == "the mall") { location = "downtown"; } else { location = "the mall"; } } sw.Close();

Close() giải phóng kết nối tới tệp và tài nguyên StreamWriter đang dùng. Không đóng luồng thì chữ không được ghi.

Đây là kết quả code trên.

WriteLine() thêm xuống dòng sau khi ghi. Write() chỉ ghi chữ, không thêm xuống dòng.

</template>
</Parallel>

<Parallel>
<template #en>

This is important!

StreamWriter is in the System.IO namespace, so make sure you add using System.IO; to the top of your program.

You can use the {} within the text to pass in variables to the string being written. {0} is replaced by the first parameter after the string, {1} by the second, and so on.

This line creates the StreamWriter object and

</template>
<template #vi>

Quan trọng! / StreamWriter nằm trong System.IO, nhớ thêm using System.IO; đầu chương trình.

Dùng {} trong chữ để truyền biến: {0} thay tham số đầu, {1} tham số hai...

Dòng này tạo đối tượng StreamWriter và

</template>
</Parallel>

<figure id="fig-09-010" data-figs="9.10">
  <img src="/figs-vi/ch09/fig-09-010.jpg" alt="Fig. 9.10" />
  <figcaption><strong>Fig. 9.10</strong> Figure from Chapter 9: Reading and writing files — The Swindler launches another diabolical plan<br><strong>Hình 9.10</strong> Hình từ Chương 9: Đọc và Ghi tệp — Kẻ Lừa bịp tung ra âm mưu tà ác khác</figcaption>
</figure>

<figure id="fig-09-011" data-figs="9.11">
  <img src="/figs-vi/ch09/fig-09-011.jpg" alt="Fig. 9.11" />
  <figcaption><strong>Fig. 9.11</strong> Figure from Chapter 9: Reading and writing files — The Swindler launches another diabolical plan<br><strong>Hình 9.11</strong> Hình từ Chương 9: Đọc và Ghi tệp — Kẻ Lừa bịp tung ra âm mưu tà ác khác</figcaption>
</figure>

<figure id="fig-09-012" data-figs="9.12">
  <img src="/figs-vi/ch09/fig-09-012.jpg" alt="Fig. 9.12" />
  <figcaption><strong>Fig. 9.12</strong> Figure from Chapter 9: Reading and writing files — The Swindler launches another diabolical plan<br><strong>Hình 9.12</strong> Hình từ Chương 9: Đọc và Ghi tệp — Kẻ Lừa bịp tung ra âm mưu tà ác khác</figcaption>
</figure>

<h2><span class="hh-en">Reading and writing using two objects</span> <span class="hh-vi">Đọc ghi dùng hai đối tượng</span></h2>

<Parallel>
<template #en>

Let's read Swindler's secret plans with a StreamReader. StreamReader works just like StreamWriter, except instead of writing a file you give the reader the name of the file to read in its constructor. The ReadLine() method returns a string that contains the next line from the file. You can write a loop that reads lines from it until its EndOfStream field is true-that's when it runs out of lines to read:

This returns the path of the user's My Documents folder. Check out Sometimes people play a little fast and loose with the word "stream." A StreamReader (which inherits from TextReader) is a class that reads characters from streams. It's not a stream itself. When you pass a filename into its constructor, it creates a stream for you, and closes it when you call its Close() method. It's also got an overloaded constructor that takes a Stream. See how that works?

</template>
<template #vi>

Đọc kế hoạch bí mật của Kẻ Lừa bịp bằng StreamReader. Hoạt động như StreamWriter, nhưng truyền tên tệp cần đọc vào hàm khởi tạo. ReadLine() trả chuỗi dòng kế tiếp. Viết vòng lặp đọc tới khi EndOfStream là true — tức hết dòng:

Trả đường dẫn thư mục My Documents của người dùng. Đôi khi người ta nói "stream" khá lỏng: StreamReader (kế thừa TextReader) là lớp đọc ký tự từ luồng, bản thân nó không phải luồng. Truyền tên tệp vào hàm khởi tạo, nó tạo luồng cho bạn và đóng khi gọi Close(). Cũng có hàm khởi tạo nạp chồng nhận Stream. Thấy chưa?

</template>
</Parallel>

```
you are here 4 417 string folder = Environment.GetFolderPath(Environment.SpecialFolder.MyDocuments); StreamReader reader = new StreamReader(folder + @"\secret_plan.txt"); StreamWriter writer = new StreamWriter(folder + @"\emailToCaptainAmazing.txt"); writer.WriteLine("To: CaptainAmazing@objectville.net"); writer.WriteLine("From: Commissioner@objectville.net"); writer.WriteLine("Subject: Can you save the day... again?"); writer.WriteLine(); writer.WriteLine("We've discovered the Swindler's plan:"); while (!reader.EndOfStream) { string lineFromThePlan = reader.ReadLine(); writer.WriteLine("The plan -> " + lineFromThePlan); } writer.WriteLine(); writer.WriteLine("Can you help us?"); writer.Close(); reader.Close(); An empty WriteLine() method writes a blank line. This loop reads a line from the reader and writes it out to the writer. This program uses a StreamReader to read the Swindler's plan, and a StreamWriter to write a file that will get emailed to Captain Amazing. Make sure to close every stream that you open, even if you're just reading a file. Pass the file you want to read from into the StreamReader's constructor. This time we're not writing to the C:\ folder! EndOfStream is the property that tells you if there's no data left unread in the file. The StreamReader and StreamWriter the SpecialFolder enum to see what other folders you can find.
```

<figure id="fig-09-013" data-figs="9.13">
  <img src="/figs-vi/ch09/fig-09-013.jpg" alt="Fig. 9.13" />
  <figcaption><strong>Fig. 9.13</strong> Figure from Chapter 9: Reading and writing files — Reading and writing using two objects<br><strong>Hình 9.13</strong> Hình từ Chương 9: Đọc và Ghi tệp — Đọc ghi dùng hai đối tượng</figcaption>
</figure>

<Parallel>
<template #en>

opened up their own streams when you instantiated them. Calling their Close() methods tells them to close those streams.

</template>
<template #vi>

đã tự mở luồng riêng khi khởi tạo. Gọi Close() bảo chúng đóng luồng ấy.

</template>
</Parallel>

<h2><span class="hh-en">Data can go through more than one stream</span> <span class="hh-vi">Dữ liệu đi qua nhiều luồng</span></h2>

<figure id="fig-09-014" data-figs="9.14">
  <img src="/figs-vi/ch09/fig-09-014.jpg" alt="Fig. 9.14" />
  <figcaption><strong>Fig. 9.14</strong> Figure from Chapter 9: Reading and writing files — Data can go through more than one stream<br><strong>Hình 9.14</strong> Hình từ Chương 9: Đọc và Ghi tệp — Dữ liệu đi qua nhiều luồng</figcaption>
</figure>

<Parallel>
<template #en>

You can CHAIN streams. One stream can write to another stream, which writes to another stream…often ending with a network or file stream. t r a e

</template>
<template #vi>

Bạn có thể NỐI luồng (CHAIN). Luồng này ghi sang luồng kia, ghi sang luồng nữa… thường kết thúc ở luồng mạng hay tệp. t r a e

</template>
</Parallel>

<figure id="fig-09-015" data-figs="9.15">
  <img src="/figs-vi/ch09/fig-09-015.jpg" alt="Fig. 9.15" />
  <figcaption><strong>Fig. 9.15</strong> Figure from Chapter 9: Reading and writing files — Data can go through more than one stream<br><strong>Hình 9.15</strong> Hình từ Chương 9: Đọc và Ghi tệp — Dữ liệu đi qua nhiều luồng</figcaption>
</figure>

<figure id="fig-09-016" data-figs="9.16">
  <img src="/figs-vi/ch09/fig-09-016.jpg" alt="Fig. 9.16" />
  <figcaption><strong>Fig. 9.16</strong> Figure from Chapter 9: Reading and writing files — Data can go through more than one stream<br><strong>Hình 9.16</strong> Hình từ Chương 9: Đọc và Ghi tệp — Dữ liệu đi qua nhiều luồng</figcaption>
</figure>

<h2><span class="hh-en">Pool Puzzle Solution</span> <span class="hh-vi">Đáp án Câu đố hồ bơi</span></h2>

```
class Pineapple { const string d = "delivery.txt"; public enum Fargo { North, South, East, West, Flamingo } public static void Main(string[] args) { StreamWriter o = new StreamWriter("order.txt"); Pizza pz = new Pizza(new StreamWriter(d, true)); pz.Idaho(Fargo.Flamingo); for (int w = 3; w >= 0; w--) { Pizza i = new Pizza(new StreamWriter(d, false)); i.Idaho((Fargo)w); Party p = new Party(new StreamReader(d)); p.HowMuch(o); } o.WriteLine("That's all folks!"); o.Close(); } } class Pizza { private StreamWriter writer; public Pizza(StreamWriter writer) { this.writer = writer; } public void Idaho(Pineapple.Fargo f) { writer.WriteLine(f); writer.Close(); } } class Party { private StreamReader reader; public Party(StreamReader reader) { this.reader = reader; } public void HowMuch(StreamWriter q) { q.WriteLine(reader.ReadLine()); reader.Close(); } } The Pizza class keeps a StreamWriter as a private field, and its Idaho() method writes Fargo enums to the file using their ToString() methods, which WriteLine() calls automatically. Here's the entry point for the program. It creates a StreamWriter that it passes to the Party class. Then it loops through the Fargo members, passing each of them to the Pizza.Idaho() method to print. This enum (specifically, its ToString() method) is used to print a lot of the output. The Party class has a StreamReader field, and its HowMuch() method reads a line from that StreamReader and writes it to a StreamWriter.
```

<figure id="fig-09-017" data-figs="9.17">
  <img src="/figs-vi/ch09/fig-09-017.jpg" alt="Fig. 9.17" />
  <figcaption><strong>Fig. 9.17</strong> Figure from Chapter 9: Reading and writing files — Pool Puzzle Solution<br><strong>Hình 9.17</strong> Hình từ Chương 9: Đọc và Ghi tệp — Đáp án Câu đố hồ bơi</figcaption>
</figure>

<h2><span class="hh-en">Use built-in objects to pop up standard dialog boxes</span> <span class="hh-vi">Dùng đối tượng dựng sẵn bật hộp thoại chuẩn</span></h2>

<Parallel>
<template #en>

When you're working on a program that reads and writes files, there's a good chance that you'll need to pop up a dialog box at some point to prompt the user for a filename. That's why .NET for Windows Desktop includes objects to pop up the standard desktop file dialog boxes.

.NET has dialog boxes built in, like this OpenFileDialog for selecting a file to open.

</template>
<template #vi>

Khi viết chương trình đọc ghi tệp, nhiều lúc cần bật hộp thoại hỏi tên tệp. Đó là lý do .NET for Windows Desktop có đối tượng bật hộp thoại tệp chuẩn.

.NET có hộp thoại dựng sẵn, như OpenFileDialog chọn tệp cần mở.

</template>
</Parallel>

<h2><span class="hh-en">ShowDialog() pops up a dialog box</span> <span class="hh-vi">ShowDialog() bật hộp thoại</span></h2>

<Parallel>
<template #en>

Displaying a dialog box is easy. Here's all you need to do:

</template>
<template #vi>

Bật hộp thoại dễ. Chỉ cần:

</template>
</Parallel>

<figure id="fig-09-018" data-figs="9.18">
  <img src="/figs-vi/ch09/fig-09-018.jpg" alt="Fig. 9.18" />
  <figcaption><strong>Fig. 9.18</strong> Figure from Chapter 9: Reading and writing files — ShowDialog() pops up a dialog box<br><strong>Hình 9.18</strong> Hình từ Chương 9: Đọc và Ghi tệp — ShowDialog() bật hộp thoại</figcaption>
</figure>

<figure id="fig-09-019" data-figs="9.19">
  <img src="/figs-vi/ch09/fig-09-019.jpg" alt="Fig. 9.19" />
  <figcaption><strong>Fig. 9.19</strong> Figure from Chapter 9: Reading and writing files — ShowDialog() pops up a dialog box<br><strong>Hình 9.19</strong> Hình từ Chương 9: Đọc và Ghi tệp — ShowDialog() bật hộp thoại</figcaption>
</figure>

<figure id="fig-09-020" data-figs="9.20">
  <img src="/figs-vi/ch09/fig-09-020.jpg" alt="Fig. 9.20" />
  <figcaption><strong>Fig. 9.20</strong> Figure from Chapter 9: Reading and writing files — ShowDialog() pops up a dialog box<br><strong>Hình 9.20</strong> Hình từ Chương 9: Đọc và Ghi tệp — ShowDialog() bật hộp thoại</figcaption>
</figure>

<Parallel>
<template #en>

- Create an instance of the dialog box object. You can do this in code using new, or you can drag it out of the toolbox and onto your form. 1
- Set the dialog box object's properties. A few useful ones include Title (which sets the text in the title bar), InitialDirectory (which tells it which directory to open first), and FileName (for Open and Save dialog boxes). 2
- Call the object's ShowDialog() method. That pops up the dialog box, and doesn't return until the user clicks the OK or Cancel button, or closes the window. 3
- The ShowDialog() method returns a DialogResult, which is an enum. Some of its members are OK (which means the user clicked OK), Cancel, Yes, and No (for Yes/No dialog boxes). 4

</template>
<template #vi>

- Tạo instance đối tượng hộp thoại: bằng new trong code, hoặc kéo từ toolbox vào biểu mẫu. 1
- Đặt thuộc tính: Title (chữ thanh tiêu đề), InitialDirectory (thư mục mở đầu), FileName (cho Open/Save). 2
- Gọi ShowDialog(): bật hộp thoại, không trả về tới khi người dùng nhấn OK/Cancel hoặc đóng cửa sổ. 3
- ShowDialog() trả DialogResult (enum): OK, Cancel, Yes, No... 4

</template>
</Parallel>

<h2><span class="hh-en">Dialog boxes are just another WinForms control</span> <span class="hh-vi">Hộp thoại cũng chỉ là điều khiển WinForms</span></h2>

<Parallel>
<template #en>

You can add Windows standard file dialog boxes to your program by dragging them to your form-just drag an OpenFileDialog control out of the toolbox and drop it onto your form. Instead of it showing up as a visual control, you'll see it appear in the space below your form. That's because it's a component, which is a special kind of nonvisual toolbox control that doesn't appear directly on the form, but which you can still use in your form's code just like you use any other control.

</template>
<template #vi>

Thêm hộp thoại tệp chuẩn bằng kéo vào biểu mẫu: kéo OpenFileDialog từ toolbox thả vào form. Thay vì hiện trực quan, nó xuất hiện ở vùng dưới form. Vì là component — điều khiển phi trực quan đặc biệt không hiện trên form nhưng dùng được trong code như điều khiển khác.

</template>
</Parallel>

<figure id="fig-09-021" data-figs="9.21">
  <img src="/figs-vi/ch09/fig-09-021.jpg" alt="Fig. 9.21" />
  <figcaption><strong>Fig. 9.21</strong> Figure from Chapter 9: Reading and writing files — Dialog boxes are just another WinForms control<br><strong>Hình 9.21</strong> Hình từ Chương 9: Đọc và Ghi tệp — Hộp thoại cũng chỉ là điều khiển WinForms</figcaption>
</figure>

<Parallel>
<template #en>

When you drag a component out of the toolbox and onto your form, the IDE displays it in the space underneath the form editor.

The InitialDirectory property changes the folder that's first displayed when the dialog opens.

"Nonvisual" just means it doesn't appear on your form when you drag it out of the toolbox.

</template>
<template #vi>

Kéo component vào form, IDE hiện nó ở vùng dưới trình soạn. / InitialDirectory đổi thư mục hiện đầu tiên khi mở hộp thoại.

"Phi trực quan" chỉ là không hiện trên form lúc kéo ra.

</template>
</Parallel>

<figure id="fig-09-022" data-figs="9.22">
  <img src="/figs-vi/ch09/fig-09-022.jpg" alt="Fig. 9.22" />
  <figcaption><strong>Fig. 9.22</strong> Figure from Chapter 9: Reading and writing files — Dialog boxes are just another WinForms control<br><strong>Hình 9.22</strong> Hình từ Chương 9: Đọc và Ghi tệp — Hộp thoại cũng chỉ là điều khiển WinForms</figcaption>
</figure>

```
openFileDialog1.InitialDirectory = @"c:\MyFolder\Default\"; openFileDialog1.Filter = "Text Files (*.txt)|*.txt|"
```

<Parallel>
<template #en>

+ "Comma-Delimited Files (*.csv)|*.csv|All Files (*.*)|*.*"; openFileDialog1.FileName = "default\_file.txt"; openFileDialog1.CheckFileExists = true; openFileDialog1.CheckPathExists = false;

The Filter property lets you change the filters that show up on the bottom of the dialog box, such as what types of files to show.

These properties tell the dialog box to display an error message if the user tries to open up a file or path that doesn't exist on the drive.

DialogResult result = openFileDialog1.ShowDialog(); if (result == DialogResult.OK){ OpenSomeFile(openFileDialog1.FileName);

Display the dialog box using its ShowDialog() method, which returns a DialogResult. That's an enum that you can use to check whether or not the user hit the OK button. It'll be set to DialogResult.OK if the user clicked OK, and DialogResult.Cancel if he hit Cancel.

}

</template>
<template #vi>

+ "Comma-Delimited Files (*.csv)|*.csv|All Files (*.*)|*.*"; openFileDialog1.FileName = "default_file.txt"; openFileDialog1.CheckFileExists = true; openFileDialog1.CheckPathExists = false;

Filter đổi bộ lọc dưới hộp thoại, như loại tệp hiển thị.

Các thuộc tính bắt hộp thoại báo lỗi nếu tệp hay đường dẫn không tồn tại.

DialogResult result = openFileDialog1.ShowDialog(); if (result == DialogResult.OK){ OpenSomeFile(openFileDialog1.FileName);

Bật hộp thoại bằng ShowDialog() trả DialogResult (enum) để kiểm tra nhấn OK chưa: DialogResult.OK hoặc Cancel.

}

</template>
</Parallel>

<figure id="fig-09-023" data-figs="9.23">
  <img src="/figs-vi/ch09/fig-09-023.jpg" alt="Fig. 9.23" />
  <figcaption><strong>Fig. 9.23</strong> Figure from Chapter 9: Reading and writing files — Dialog boxes are just another WinForms control<br><strong>Hình 9.23</strong> Hình từ Chương 9: Đọc và Ghi tệp — Hộp thoại cũng chỉ là điều khiển WinForms</figcaption>
</figure>

<h2><span class="hh-en">Dialog boxes are objects, too</span> <span class="hh-vi">Hộp thoại cũng là đối tượng</span></h2>

<Parallel>
<template #en>

An OpenFileDialog object shows the standard Windows Open window, and the SaveFileDialog shows the Save window. You can display them by creating a new instance, setting the properties on the object, and calling its ShowDialog() method. The ShowDialog() method returns a DialogResult enum (because some dialog boxes have more than two buttons or results, so a simple bool wouldn't be enough).

</template>
<template #vi>

OpenFileDialog hiện cửa sổ Open chuẩn của Windows, SaveFileDialog hiện cửa sổ Save. Tạo instance, đặt thuộc tính, gọi ShowDialog(). Trả về enum DialogResult (vì có hộp thoại hơn hai nút/kết quả, bool không đủ).

</template>
</Parallel>

<figure id="fig-09-024" data-figs="9.24">
  <img src="/figs-vi/ch09/fig-09-024.jpg" alt="Fig. 9.24" />
  <figcaption><strong>Fig. 9.24</strong> Figure from Chapter 9: Reading and writing files — Dialog boxes are objects, too<br><strong>Hình 9.24</strong> Hình từ Chương 9: Đọc và Ghi tệp — Hộp thoại cũng là đối tượng</figcaption>
</figure>

<h2><span class="hh-en">Use the built-in File and Directory classes to work with files and directories</span> <span class="hh-vi">Dùng lớp File và Directory dựng sẵn làm việc với tệp và thư mục</span></h2>

<Parallel>
<template #en>

Like StreamWriter, the File class creates streams that let you work with files behind the scenes. You can use its methods to do most common actions without having to create the FileStreams first. Directory objects let you work with whole directories full of files.

</template>
<template #vi>

Như StreamWriter, lớp File tạo luồng làm việc với tệp phía sau. Dùng phương thức cho thao tác thường mà không cần tạo FileStream trước. Directory làm việc với cả thư mục đầy tệp.

</template>
</Parallel>

<h2><span class="hh-en">Things you can do with File:</span> <span class="hh-vi">Những việc làm được với File:</span></h2>

<Parallel>
<template #en>

- Find out if the file exists. You can check to see if a file exists using the Exists() method. It'll return true if it does, and false if it doesn't.

</template>
<template #vi>

- Biết tệp có tồn tại không: Exists() trả true/false.

</template>
</Parallel>

<h2><span class="hh-en">Read from and write to the file. 2</span> <span class="hh-vi">Đọc và ghi tệp. 2</span></h2>

<Parallel>
<template #en>

You can use the OpenRead() method to get data from a file, or the Create() or OpenWrite() method to

- write to the file.

The AppendAllText() method lets you append text to an already created file. It even creates the file

- Append text to the file. if it's not there when the method runs.

</template>
<template #vi>

Dùng OpenRead() lấy dữ liệu, hoặc Create() / OpenWrite() để / - ghi vào tệp.

AppendAllText() nối chữ vào tệp có sẵn, thậm chí tự tạo nếu chưa có / - Nối chữ vào tệp.

</template>
</Parallel>

<h2><span class="hh-en">Get information about the file. 4</span> <span class="hh-vi">Lấy thông tin về tệp. 4</span></h2>

<Parallel>
<template #en>

The GetLastAccessTime() and GetLastWriteTime() methods return the date

- and time when the file was last accessed and modified.

</template>
<template #vi>

GetLastAccessTime() và GetLastWriteTime() trả ngày / - giờ tệp được truy cập và sửa lần cuối.

</template>
</Parallel>

<h2><span class="hh-en">Things you can do with Directory:</span> <span class="hh-vi">Những việc làm được với Directory:</span></h2>

<h2><span class="hh-en">1</span> <span class="hh-vi">1</span></h2>

<Parallel>
<template #en>

- Create a new directory.

Create a directory using the CreateDirectory() method. All you have to do is supply the path; this method does the rest.

</template>
<template #vi>

- Tạo thư mục mới.

Dùng CreateDirectory(), chỉ cần đường dẫn, phương thức lo rest.

</template>
</Parallel>

<h2><span class="hh-en">Get a list of the files in a directory. 2</span> <span class="hh-vi">Lấy danh sách tệp trong thư mục. 2</span></h2>

<Parallel>
<template #en>

You can create an array of files in a directory using the GetFiles() method; just tell the method which directory you

- want to know about, and it will do the rest.
- Delete a directory. Deleting a directory is really simple too. Just use the Delete() method.

</template>
<template #vi>

Tạo mảng tệp trong thư mục bằng GetFiles(); chỉ cần nói thư mục nào / - muốn biết, nó lo rest.
- Xóa thư mục: dùng Delete().

</template>
</Parallel>

<h2><span class="hh-en">3</span> <span class="hh-vi">3</span></h2>

<h2><span class="hh-en">FileInfo works just like File</span> <span class="hh-vi">FileInfo hoạt động như File</span></h2>

<Parallel>
<template #en>

If you're going to be doing a lot of work with a file, you might want to create an instance of the FileInfo class instead of using the File class's static methods.

The FileInfo class does just about everything the File class does, except you have to instantiate it to use it. You can create a new instance of FileInfo and access its Exists() method or its OpenRead() method in just the same way.

The only difference is that the File class is faster for a small number of actions, and FileInfo is better suited for big jobs.

- File is a static class, so it's just a set of methods that let you work with files. FileInfo is an object that you instantiate, and its methods are the same as the ones you see on File.

</template>
<template #vi>

Nếu làm nhiều việc với một tệp, nên tạo instance FileInfo thay vì gọi static của File.

FileInfo làm gần như mọi thứ File làm, nhưng phải khởi tạo mới dùng. Tạo FileInfo mới gọi Exists() hay OpenRead() y hệt.

Khác biệt: File nhanh cho ít thao tác, FileInfo hợp việc lớn.

- File là lớp static, tập phương thức làm việc với tệp. FileInfo là đối tượng khởi tạo được, phương thức giống File.

</template>
</Parallel>

<figure id="fig-09-025" data-figs="9.25">
  <img src="/figs-vi/ch09/fig-09-025.jpg" alt="Fig. 9.25" />
  <figcaption><strong>Fig. 9.25</strong> Figure from Chapter 9: Reading and writing files — FileInfo works just like File<br><strong>Hình 9.25</strong> Hình từ Chương 9: Đọc và Ghi tệp — FileInfo hoạt động như File</figcaption>
</figure>

<h2><span class="hh-en">Q:I still don't get that {0} and {1} thing that was part of the StreamWriter.</span> <span class="hh-vi">Hỏi: Mình vẫn chưa hiểu chuyện {0} và {1} trong StreamWriter.</span></h2>

<Parallel>
<template #en>

A:When you're printing strings to a file, you'll often find yourself in the position of having to print the contents of a bunch of variables. For example, you might have to write something like this:

</template>
<template #vi>

Đ: Khi in chuỗi ra tệp, bạn thường phải in nội dung nhiều biến. Ví dụ:

</template>
</Parallel>

```
writer.WriteLine("My name is " + name + "and my age is " + age);
```

<Parallel>
<template #en>

It gets really tedious and somewhat error-prone to have to keep using + to combine strings. It's easier to take advantage of {0} and {1}:

</template>
<template #vi>

Dùng + nối chuỗi mãi rất tẻ nhạt và dễ lỗi. Dùng {0}, {1} dễ hơn:

</template>
</Parallel>

```
writer.WriteLine( "My name is {0} and my age is {1}", name, age);
```

<Parallel>
<template #en>

It's a lot easier to read that code, especially when many variables are included in the same line.

</template>
<template #vi>

Đọc code ấy dễ hơn nhiều, nhất là khi nhiều biến cùng một dòng.

</template>
</Parallel>

<h2><span class="hh-en">Q:Why did you put an @ in front of the string that contained the filename?</span> <span class="hh-vi">Hỏi: Sao đặt @ trước chuỗi chứa tên tệp?</span></h2>

<Parallel>
<template #en>

A:When you add a string literal to your program, the compiler converts escape sequences like \n and \r to special characters. That makes it difficult to type filenames, which have a lot of backslash characters in them. If you put @ in front of a string, it tells C# not to interpret escape sequences. It also tells C# to include line breaks in your string, so you can hit Enter halfway through the string and it'll include that as a line break in the output:

</template>
<template #vi>

Đ: Khi thêm chuỗi ký tự vào chương trình, trình biên dịch đổi \n, \r thành ký tự đặc biệt. Gõ tên tệp khó vì nhiều dấu gạch chéo. Đặt @ trước chuỗi báo C# không hiểu chuỗi thoát. Nó cũng giữ xuống dòng trong chuỗi, bạn nhấn Enter giữa chữ thì output có xuống dòng đó:

</template>
</Parallel>

```
string twoLine = @"this is a string that spans two lines.";
```

<h2><span class="hh-en">Q:And what do \n and \t mean again?</span> <span class="hh-vi">Hỏi: Và \n với \t nghĩa là gì nhỉ?</span></h2>

<Parallel>
<template #en>

A:Those are escape sequences. \n is a line feed and \t is a tab. \r is a return character, or half of a Windows return-in Windows text files, lines have to end with \r\n (like we talked about when we introduced Environment.NewLine from Chapter 8). If you want to use an actual backslash in your string and not have C# interpret it as the beginning of an escape sequence, just do a double backslash: \\.

- Q:What was that in the beginning about converting a string to a

byte array? How would that even work?

A:You've probably heard many times that files on a disk are represented as bits and bytes. What that means is that when you write a file to a disk, the operating system treats it as one long sequence of bytes. The StreamReader and StreamWriter are converting from bytes to characters for you-that's called encoding and decoding. Remember from Chapter 4 how a byte variable can store any number between 0 and 255? Every file on your hard drive is one long sequence of numbers between 0 and 255. It's up to the programs that read and write those files to interpret those bytes as meaningful data. When you open a file in Notepad, it converts each individual byte to a character-for example, E is 69 and a is 97 (but this depends on the encoding…you'll learn more about encodings in just a minute). And when you type text into Notepad and save it, Notepad converts each of the characters back into a byte and saves it to disk. If you want to write a string to a stream, you'll need to do the same.

</template>
<template #vi>

Đ: Đó là chuỗi thoát. \n xuống dòng, \t tab. \r là ký tự về đầu dòng, nửa của cặp trong Windows — tệp văn bản Windows kết thúc dòng bằng \r\n (như lúc giới thiệu Environment.NewLine ở Chương 8). Muốn gạch chéo thật, gõ đôi \\.

- Hỏi: Chuyện đầu chương nói đổi chuỗi thành mảng byte là sao?

Đ: Bạn hẳn nghe nhiều lần tệp trên đĩa biểu diễn bằng bit và byte. Nghĩa là khi ghi tệp, hệ điều hành coi nó như một dãy byte dài. StreamReader/StreamWriter tự đổi byte↔ký tự: gọi là mã hóa và giải mã. Nhớ Chương 4: byte lưu số 0–255? Mọi tệp trên ổ cứng là dãy số 0–255. Chương trình đọc/ghi tự giải thích số ấy thành dữ liệu có nghĩa. Mở Notepad, nó đổi từng byte thành ký tự — E là 69, a là 97 (tùy mã hóa... sẽ nói sau). Gõ chữ lưu lại, Notepad đổi ký tự về byte. Muốn ghi chuỗi ra luồng cũng làm vậy.

</template>
</Parallel>

<h2><span class="hh-en">Q:If I'm just using a StreamWriter to write to a file, why do I really care if it's creating a FileStream for me?</span> <span class="hh-vi">Hỏi: Nếu chỉ dùng StreamWriter ghi tệp, sao mình cần quan tâm nó tạo FileStream?</span></h2>

<Parallel>
<template #en>

A:If you're only reading or writing lines to or from a text file in order, then all you need are StreamReader and StreamWriter. But as soon as you need to do anything more complex than that, you'll need to start working with other streams. If you ever need to write data like numbers, arrays, collections, or objects to a file, a StreamWriter just won't do. But don't worry, we'll go into a lot more detail about how that will work in just a minute.

</template>
<template #vi>

Đ: Nếu chỉ đọc/ghi từng dòng tuần tự từ tệp văn bản, StreamReader/StreamWriter là đủ. Nhưng cần phức tạp hơn thì làm việc với luồng khác. Muốn ghi số, mảng, tập hợp hay đối tượng ra tệp thì StreamWriter không được. Đừng lo, ta nói kỹ ngay sau.

</template>
</Parallel>

<h2><span class="hh-en">Q:What if I want to create my own dialog boxes? Can I do that?</span> <span class="hh-vi">Hỏi: Nếu muốn tự tạo hộp thoại thì được không?</span></h2>

<Parallel>
<template #en>

A:Yes, you definitely can. You can add a new form to your project and design it to look exactly how you want. Then you can create a new instance of it with new (just like you created an OpenFileDialog object). Then you can add a public ShowDialog() method, and it'll work just like any other dialog box.

</template>
<template #vi>

Đ: Chắc chắn được. Thêm biểu mẫu mới thiết kế theo ý, rồi tạo instance bằng new (như OpenFileDialog). Thêm phương thức ShowDialog() public, hoạt động như hộp thoại khác.

</template>
</Parallel>

<h2><span class="hh-en">Q:Why do I need to worry about closing streams after I'm done with them?</span> <span class="hh-vi">Hỏi: Sao phải lo đóng luồng sau khi dùng xong?</span></h2>

<Parallel>
<template #en>

A:Have you ever had a word processor tell you it couldn't open a file because it was "busy"? When one program uses a file, Windows locks it and prevents other programs from using it. And it'll do that for your program when it opens a file. If you don't call the Close() method, then it's possible for your program to keep a file locked open until it ends.

</template>
<template #vi>

Đ: Bạn từng bị phần mềm xử lý văn bản báo không mở được tệp vì "đang bận" chưa? Khi một chương trình dùng tệp, Windows khóa nó, chặn chương trình khác. Với chương trình bạn cũng vậy. Không gọi Close() thì có thể khóa tệp tới lúc chương trình kết thúc.

</template>
</Parallel>

<figure id="fig-09-026" data-figs="9.26">
  <img src="/figs-vi/ch09/fig-09-026.jpg" alt="Fig. 9.26" />
  <figcaption><strong>Fig. 9.26</strong> Figure from Chapter 9: Reading and writing files — Q:Why do I need to worry about closing streams after I'm done with them?<br><strong>Hình 9.26</strong> Hình từ Chương 9: Đọc và Ghi tệp — Hỏi: Sao phải lo đóng luồng sau khi dùng xong?</figcaption>
</figure>

<Parallel>
<template #en>

.NET has two built-in classes with a bunch of static methods for working with files and folders. The File class gives you methods to work with files, and the Directory class lets you work with directories. Write down what you think each of these lines of code does.

</template>
<template #vi>

.NET có hai lớp dựng sẵn với nhiều static xử lý tệp và thư mục: File cho tệp, Directory cho thư mục. Ghi lại bạn nghĩ mỗi dòng làm gì.

</template>
</Parallel>

<Parallel>
<template #en>

| Code                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | What the code does   |
|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------|
| if (!Directory.Exists(@"C:\SYP")) { Directory.CreateDirectory(@"C:\SYP"); }                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |                      |
| if (Directory.Exists(@"C:\SYP\Bonk")) { Directory.Delete(@"C:\SYP\Bonk"); }                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |                      |
| Directory.CreateDirectory(@"C:\SYP\Bonk");                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |                      |
| Directory.SetCreationTime(@"C:\SYP\Bonk", new DateTime(1976, 09, 25));                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |                      |
| string[] files = Directory.GetFiles(@"C:\Windows\", "*.log", SearchOption.AllDirectories);                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |                      |
| File.WriteAllText(@"C:\SYP\Bonk\weirdo.txt", @"This is the first line and this is the second line and this is the last line");                                                                                                                                                                                                                                                                                                                                                                                                                                                           |                      |
| File.Encrypt(@"C:\SYP\Bonk\weirdo.txt"); See if you can guess what this one does-you haven't seen it yet.  ![Image](file:///D:/books/Software%20Design/output_3426958-Head%20First%20C%20A%20Learners%20Guide%20to%20Real%20World%20Programming%20with%20C%20XAML%20and%20NET%20Greene%20Jennifer%20Stellman%20Andrew-git.ir/3426958-Head%20First%20C%20A%20Learners%20Guide%20to%20Real%20World%20Programming%20with%20C%20XAML%20and%20NET%20Greene%20Jennifer%20Stellman%20Andrew-git.ir_artifacts/image_001015_4ac5bd0bac1cd262ec662a7061a165ab66c6d5a3c9bb5d0983f8fa61c9b3a3bf.png) |                      |
| File.Copy(@"C:\SYP\Bonk\weirdo.txt", @"C:\SYP\copy.txt");                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |                      |
| DateTime myTime = Directory.GetCreationTime(@"C:\SYP\Bonk");                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |                      |
| File.SetLastWriteTime(@"C:\SYP\copy.txt", myTime);                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |                      |
| File.Delete(@"C:\SYP\Bonk\weirdo.txt");                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |                      |

</template>
<template #vi>

| Code | Việc code làm |
|---|---|
| if (!Directory.Exists(@"C:\SYP")) { Directory.CreateDirectory(@"C:\SYP"); } | |
| if (Directory.Exists(@"C:\SYP\Bonk")) { Directory.Delete(@"C:\SYP\Bonk"); } |

</template>
</Parallel>

<h2><span class="hh-en">Use file dialogs to open and save files (all with just a few lines of code)</span> <span class="hh-vi">Dùng hộp thoại tệp để mở và lưu (chỉ vài dòng code)</span></h2>

<Parallel>
<template #en>

You can build a program that opens a text file. It'll let you make changes to the file and save your changes, with very little code, all using standard .NET controls. Here's how:

</template>
<template #vi>

Bạn xây được chương trình mở tệp văn bản, sửa rồi lưu với ít code, dùng điều khiển .NET chuẩn. Cách làm:

</template>
</Parallel>

<h2><span class="hh-en">Build a simple form.</span> <span class="hh-vi">Xây biểu mẫu đơn giản.</span></h2>

<figure id="fig-09-027" data-figs="9.27">
  <img src="/figs-vi/ch09/fig-09-027.jpg" alt="Fig. 9.27" />
  <figcaption><strong>Fig. 9.27</strong> Figure from Chapter 9: Reading and writing files — Build a simple form.<br><strong>Hình 9.27</strong> Hình từ Chương 9: Đọc và Ghi tệp — Xây biểu mẫu đơn giản.</figcaption>
</figure>

<Parallel>
<template #en>

All you need is a TextBox and two Buttons. Drop the OpenFileDialog and SaveFileDialog controls onto the form, too. Double-click on the buttons to create their event handlers and add a private string field called name to the form. Don't forget to put a using statement up top for the System.IO namespace.

Here's a trick to make your TextBox fill up the form. Drag a TableLayoutPanel from the toolbox (in Containers) onto the form, set its Dock property to Fill, and use its Rows and Columns property editors to give it two rows and one column. Drag the TextBox into the top cell and set its Dock property to Fill. Then drag a FlowLayoutPanel out of the toolbox into the bottom cell, set its Dock to Fill, set its FlowDirection property to RightToLeft, and drag the two buttons onto it. Set the size of the bottom row in the TableLayoutPanel to AutoSize and the top row to 100%, and resize the bottom row so that the two buttons just fit. Now your editor will resize smoothly!

</template>
<template #vi>

Chỉ cần TextBox và hai Button. Thả OpenFileDialog, SaveFileDialog vào form. Nhấp đúp nút tạo handler, thêm trường string private tên name. Nhớ using System.IO; ở đầu.

Mẹo cho TextBox lấp đầy form: kéo TableLayoutPanel (Containers) vào, Dock = Fill, sửa Rows/Columns thành 2 hàng 1 cột. Kéo TextBox vào ô trên, Dock = Fill. Kéo FlowLayoutPanel vào ô dưới, Dock = Fill, FlowDirection = RightToLeft, thả hai nút vào. Đặt hàng dưới AutoSize, hàng trên 100%, chỉnh chiều cao hàng dưới vừa nút. Editor co giãn mượt!

</template>
</Parallel>

<h2><span class="hh-en">Hook the Open button up to the OpenFileDialog object.</span> <span class="hh-vi">Nối nút Open với OpenFileDialog.</span></h2>

<Parallel>
<template #en>

The Open button shows an OpenFileDialog and then uses File. ReadAllText() to read the file into the textbox:

</template>
<template #vi>

Nút Open hiện OpenFileDialog rồi dùng File.ReadAllText() đọc tệp vào textbox:

</template>
</Parallel>

```
private void open_Click(object sender, EventArgs e) { if (openFileDialog1.ShowDialog() == DialogResult.OK) { name = openFileDialog1.FileName; textBox1.Clear(); textBox1.Text = File.ReadAllText(name); } } Clicking Open shows the OpenFileDialog control.
```

<h2><span class="hh-en">Now, hook up the Save button.</span> <span class="hh-vi">Giờ nối nút Save.</span></h2>

```
The Save button uses the File.WriteAllText() method to save the file: private void save_Click(object sender, EventArgs e) { if (saveFileDialog1.ShowDialog() == DialogResult.OK) { name = saveFileDialog1.FileName; File.WriteAllText(name, textBox1.Text); } The ReadAllText() and WriteAllText() methods are part of the File class. That's coming up on the next page. We'll look at them in more detail in just a few pages.
```

```
}
```

<h2><span class="hh-en">Play with the other properties of the dialog boxes.</span> <span class="hh-vi">Thử nghiệm các thuộc tính khác của hộp thoại.</span></h2>

<Parallel>
<template #en>

- ± Use the Title property of the SaveFileDialog to change the text in the title bar.
- ± Set the InitialDirectory property to have the OpenFileDialog start in a specified directory.
- ± Filter the OpenFileDialog so it will only show text files using the Filter property.

If you don't add a filter, then the drop-down lists at the bottom of the open and save dialog boxes will be empty. Try using this filter: "Text Files (*.txt)|*.txt".

</template>
<template #vi>

- ± Dùng Title của SaveFileDialog đổi chữ thanh tiêu đề.
- ± Đặt InitialDirectory để OpenFileDialog mở đầu tại thư mục chỉ định.
- ± Lọc OpenFileDialog chỉ hiện tệp văn bản qua Filter.

Không lọc thì danh sách thả dưới hộp thoại rỗng. Thử "Text Files (*.txt)|*.txt".

</template>
</Parallel>

<figure id="fig-09-028" data-figs="9.28">
  <img src="/figs-vi/ch09/fig-09-028.jpg" alt="Fig. 9.28" />
  <figcaption><strong>Fig. 9.28</strong> Figure from Chapter 9: Reading and writing files — Play with the other properties of the dialog boxes.<br><strong>Hình 9.28</strong> Hình từ Chương 9: Đọc và Ghi tệp — Thử nghiệm các thuộc tính khác của hộp thoại.</figcaption>
</figure>

<figure id="fig-09-029" data-figs="9.29">
  <img src="/figs-vi/ch09/fig-09-029.jpg" alt="Fig. 9.29" />
  <figcaption><strong>Fig. 9.29</strong> Figure from Chapter 9: Reading and writing files — Play with the other properties of the dialog boxes.<br><strong>Hình 9.29</strong> Hình từ Chương 9: Đọc và Ghi tệp — Thử nghiệm các thuộc tính khác của hộp thoại.</figcaption>
</figure>

<figure id="fig-09-030" data-figs="9.30">
  <img src="/figs-vi/ch09/fig-09-030.jpg" alt="Fig. 9.30" />
  <figcaption><strong>Fig. 9.30</strong> Figure from Chapter 9: Reading and writing files — Play with the other properties of the dialog boxes.<br><strong>Hình 9.30</strong> Hình từ Chương 9: Đọc và Ghi tệp — Thử nghiệm các thuộc tính khác của hộp thoại.</figcaption>
</figure>

<Parallel>
<template #en>

.NET has two built-in classes with a bunch of static methods for working with files and folders. The File class gives you methods to work with files, and the Directory class lets you work with directories. Your job was to write down what each bit of code did.

</template>
<template #vi>

.NET có hai lớp dựng sẵn với nhiều static xử lý tệp và thư mục: File, Directory. Nhiệm vụ ghi mỗi đoạn code làm gì.

</template>
</Parallel>

<Parallel>
<template #en>

| Code                                                                                                                           | What the code does                                                                                                             |
|--------------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------------------|
| if (!Directory.Exists(@"C:\SYP")) { Directory.CreateDirectory(@"C:\SYP"); }                                                    | Check if the C:\SYP folder exists. If it doesn't, create it.                                                                   |
| if (Directory.Exists(@"C:\SYP\Bonk")) { Directory.Delete(@"C:\SYP\Bonk"); }                                                    | Check if the C:\SYP\Bonk folder exists. If it does, delete it.                                                                 |
| Directory.CreateDirectory(@"C:\SYP\Bonk");                                                                                     | Create the directory C:\SYP\Bonk.                                                                                              |
| Directory.SetCreationTime(@"C:\SYP\Bonk", new DateTime(1976, 09, 25));                                                         | Set the creation time for the C:\SYP\Bonk folder to September 25, 1976.                                                        |
| string[] files = Directory.GetFiles(@"C:\Windows\", "*.log", SearchOption.AllDirectories);                                     | Get a list of all files in C:\Windows that match the *.log pattern, including all matching files in any subdirectory.          |
| File.WriteAllText(@"C:\SYP\Bonk\weirdo.txt", @"This is the first line and this is the second line and this is the last line"); | Create a file called "weirdo.txt" (if it doesn't already exist) in the C:\SYP\Bonk folder and write three lines of text to it. |
| File.Encrypt(@"C:\SYP\Bonk\weirdo.txt"); This is an alternative to using a CryptoStream.                                       | Take advantage of built-in Windows encryption to encrypt the file "weirdo.txt" using the logged-in account's credentials.      |
| File.Copy(@"C:\SYP\Bonk\weirdo.txt", @"C:\SYP\copy.txt");                                                                      | Copy the C:\SYP\Bonk\weirdo.txt file to C:\SYP\Copy.txt.                                                                       |
| DateTime myTime = Directory.GetCreationTime(@"C:\SYP\Bonk");                                                                   | Declare the myTime variable and set it equal to the creation time of the C:\SYP\Bonk folder.                                   |
| File.SetLastWriteTime(@"C:\SYP\copy.txt", myTime);                                                                             | Alter the last write time of the copy.txt file in C:\SYP\ so it's equal to whatever time is stored in the myTime variable.     |
| File.Delete(@"C:\SYP\Bonk\weirdo.txt");                                                                                        | Delete the C:\SYP\Bonk\weirdo.txt file.                                                                                        |

</template>
<template #vi>

| Code | Việc code làm |
|---|---|
| if (!Directory.Exists(@"C:\SYP")) { Directory.CreateDirectory(@"C:\SYP"); } | Kiểm tra thư mục C:\SYP có chưa; nếu chưa thì tạo. |
| if (Directory.Exists(@"C:\SYP\Bonk")) { Directory.Delete(@"C:\SYP\Bonk"); } | Kiểm tra C:\SYP\Bonk có không; có thì xóa. |
| Directory.CreateDirectory(@"C:\SYP\Bonk"); | Tạo thư mục C:\SYP\Bonk. |
| Directory.SetCreationTime(@"C:\SYP\Bonk", new DateTime(1976, 09, 25)); | Đặt ngày tạo C:\SYP\Bonk là 25/09/1976. |
| string[] files = Directory.GetFiles(@"C:\Windows\", "*.log", SearchOption.AllDirectories); | Lấy tất cả tệp *.log trong C:\Windows kể cả thư mục con. |
| File.WriteAllText(@"C:\SYP\Bonk\weirdo.txt", @"This is the first line..."); | Tạo tệp weirdo.txt ghi các dòng chữ, ghi đè nếu có rồi. |
| File.AppendAllText(@"C:\SYP\Bonk\weirdo.txt", "Another line"); | Nối thêm dòng vào tệp. |
| string text = File.ReadAllText(@"C:\SYP\Bonk\weirdo.txt"); | Đọc toàn bộ nội dung tệp thành chuỗi. |
| string[] lines = File.ReadAllLines(@"C:\SYP\Bonk\weirdo.txt"); | Đọc từng dòng vào mảng chuỗi. |
| File.Copy(@"C:\SYP\Bonk\weirdo.txt", @"C:\SYP\weirdo2.txt"); | Chép tệp sang chỗ mới. |
| File.Move(@"C:\SYP\weirdo2.txt", @"C:\SYP\weirdo3.txt"); | Di chuyển/đổi tên tệp. |
| File.Delete(@"C:\SYP\weirdo3.txt"); | Xóa tệp. |

</template>
</Parallel>

<h2><span class="hh-en">IDisposable makes sure your objects are disposed of properly</span> <span class="hh-vi">IDisposable đảm bảo đối tượng được giải phóng đúng cách</span></h2>

<Parallel>
<template #en>

A lot of .NET classes implement a particularly useful interface called IDisposable. It has only one member: a method called Dispose(). Whenever a class implements IDisposable, it's telling you that there are important things that it needs to do in order to shut itself down, usually because it's allocated resources that it won't give back until you tell it to. The Dispose() method is how you tell the object to release those resources.

You can use the "Go To Definition" feature in the IDE to show you the official C# definition of IDisposable. Go to your project and type IDisposable anywhere inside a class. Then right-click on it and select "Go To Definition" from the menu. It'll open a new tab with code in it. Expand all of the code and this is what you'll see:

Declare an object in a using block and that object's Dispose() method is called automatically.

</template>
<template #vi>

Nhiều lớp .NET triển khai giao diện rất hữu ích IDisposable. Chỉ một thành viên: Dispose(). Khi lớp triển khai IDisposable, nó báo có việc quan trọng cần làm để tự tắt, thường vì đã cấp phát tài nguyên chưa trả lại. Dispose() bảo đối tượng thả tài nguyên.

Dùng "Go To Definition" xem định nghĩa C# chính thức của IDisposable. Gõ IDisposable vào lớp, chuột phải chọn Go To Definition. Mở tab code, mở rộng sẽ thấy:

Khai báo đối tượng trong khối using, Dispose() tự động gọi.

</template>
</Parallel>

```
namespace System { // Summary: // Defines a method to release allocated resources. public interface IDisposable { // Summary: // Performs application-defined tasks // associated with freeing, releasing, or // resetting unmanaged resources. void Dispose(); } } A lot of classes allocate important resources, like memory, files, and other objects. That means they take them over, and don't give them back until you tell them you're done with those resources. al-lo-cate, verb.
```

<Parallel>
<template #en>

Any class that implements IDisposable will immediately release any resources that it took over as soon as you call its Dispose() method. It's almost always the last thing you do before you're done with the object.

</template>
<template #vi>

Mọi lớp triển khai IDisposable lập tức thả tài nguyên khi gọi Dispose(). Gần như luôn là việc cuối trước khi bỏ đối tượng.

</template>
</Parallel>

<h2><span class="hh-en">Go To Definition</span> <span class="hh-vi">Go To Definition</span></h2>

<Parallel>
<template #en>

There's a handy feature in the IDE that lets you automatically jump to the definition for any variable, object, or method. Just right-click on it and select "Go To Definition," and the IDE will automatically jump right to the code that defines it. You can also press F12 instead of using the menu. to distribute resources or duties for a particular purpose. The programming team was irritated at their project manager because he allocated all of the conference rooms for a useless management seminar.

</template>
<template #vi>

IDE có tính năng nhảy thẳng tới định nghĩa của biến, đối tượng hay phương thức: chuột phải chọn "Go To Definition", hoặc nhấn F12. / to distribute resources or duties for a particular purpose. Nhóm lập trình bực với quản lý dự án vì anh phân hết phòng họp cho một hội thảo quản lý vô dụng.

</template>
</Parallel>

<h2><span class="hh-en">Avoid filesystem errors with using statements</span> <span class="hh-vi">Tránh lỗi hệ thống tệp bằng lệnh using</span></h2>

<Parallel>
<template #en>

We've been telling you all chapter that you need to close your streams. That's because some of the most common bugs that programmers run across when they deal with files are caused when streams aren't closed properly. Luckily, C# gives you a great tool to make sure that never happens to you: IDisposable and the Dispose() method. When you wrap your stream code in a using statement, it automatically closes your streams for you. All you need to do is declare your stream reference with a using statement, followed by a block of code (inside curly brackets) that uses that reference. When you do that, the using statement automatically calls the stream's Dispose() method as soon as it finishes running the block of code. Here's how it works:

</template>
<template #vi>

Cả chương mình bảo đóng luồng. Lý do: lỗi phổ biến nhất khi làm việc với tệp là luồng không đóng đúng cách. May là C# có công cụ: IDisposable và Dispose(). Bọc code luồng trong lệnh using, nó tự đóng. Khai báo tham chiếu luồng bằng using, theo sau khối lệnh (trong {}). Hết khối, using tự gọi Dispose(). Cách làm:

</template>
</Parallel>

```
430 Chapter 9 A using statement is always followed by an object declaration… using (StreamWriter sw = new StreamWriter("secret_plan.txt")) { sw.WriteLine("How I'll defeat Captain Amazing"); sw.WriteLine("Another genius secret plan"); sw.WriteLine("by The Swindler"); } …and then a block of code within curly braces. When the using statement ends, the Dispose() method of the object being used is run. In this case, the object being used is pointed to by sw-which was declared in the using statement-so the Dispose() method of the Stream class is run…which closes the stream. These statements can use the object created in the using statement above like any normal object. These "using" statements are different from the ones at the top of your code. Use multiple using statements for multiple objects You can pile using statements on top of each other-you don't need extra sets of curly brackets or indents. using (StreamReader reader = new StreamReader("secret_plan.txt")) using (StreamWriter writer = new StreamWriter("email.txt")) { // statements that use reader and writer } All streams implement IDisposable, so any time you use a stream, you should ALWAYS declare it inside a using statement. That makes sure it's Every stream has a Dispose() method that closes the stream. So if you declare your stream in a using statement, it will always close itself! You don't need to call Close() on the streams now, because the using statement will close them automatically.
```

<Parallel>
<template #en>

always closed!

</template>
<template #vi>

luôn được đóng!

</template>
</Parallel>

<h2><span class="hh-en">Trouble at work</span> <span class="hh-vi">Rắc rối ở cơ quan</span></h2>

<Parallel>
<template #en>

Meet Brian. He likes his job as a C# developer, but he loves taking the occasional day off. His boss hates when people take vacation days, so Brian's got to come up with a good excuse.

</template>
<template #vi>

Gặp Brian. Anh thích làm lập trình viên C#, nhưng mê xin nghỉ phép occasional. Sếp ghét nghỉ phép, nên Brian cần lý do hay.

</template>
</Parallel>

<figure id="fig-09-031" data-figs="9.31">
  <img src="/figs-vi/ch09/fig-09-031.jpg" alt="Fig. 9.31" />
  <figcaption><strong>Fig. 9.31</strong> Figure from Chapter 9: Reading and writing files — Trouble at work<br><strong>Hình 9.31</strong> Hình từ Chương 9: Đọc và Ghi tệp — Rắc rối ở cơ quan</figcaption>
</figure>

<h2><span class="hh-en">You can help Brian out by building a program to manage his excuses</span> <span class="hh-vi">Bạn giúp Brian bằng cách xây chương trình quản lý lý do</span></h2>

<Parallel>
<template #en>

Use what you know about reading and writing files to build an Excuse Manager that Brian can use to keep track of which excuses he's used recently and how well they went over with the boss.

</template>
<template #vi>

Dùng kiến thức đọc ghi tệp xây Excuse Manager để Brian theo dõi lý do đã dùng gần đây và hiệu quả với sếp.

</template>
</Parallel>

<figure id="fig-09-032" data-figs="9.32">
  <img src="/figs-vi/ch09/fig-09-032.jpg" alt="Fig. 9.32" />
  <figcaption><strong>Fig. 9.32</strong> Figure from Chapter 9: Reading and writing files — You can help Brian out by building a program to manage his excuses<br><strong>Hình 9.32</strong> Hình từ Chương 9: Đọc và Ghi tệp — Bạn giúp Brian bằng cách xây chương trình quản lý lý do</figcaption>
</figure>

<figure id="fig-09-033" data-figs="9.33">
  <img src="/figs-vi/ch09/fig-09-033.jpg" alt="Fig. 9.33" />
  <figcaption><strong>Fig. 9.33</strong> Figure from Chapter 9: Reading and writing files — You can help Brian out by building a program to manage his excuses<br><strong>Hình 9.33</strong> Hình từ Chương 9: Đọc và Ghi tệp — Bạn giúp Brian bằng cách xây chương trình quản lý lý do</figcaption>
</figure>

<Parallel>
<template #en>

Build the Excuse Manager so Brian can manage his excuses at work.

</template>
<template #vi>

Xây Excuse Manager để Brian quản lý lý do tại cơ quan.

</template>
</Parallel>

<h2><span class="hh-en">Build the form.</span> <span class="hh-vi">Xây biểu mẫu.</span></h2>

<Parallel>
<template #en>

This form has a few special features:

- ≥ ≥ When the form's first loaded, only the Folder button should be enableddisable the other three buttons until the user selects a folder.
- ≥ ≥ When the form opens or saves an excuse, it displays the file date for the excuse file using a Label control with AutoSize set to False and BorderStyle set to Fixed3D.
- ≥ ≥ After an excuse is saved, the form pops up an "Excuse Written" message box.
- ≥ ≥ The Folder button brings up a folder browser dialog box. If the user selects a folder, it enables the Save, Open, and Random buttons.
- ≥ ≥ The form knows when there are unsaved changes. When there are no unsaved changes, the text on the form's title bar is "Excuse Manager". But when the user has changed any of the three fields, the form adds an asterisk (*) to the title bar. The asterisk goes away when the data is saved or a new excuse is opened.

</template>
<template #vi>

Biểu mẫu có vài đặc điểm:

- ≥ ≥ Khi mới tải, chỉ nút Folder bật; ba nút kia tắt tới khi chọn thư mục.
- ≥ ≥ Mở hay lưu lý do, hiện ngày tệp bằng Label có AutoSize = False, BorderStyle = Fixed3D.
- ≥ ≥ Sau khi lưu, bật hộp thông báo "Excuse Written".
- ≥ ≥ Folder mở hộp thoại duyệt thư mục; chọn xong bật Save, Open, Random.
- ≥ ≥ Biểu mẫu biết có thay đổi chưa lưu: không thì tiêu đề "Excuse Manager", có sửa một trong ba trường thì thêm dấu sao (*), mất khi lưu hoặc mở lý do mới.

</template>
</Parallel>

<Parallel>
<template #en>

- ≥ ≥ The form will need to keep track of the current folder and whether or not the current excuse has been saved. You can figure out when the excuse hasn't been saved by using the Changed event handlers for the three input controls.

</template>
<template #vi>

- ≥ ≥ Form theo dõi thư mục hiện tại và lý do đã lưu chưa. Dùng handler Changed của ba điều khiển nhập để biết chưa lưu.

</template>
</Parallel>

<h2><span class="hh-en">Excuse</span> <span class="hh-vi">Excuse</span></h2>

<Parallel>
<template #en>

Description: string Results: string LastUsed: DateTime ExcusePath: string OpenFile(string) Save(string)

When you drag a textbox to a form and doubleclick on it, you create a Changed event handler for that field.

</template>
<template #vi>

Description: string Results: string LastUsed: DateTime ExcusePath: string OpenFile(string) Save(string)

Kéo textbox vào form nhấp đúp tạo Changed handler cho trường đó.

</template>
</Parallel>

<h2><span class="hh-en">Create an Excuse class and store an instance of it in the form. 2</span> <span class="hh-vi">Tạo lớp Excuse và lưu instance trong biểu mẫu. 2</span></h2>

<Parallel>
<template #en>

Now add a currentExcuse field to the form to hold the current excuse. You'll need three overloaded constructors: one for when the form's first loaded, one for opening up a file, and one for a random excuse. Add methods OpenFile() to open an excuse (for the constructors to use), and Save() to save the excuse. Then add this UpdateForm() method to update the controls (it'll give you some hints about the class):

This parameter indicates whether

</template>
<template #vi>

Thêm trường currentExcuse vào form chứa lý do hiện tại. Cần ba hàm khởi tạo nạp chồng: lúc đầu tải, lúc mở tệp, lúc lý do ngẫu nhiên. Thêm OpenFile() mở lý do (cho hàm khởi tạo dùng), Save() lưu. Rồi thêm UpdateForm() cập nhật điều khiển (gợi ý về lớp): / Tham số này cho biết

</template>
</Parallel>

```
private void UpdateForm(bool changed) { if (!changed) { this.description.Text = currentExcuse.Description; this.results.Text = currentExcuse.Results; this.lastUsed.Value = currentExcuse.LastUsed; if (!String.IsNullOrEmpty(currentExcuse.ExcusePath)) fileDate.Text = File.GetLastWriteTime(currentExcuse.ExcusePath).ToString(); this.Text = "Excuse Manager"; } else this.Text = "Excuse Manager*"; this.formChanged = changed; } And make sure you initialize the excuse's LastUsed value in the form's constructor: public Form1() { InitializeComponent(); currentExcuse.LastUsed = lastUsed.Value; } or not the form has changed. You'll need a field in your form to keep track of this status. Double-click on the input controls so the IDE builds Changed event handlers for you. The event handlers for the three input controls will first change the Excuse instance and then call UpdateForm(true)-then it's up to you to change the fields on your form. Remember, the ! means NOT-so this checks if the excuse path is NOT null or empty.
```

<h2><span class="hh-en">Make the Folder button open a folder browser. 3</span> <span class="hh-vi">Để nút Folder mở trình duyệt thư mục. 3</span></h2>

<Parallel>
<template #en>

When the user clicks on the Folder button, the form should pop up a "Browse for Folder" dialog box. The form will need to store the folder in a field so that the other dialog boxes can use it. When the form first loads, the Save, Open, and Random Excuse buttons are disabled, but if the user selects a folder, then the Folder button enables them.

</template>
<template #vi>

Khi nhấn Folder, bật hộp "Browse for Folder". Form lưu thư mục vào trường để hộp thoại khác dùng. Lúc đầu Save, Open, Random tắt; chọn thư mục thì Folder bật chúng.

</template>
</Parallel>

<h2><span class="hh-en">Make the Save button save the current excuse to a file.</span> <span class="hh-vi">Để nút Save lưu lý do hiện tại vào tệp.</span></h2>

<Parallel>
<template #en>

Clicking the Save button should bring up the Save As dialog box.

- ≥ ≥ Each excuse is saved to a separate text file. The first line of the file is the excuse, the second is the result, and the third is the date last used (using the DateTimePicker's ToString() method). The Excuse class should have a Save() method to save an excuse out to a specified file.
- ≥ ≥ When the Save As dialog box is opened, its folder should be set to the folder that the user selected using the Folder button, and the filename should be set to the excuse plus a .txt extension.
- ≥ ≥ The dialog box should have two filters: Text Files (*.txt) and All Files (*.*). If the user tries to save the current excuse but has left either the excuse or the result blank, the form should pop up a warning dialog box:

</template>
<template #vi>

Nhấn Save bật Save As. / - ≥ ≥ Mỗi lý do lưu tệp riêng: dòng 1 lý do, dòng 2 kết quả, dòng 3 ngày dùng cuối (ToString() của DateTimePicker). Excuse có Save() lưu ra tệp chỉ định.
- ≥ ≥ Save As mở tại thư mục chọn qua Folder, tên tệp là lý do + .txt.
- ≥ ≥ Hộp thoại có hai bộ lọc: Text Files (*.txt) và All Files (*.*). Nếu lý do hoặc kết quả để trống, bật cảnh báo:

</template>
</Parallel>

<figure id="fig-09-034" data-figs="9.34">
  <img src="/figs-vi/ch09/fig-09-034.jpg" alt="Fig. 9.34" />
  <figcaption><strong>Fig. 9.34</strong> Figure from Chapter 9: Reading and writing files — Make the Save button save the current excuse to a file.<br><strong>Hình 9.34</strong> Hình từ Chương 9: Đọc và Ghi tệp — Để nút Save lưu lý do hiện tại vào tệp.</figcaption>
</figure>

<h2><span class="hh-en">Make the Open button open a saved excuse. 5</span> <span class="hh-vi">Để nút Open mở lý do đã lưu. 5</span></h2>

<Parallel>
<template #en>

Clicking the Open button should bring up the Open dialog box.

- ≥ ≥ When the Open dialog box is opened, its folder should be set to the folder that the user selected using the Folder button.
- ≥ ≥ Add an Open() method to the Excuse class to open an excuse from a given file.
- ≥ ≥ Use Convert.ToDateTime() to load the saved date into the DateTimePicker control.
- ≥ ≥ If the user tries to open a saved excuse but the current excuse hasn't been saved, it pops up this dialog box:

</template>
<template #vi>

Nhấn Open bật hộp Open. / - ≥ ≥ Mở tại thư mục chọn qua Folder.
- ≥ ≥ Thêm Open() vào Excuse mở lý do từ tệp.
- ≥ ≥ Dùng Convert.ToDateTime() nạp ngày vào DateTimePicker.
- ≥ ≥ Nếu lý do hiện tại chưa lưu mà muốn mở, bật hộp thoại:

</template>
</Parallel>

<figure id="fig-09-035" data-figs="9.35">
  <img src="/figs-vi/ch09/fig-09-035.jpg" alt="Fig. 9.35" />
  <figcaption><strong>Fig. 9.35</strong> Figure from Chapter 9: Reading and writing files — Make the Open button open a saved excuse. 5<br><strong>Hình 9.35</strong> Hình từ Chương 9: Đọc và Ghi tệp — Để nút Open mở lý do đã lưu. 5</figcaption>
</figure>

<h2><span class="hh-en">Finally, make the Random Excuse button load a random excuse. 6</span> <span class="hh-vi">Cuối cùng, để nút Random Excuse tải lý do ngẫu nhiên. 6</span></h2>

<Parallel>
<template #en>

When the user clicks the Random Excuse button, it looks in the excuse folder, chooses one of the excuses at random, and opens it.

- ≥ ≥ The form will need to save a Random object in a field and pass it to one of the overloaded constructors of the Excuse object.
- ≥ ≥ If the current excuse hasn't been saved, the button should pop up the same warning dialog box as the Open button.

</template>
<template #vi>

Nhấn Random Excuse tìm trong thư mục, chọn ngẫu nhiên một lý do, mở. / - ≥ ≥ Form lưu trường Random truyền vào một hàm khởi tạo nạp chồng của Excuse.
- ≥ ≥ Nếu lý do hiện tại chưa lưu, bật cùng hộp cảnh báo như Open.

</template>
</Parallel>

<figure id="fig-09-036" data-figs="9.36">
  <img src="/figs-vi/ch09/fig-09-036.jpg" alt="Fig. 9.36" />
  <figcaption><strong>Fig. 9.36</strong> Figure from Chapter 9: Reading and writing files — Finally, make the Random Excuse button load a random excuse. 6<br><strong>Hình 9.36</strong> Hình từ Chương 9: Đọc và Ghi tệp — Cuối cùng, để nút Random Excuse tải lý do ngẫu nhiên. 6</figcaption>
</figure>

<h2><span class="hh-en">Build the Excuse Manager so Brian can manage his excuses at work.</span> <span class="hh-vi">Xây Excuse Manager để Brian quản lý lý do tại cơ quan.</span></h2>

```
private Excuse currentExcuse = new Excuse(); private string selectedFolder = ""; private bool formChanged = false; Random random = new Random(); private void folder_Click(object sender, EventArgs e) { folderBrowserDialog1.SelectedPath = selectedFolder; DialogResult result = folderBrowserDialog1.ShowDialog(); if (result == DialogResult.OK) { selectedFolder = folderBrowserDialog1.SelectedPath; save.Enabled = true; open.Enabled = true; randomExcuse.Enabled = true; } } private void save_Click(object sender, EventArgs e) { if (String.IsNullOrEmpty(description.Text) || String.IsNullOrEmpty(results.Text)) { MessageBox.Show("Please specify an excuse and a result", "Unable to save", MessageBoxButtons.OK, MessageBoxIcon.Exclamation); return; } saveFileDialog1.InitialDirectory = selectedFolder; saveFileDialog1.Filter = "Text files (*.txt)|*.txt|All files (*.*)|*.*"; saveFileDialog1.FileName = description.Text + ".txt"; DialogResult result = saveFileDialog1.ShowDialog(); if (result == DialogResult.OK) { currentExcuse.Save(saveFileDialog1.FileName); UpdateForm(false); MessageBox.Show("Excuse written"); } } private void open_Click(object sender, EventArgs e) { if (CheckChanged()) { openFileDialog1.InitialDirectory = selectedFolder; openFileDialog1.Filter = "Text files (*.txt)|*.txt|All files (*.*)|*.*"; openFileDialog1.FileName = description.Text + ".txt"; DialogResult result = openFileDialog1.ShowDialog(); if (result == DialogResult.OK) { currentExcuse = new Excuse(openFileDialog1.FileName); UpdateForm(false); } } } private void randomExcuse_Click(object sender, EventArgs e) { if (CheckChanged()) { currentExcuse = new Excuse(random, selectedFolder); UpdateForm(false); } } The form uses fields to store the current Excuse object to the selected folder and remember whether or not the current excuse has changed, and to keep a Random object for the Random Excuse button. Here's where the filters are set for the Save As dialog. Use the DialogResult enum returned by the Open and Save dialog boxes to make sure you only open or save if the user clicked OK, and not Cancel. If the user selected a folder, the form saves the folder name and then enables the other three buttons. This will cause two rows to show up in the "Files of Type" drop-down at the bottom of the Save dialog box: one for Text Files (*.txt), and one for All Files (*.*). The two vertical bars mean OR-this is true if description is empty OR results is empty.
```

```
private bool CheckChanged() { if (formChanged) { DialogResult result = MessageBox.Show( "The current excuse has not been saved. Continue?", "Warning", MessageBoxButtons.YesNo, MessageBoxIcon.Warning); if (result == DialogResult.No) return false; } return true; } private void description_TextChanged(object sender, EventArgs e) { currentExcuse.Description = description.Text; UpdateForm(true); } private void results_TextChanged(object sender, EventArgs e) { currentExcuse.Results = results.Text; UpdateForm(true); } private void lastUsed_ValueChanged(object sender, EventArgs e) { currentExcuse.LastUsed = lastUsed.Value; UpdateForm(true); } class Excuse { public string Description { get; set; } public string Results { get; set; } public DateTime LastUsed { get; set; } public string ExcusePath { get; set; } public Excuse() { ExcusePath = ""; } public Excuse(string excusePath) { OpenFile(excusePath); } public Excuse(Random random, string folder) { string[] fileNames = Directory.GetFiles(folder, "*.txt"); OpenFile(fileNames[random.Next(fileNames.Length)]); } private void OpenFile(string excusePath) { this.ExcusePath = excusePath; using (StreamReader reader = new StreamReader(excusePath)) { Description = reader.ReadLine(); Results = reader.ReadLine(); LastUsed = Convert.ToDateTime(reader.ReadLine()); } } public void Save(string fileName) { using (StreamWriter writer = new StreamWriter(fileName)) { writer.WriteLine(Description); writer.WriteLine(Results); writer.WriteLine(LastUsed); } } } MessageBox.Show() also returns a DialogResult enum that we can check. We made sure to use a using statement every time we opened a stream. That way our files will always be closed. The Random Excuse button uses Directory.GetFiles() to read all of the text files in the selected folder into an array, and then chooses a random array index to open. Here are the three Changed event handlers for the three input fields on the form. If any of them are triggered, that means the excuse has changed, so first we update the Excuse instance and then we call UpdateForm(), add the asterisk to the form's title bar, and set Changed to true. Here's where the using statement comes in. We declared the StreamWriter inside a using statement, so its Close() method is called for us automatically! Passing true to UpdateForm() tells it to just mark the form as changed, but not update the input controls. Did you call LastUsed.ToString()? Remember, WriteLine() calls it automatically!
```

<h2><span class="hh-en">Writing files usually involves making a lot of decisions</span> <span class="hh-vi">Ghi tệp thường đòi hỏi nhiều quyết định</span></h2>

<Parallel>
<template #en>

You'll write lots of programs that take a single input, maybe from a file, and have to decide what to do based on that input. Here's code that uses one long if statement-it's pretty typical. It checks the part variable and prints different lines to the file based on which enum it uses. There are lots of choices, so lots of else ifs:

</template>
<template #vi>

Bạn viết nhiều chương trình nhận một đầu vào (có thể từ tệp) rồi quyết định làm gì. Đây là if dài điển hình, kiểm tra part và ghi dòng khác nhau tùy enum. Nhiều lựa chọn nên nhiều else if:

</template>
</Parallel>

```
enum BodyPart { Head, Shoulders, Knees, Toes } private void WritePartInfo(BodyPart part, StreamWriter writer) { if (part == BodyPart.Head) writer.WriteLine("the head is hairy"); else if (part == BodyPart.Shoulders) writer.WriteLine("the shoulders are broad"); else if (part == BodyPart.Knees) writer.WriteLine("the knees are knobby"); else if (part == BodyPart.Toes) writer.WriteLine("the toes are teeny"); else writer.WriteLine("some unknown part is unknown"); } Here's an enum-we'll want to compare a variable against each of the four members and write a different line to the StreamWriter depending on which one it matches. We'll also write something different if none of them match. If we use a series of if/else statements, then we end up writing this "if (part ==[option])" over and over. We've got a final else in case we didn't find a match.
```

<figure id="fig-09-037" data-figs="9.37">
  <img src="/figs-vi/ch09/fig-09-037.jpg" alt="Fig. 9.37" />
  <figcaption><strong>Fig. 9.37</strong> Figure from Chapter 9: Reading and writing files — Writing files usually involves making a lot of decisions<br><strong>Hình 9.37</strong> Hình từ Chương 9: Đọc và Ghi tệp — Ghi tệp thường đòi hỏi nhiều quyết định</figcaption>
</figure>

<Parallel>
<template #en>

What sort of things can go wrong when you write code that has this many if/else statements? Think about typos and bugs caused by brackets, a single equals sign, etc.

</template>
<template #vi>

Chuyện gì có thể hỏng khi có nhiều if/else thế này? Nghĩ lỗi gõ nhầm, lỗi ngoặc, một dấu bằng...

</template>
</Parallel>

<h2><span class="hh-en">Use a switch statement to choose the right option</span> <span class="hh-vi">Dùng switch để chọn đúng phương án</span></h2>

<Parallel>
<template #en>

Comparing one variable against a bunch of different values is a really common pattern that you'll see over and over again. It's especially common when you're reading and writing files. It's so common, in fact, that C# has a special kind of statement designed specifically for this situation.

A switch statement lets you compare one variable against many values in a way that's compact and easy to read. Here's a switch statement that does exactly the same thing as the series of if/else statements on the opposite page:

You'll start with the switch keyword followed by the variable that's going to be compared against a bunch of different possible values.

There's nothing about a switch statement that's specifically related to files. It's just a useful C# tool that we can use here.

</template>
<template #vi>

So sánh một biến với nhiều giá trị là mẫu rất phổ biến, nhất là đọc ghi tệp. Đến mức C# có lệnh riêng: switch.

Switch so sánh một biến với nhiều giá trị gọn dễ đọc. Đây là switch làm y hệt chuỗi if/else trang trước:

Bắt đầu bằng switch theo sau biến cần so sánh.

Switch không liên quan gì tới tệp, chỉ là công cụ C# tiện dùng ở đây.

</template>
</Parallel>

<figure id="fig-09-038" data-figs="9.38">
  <img src="/figs-vi/ch09/fig-09-038.jpg" alt="Fig. 9.38" />
  <figcaption><strong>Fig. 9.38</strong> Figure from Chapter 9: Reading and writing files — Use a switch statement to choose the right option<br><strong>Hình 9.38</strong> Hình từ Chương 9: Đọc và Ghi tệp — Dùng switch để chọn đúng phương án</figcaption>
</figure>

<Parallel>
<template #en>

A switch statement compares ONE variable against MULTIPLE possible values. private void WritePartInfo(BodyPart part, StreamWriter writer)

case BodyPart.Head: writer.WriteLine("the head is hairy"); break; case BodyPart.Shoulders:

The body of the switch statement is a series of cases that compare whatever follows the switch keyword against a particular value. writer.WriteLine("the shoulders are broad");

</template>
<template #vi>

Switch so sánh MỘT biến với NHIỀU giá trị. private void WritePartInfo(BodyPart part, StreamWriter writer)

case BodyPart.Head: writer.WriteLine("the head is hairy"); break; case BodyPart.Shoulders:

Thân switch là loạt case so giá trị sau switch. writer.WriteLine("the shoulders are broad");

</template>
</Parallel>

<figure id="fig-09-039" data-figs="9.39">
  <img src="/figs-vi/ch09/fig-09-039.jpg" alt="Fig. 9.39" />
  <figcaption><strong>Fig. 9.39</strong> Figure from Chapter 9: Reading and writing files — Use a switch statement to choose the right option<br><strong>Hình 9.39</strong> Hình từ Chương 9: Đọc và Ghi tệp — Dùng switch để chọn đúng phương án</figcaption>
</figure>

<h2><span class="hh-en">break;</span> <span class="hh-vi">break;</span></h2>

<Parallel>
<template #en>

case BodyPart.Knees: writer.WriteLine("the knees are knobby"); break; case BodyPart.Toes: writer.WriteLine("the toes are teeny");

</template>
<template #vi>

case BodyPart.Knees: writer.WriteLine("the knees are knobby"); break; case BodyPart.Toes: writer.WriteLine("the toes are teeny");

</template>
</Parallel>

<h2><span class="hh-en">break;</span> <span class="hh-vi">break;</span></h2>

<h2><span class="hh-en">default:</span> <span class="hh-vi">default:</span></h2>

<Parallel>
<template #en>

writer.WriteLine("some unknown part is unknown"); break;

Switch statements can end with a "default:" block that gets executed if none of the other cases are matched.

</template>
<template #vi>

writer.WriteLine("some unknown part is unknown"); break; / Switch có thể kết thúc bằng "default:" chạy nếu không case nào khớp.

</template>
</Parallel>

<figure id="fig-09-040" data-figs="9.40">
  <img src="/figs-vi/ch09/fig-09-040.jpg" alt="Fig. 9.40" />
  <figcaption><strong>Fig. 9.40</strong> Figure from Chapter 9: Reading and writing files — default:<br><strong>Hình 9.40</strong> Hình từ Chương 9: Đọc và Ghi tệp — default:</figcaption>
</figure>

<Parallel>
<template #en>

Each of these cases consists of the case keyword followed by the value to compare and a colon. After that is a series of statements followed by "break;". Those statements will be executed if the case matches the comparison value.

Every case ends with "break;" so C# knows where one case ends and the next begins.

You can also end a case with "return"- the program will compile as long as there's no way for one case to "fall through" to the next one.

} }

</template>
<template #vi>

Mỗi case gồm case + giá trị so + dấu hai chấm, rồi loạt lệnh + "break;". Lệnh chạy nếu khớp.

Mọi case kết thúc "break;" để C# biết ranh giới.

Cũng kết thúc bằng "return" — miễn không có case nào "rơi" sang case sau.

} }

</template>
</Parallel>

<h2><span class="hh-en">Use a switch statement to let your deck of cards read from a file or write itself out to one</span> <span class="hh-vi">Dùng switch để bộ bài đọc từ tệp hoặc tự ghi ra tệp</span></h2>

<Parallel>
<template #en>

Writing a card out to a file is straightforward-just make a loop that writes the name of each card out to a file. Here's a method you can add to the Deck object that does exactly that:

</template>
<template #vi>

Ghi lá bài ra tệp đơn giản: vòng lặp ghi tên từng lá. Thêm phương thức này vào Deck:

</template>
</Parallel>

```
public void WriteCards(string filename) { using (StreamWriter writer = new StreamWriter(filename)) { for (int i = 0; i < cards.Count; i++) { writer.WriteLine(cards[i].Name); } } } But what about reading the file in? It's not quite so simple. That's where the switch statement can come in handy. Suits suit; switch (suitString) ( case "Spades": suit = Suits.Spades; break; case "Clubs": suit = Suits.Clubs; break; case "Hearts": suit = Suits.Hearts; break; case "Diamonds": suit = Suits.Diamonds; break; default: The switch statement starts with a value to compare against. This switch statement is called from a method that has a suit stored in a string. Each of these case lines compares some value against the value in the switch line. If they match, it executes all of the following statements until it hits a break. The default line comes at the end. If none of the cases match, the statements after the default get executed instead. matches.
```

<Parallel>
<template #en>

The switch statement lets you test one value against a bunch of cases and execute different statements depending on which one it

</template>
<template #vi>

Switch cho thử một giá trị với nhiều case, chạy lệnh khác nhau tùy

</template>
</Parallel>

```
MessageBox.Show(suitString + " isn't a valid suit!"); }
```

<h2><span class="hh-en">Add an overloaded Deck() constructor that reads a deck of cards in from a file</span> <span class="hh-vi">Thêm hàm khởi tạo Deck() nạp chồng đọc bộ bài từ tệp</span></h2>

<Parallel>
<template #en>

You can use a switch statement to build a new constructor for the Deck class that you wrote in the last chapter. This constructor reads in a file and checks each line for a card. Any valid card gets added to the deck.

There's a method that you can find on every string that'll come in handy: Split(). It lets you split the string into an array of substrings by passing it a char[] array of separator characters that it'll use to split up the string.

</template>
<template #vi>

Dùng switch xây hàm khởi tạo mới cho Deck chương trước: đọc tệp, kiểm tra từng dòng lá bài, lá hợp lệ thêm vào bộ.

Có phương thức trên mọi string rất hữu ích: Split(). Tách chuỗi thành mảng chuỗi con bằng mảng ký tự phân cách char[].

</template>
</Parallel>

```
public Deck(string filename) { cards = new List<Card>(); using (StreamReader reader = new StreamReader(filename)) { while (!reader.EndOfStream) { bool invalidCard = false; string nextCard = reader.ReadLine(); string[] cardParts = nextCard.Split(new char[] { ' ' }); Values value = Values.Ace; switch (cardParts[0]) { case "Ace": value = Values.Ace; break; case "Two": value = Values.Two; break; case "Three": value = Values.Three; break; case "Four": value = Values.Four; break; case "Five": value = Values.Five; break; case "Six": value = Values.Six; break; case "Seven": value = Values.Seven; break; case "Eight": value = Values.Eight; break; case "Nine": value = Values.Nine; break; case "Ten": value = Values.Ten; break; case "Jack": value = Values.Jack; break; case "Queen": value = Values.Queen; break; case "King": value = Values.King; break; default: invalidCard = true; break; } Suits suit = Suits.Clubs; switch (cardParts[2]) { case "Spades": suit = Suits.Spades; break; case "Clubs": suit = Suits.Clubs; break; case "Hearts": suit = Suits.Hearts; break; case "Diamonds": suit = Suits.Diamonds; break; default: invalidCard = true; break; } if (!invalidCard) { cards.Add(new Card(suit, value)); } } } } This switch statement checks the first word in the line to see if it matches a value. If it does, the right value is assigned to the value variable. We do the same thing for the third word in the line, except we convert this one to a suit. This line tells C# to split the nextCard string using a space as a separator character. That splits the string "Six of Diamonds" into the array {"Six", "of", "Diamonds"}.
```

<figure id="fig-09-041" data-figs="9.41">
  <img src="/figs-vi/ch09/fig-09-041.jpg" alt="Fig. 9.41" />
  <figcaption><strong>Fig. 9.41</strong> Figure from Chapter 9: Reading and writing files — Add an overloaded Deck() constructor that reads a deck of cards in from a file<br><strong>Hình 9.41</strong> Hình từ Chương 9: Đọc và Ghi tệp — Thêm hàm khởi tạo Deck() nạp chồng đọc bộ bài từ tệp</figcaption>
</figure>

<Parallel>
<template #en>

All that code just to read in one simple card? That's way too much work! What if my object has a whole bunch of fields and values? Are you telling me I need to write a switch statement for each of them?

</template>
<template #vi>

Toàn bộ code chỉ để đọc một lá bài? Quá nhiều việc! Vật của mình có cả chục trường thì sao? Bắt viết switch cho từng cái à?

</template>
</Parallel>

<h2><span class="hh-en">There's an easier way to store your objects in files. It's called serialization.</span> <span class="hh-vi">Có cách dễ hơn để lưu đối tượng vào tệp: tuần tự hóa (serialization).</span></h2>

<Parallel>
<template #en>

Instead of painstakingly writing out each field and value to a file line by line, you can save your object the easy way by serializing it out to a stream. Serializing an object is like flattening it out so you can slip it into a file. And on the other end, you can deserialize it, which is like taking it out of the file and inflating it again.

OK, just to come clean here: there's also a method called Enum.Parse()-you'll learn about it in Chapter 14-that will convert the string "Spades" to the enum value Suits. Spades. But serialization still makes a lot more sense here. You'll find out more about that shortly....

</template>
<template #vi>

Thay vì lần lượt ghi từng trường ra tệp, lưu đối tượng dễ hơn bằng tuần tự hóa ra luồng. Tuần tự hóa như dập phẳng đối tượng để luồn vào tệp. Đầu kia giải tuần tự hóa — lấy ra rồi phồng lại.

OK, thật lòng: cũng có Enum.Parse() (học Chương 14) đổi "Spades" thành Suits.Spades. Nhưng tuần tự hóa vẫn hợp lý hơn. Sẽ rõ dần....

</template>
</Parallel>

<h2><span class="hh-en">What happens to an object when it's serialized?</span> <span class="hh-vi">Chuyện gì xảy ra với đối tượng khi tuần tự hóa?</span></h2>

<Parallel>
<template #en>

It seems like something mysterious has to happen to an object in order to copy it off of the heap and put it into a file, but it's actually pretty straightforward.

</template>
<template #vi>

Có vẻ bí ẩn để chép đối tượng khỏi heap vào tệp, nhưng thực ra khá thẳng thắn.

</template>
</Parallel>

<figure id="fig-09-042" data-figs="9.42">
  <img src="/figs-vi/ch09/fig-09-042.jpg" alt="Fig. 9.42" />
  <figcaption><strong>Fig. 9.42</strong> Figure from Chapter 9: Reading and writing files — What happens to an object when it's serialized?<br><strong>Hình 9.42</strong> Hình từ Chương 9: Đọc và Ghi tệp — Chuyện gì xảy ra với đối tượng khi tuần tự hóa?</figcaption>
</figure>

<Parallel>
<template #en>

When you create an instance of an object, it has a state. Everything that an object "knows" is what makes one instance of a class different from another instance of the same class.

</template>
<template #vi>

Khi tạo instance, đối tượng có trạng thái. Mọi thứ đối tượng "biết" làm nên khác biệt giữa hai instance cùng lớp.

</template>
</Parallel>

<figure id="fig-09-043" data-figs="9.43">
  <img src="/figs-vi/ch09/fig-09-043.jpg" alt="Fig. 9.43" />
  <figcaption><strong>Fig. 9.43</strong> Figure from Chapter 9: Reading and writing files — What happens to an object when it's serialized?<br><strong>Hình 9.43</strong> Hình từ Chương 9: Đọc và Ghi tệp — Chuyện gì xảy ra với đối tượng khi tuần tự hóa?</figcaption>
</figure>

<figure id="fig-09-044" data-figs="9.44">
  <img src="/figs-vi/ch09/fig-09-044.jpg" alt="Fig. 9.44" />
  <figcaption><strong>Fig. 9.44</strong> Figure from Chapter 9: Reading and writing files — What happens to an object when it's serialized?<br><strong>Hình 9.44</strong> Hình từ Chương 9: Đọc và Ghi tệp — Chuyện gì xảy ra với đối tượng khi tuần tự hóa?</figcaption>
</figure>

<Parallel>
<template #en>

When C# serializes an object, it saves the complete state of the object, so that an identical instance (object) can be brought back to life on the heap later.

</template>
<template #vi>

Khi C# tuần tự hóa, nó lưu toàn bộ trạng thái để sau này tái tạo instance y hệt trên heap.

</template>
</Parallel>

<figure id="fig-09-045" data-figs="9.45">
  <img src="/figs-vi/ch09/fig-09-045.jpg" alt="Fig. 9.45" />
  <figcaption><strong>Fig. 9.45</strong> Figure from Chapter 9: Reading and writing files — What happens to an object when it's serialized?<br><strong>Hình 9.45</strong> Hình từ Chương 9: Đọc và Ghi tệp — Chuyện gì xảy ra với đối tượng khi tuần tự hóa?</figcaption>
</figure>

<h2><span class="hh-en">3 And later on…</span> <span class="hh-vi">3 Và về sau…</span></h2>

<figure id="fig-09-046" data-figs="9.46">
  <img src="/figs-vi/ch09/fig-09-046.jpg" alt="Fig. 9.46" />
  <figcaption><strong>Fig. 9.46</strong> Figure from Chapter 9: Reading and writing files — 3 And later on…<br><strong>Hình 9.46</strong> Hình từ Chương 9: Đọc và Ghi tệp — 3 Và về sau…</figcaption>
</figure>

<Parallel>
<template #en>

Later-maybe days later, and in a different program-you can go back to the file and deserialize it. That pulls the original class back out of the file and restores it exactly as it was, with all of its fields and values intact.

</template>
<template #vi>

Sau này — có thể vài ngày sau, ở chương trình khác — bạn đọc tệp và giải tuần tự hóa. Lớp ban đầu được lấy ra, khôi phục y hệt với mọi trường, giá trị nguyên vẹn.

</template>
</Parallel>

<figure id="fig-09-047" data-figs="9.47">
  <img src="/figs-vi/ch09/fig-09-047.jpg" alt="Fig. 9.47" />
  <figcaption><strong>Fig. 9.47</strong> Figure from Chapter 9: Reading and writing files — 3 And later on…<br><strong>Hình 9.47</strong> Hình từ Chương 9: Đọc và Ghi tệp — 3 Và về sau…</figcaption>
</figure>

<h2><span class="hh-en">But what exactly IS an object's state? What needs to be saved?</span> <span class="hh-vi">Nhưng trạng thái của đối tượng chính xác là gì? Cần lưu gì?</span></h2>

<Parallel>
<template #en>

We already know that an object stores its state in its fields. So when an object is serialized, every one of those fields needs to be saved to the file.

Serialization starts to get interesting when you have more complicated objects. Chars, ints, doubles, and other value types have bytes that can just be written out to a file as is. But what if an object has an instance variable that's an object reference? What about an object that has five instance variables that are object references? What if those object instance variables themselves have instance variables?

Think about it for a minute. What part of an object is potentially unique? Imagine what needs to be restored in order to get an object that's identical to the one that was saved. Somehow everything on the heap has to be written to the file.

</template>
<template #vi>

Ta biết đối tượng lưu trạng thái trong trường, nên khi tuần tự hóa mọi trường đều ghi ra tệp.

Serialization thú vị khi đối tượng phức tạp. Char, int, double và kiểu giá trị có byte ghi thẳng được. Nhưng nếu có biến instance là tham chiếu đối tượng? Năm biến tham chiếu? Mà các đối tượng ấy lại có biến riêng?

Nghĩ chút: phần nào của đối tượng có thể là duy nhất? Cần khôi phục gì để được đối tượng y hệt? Bằng cách nào đó mọi thứ trên heap phải ghi ra tệp.

</template>
</Parallel>

<figure id="fig-09-048" data-figs="9.48">
  <img src="/figs-vi/ch09/fig-09-048.jpg" alt="Fig. 9.48" />
  <figcaption><strong>Fig. 9.48</strong> Figure from Chapter 9: Reading and writing files — But what exactly IS an object's state? What needs to be saved?<br><strong>Hình 9.48</strong> Hình từ Chương 9: Đọc và Ghi tệp — Nhưng trạng thái của đối tượng chính xác là gì? Cần lưu gì?</figcaption>
</figure>

<h2><span class="hh-en">When an object is serialized, all of the objects it refers to get serialized, too…</span> <span class="hh-vi">Khi tuần tự hóa đối tượng, mọi đối tượng nó tham chiếu cũng được tuần tự hóa…</span></h2>

<Parallel>
<template #en>

…and all of the objects they refer to, and all of the objects those other objects refer to, and so on and so on. But don't worry-it may sound complicated, but it all happens automatically. C# starts with the object you want to serialize and looks through its fields for other objects. Then it does the same for each of them. Every single object gets written out to the file, along with all the information C# needs to reconstitute it all when the object gets deserialized.

This whole group of connected objects is sometimes referred to as a graph.

</template>
<template #vi>

…và mọi đối tượng chúng tham chiếu, và mọi đối tượng những cái ấy tham chiếu, tiếp mãi. Đừng lo — nghe phức tạp nhưng tự động hết. C# bắt đầu từ đối tượng cần tuần tự hóa, dò trường tìm đối tượng khác, rồi lặp với từng cái. Mọi đối tượng ghi ra tệp kèm thông tin C# cần để tái tạo lúc giải tuần tự hóa.

Toàn bộ nhóm đối tượng liên kết này đôi khi gọi là đồ thị (graph).

</template>
</Parallel>

<figure id="fig-09-049" data-figs="9.49">
  <img src="/figs-vi/ch09/fig-09-049.jpg" alt="Fig. 9.49" />
  <figcaption><strong>Fig. 9.49</strong> Figure from Chapter 9: Reading and writing files — When an object is serialized, all of the objects it refers to get serialized, too…<br><strong>Hình 9.49</strong> Hình từ Chương 9: Đọc và Ghi tệp — Khi tuần tự hóa đối tượng, mọi đối tượng nó tham chiếu cũng được tuần tự hóa…</figcaption>
</figure>

<h2><span class="hh-en">Serialization lets you read or write a whole object graph all at once</span> <span class="hh-vi">Tuần tự hóa cho phép đọc/ghi cả đồ thị đối tượng một lúc</span></h2>

<Parallel>
<template #en>

You're not just limited to reading and writing lines of text to your files. You can use serialization to let your programs copy entire objects to files and read them back in…all in just a few lines of code! There's a tiny amount of prep work you need to do-add one [Serializable] line to the top of the class to serialize-but once you do that, everything's ready to write.

</template>
<template #vi>

Không chỉ đọc ghi dòng chữ. Tuần tự hóa cho chương trình chép cả đối tượng ra tệp rồi đọc lại… chỉ vài dòng code! Số chuẩn bị nhỏ: thêm một dòng [Serializable] trên đầu lớp cần tuần tự hóa — xong là sẵn sàng.

</template>
</Parallel>

<h2><span class="hh-en">You'll need a BinaryFormatter object</span> <span class="hh-vi">Bạn cần đối tượng BinaryFormatter</span></h2>

<Parallel>
<template #en>

If you want to serialize an object graph, the first thing you do is create an instance of BinaryFormatter. It's really straightforward to do-and all it takes is one line of code (and an extra using line at the top of the class file).

It's quick to copy an object out to a file or read it in from one. You can serialize or deserialize it.

</template>
<template #vi>

Để tuần tự hóa đồ thị, đầu tiên tạo instance BinaryFormatter. Rất thẳng: một dòng code (thêm một using ở đầu tệp).

Chép đối tượng ra tệp hay đọc vào nhanh. Tuần tự hóa hoặc giải tuần tự hóa.

</template>
</Parallel>

```
using (Stream output = File.Create(filenameString)) { formatter.Serialize(output, objectToSerialize); } Now just create a stream and read or write your objects Use the Serialize() method from the BinaryFormatter object to write any object out to a stream. And once you've got an object serialized out to a file, use the BinaryFormatter object's Deserialize() method to read it back in. The method returns a reference, so you need to cast the output so that it matches the type of the reference variable you're copying it to. The Serialize() method takes an object and writes it out to a stream. That's a whole lot easier than building a method to write it out yourself! When you use Deserialize() to read an The File.Create() method creates a new file. You can open an existing one using File. OpenWrite(). using System.Runtime.Serialization.Formatters.Binary; ... BinaryFormatter formatter = new BinaryFormatter(); using (Stream input = File.OpenRead(filenameString)) { SomeObj obj = (SomeObj)formatter.Deserialize(input); }
```

<Parallel>
<template #en>

object back from a stream, don't forget to cast the return value to match the type of object you're reading.

</template>
<template #vi>

object back from a stream, đừng quên ép giá trị trả về đúng kiểu đối tượng đang đọc.

</template>
</Parallel>

<h2><span class="hh-en">If you want your class to be serializable, mark it with the [Serializable] attribute</span> <span class="hh-vi">Muốn lớp tuần tự hóa được, đánh dấu [Serializable]</span></h2>

<Parallel>
<template #en>

An attribute is a special tag that you can add to the top of any C# class. It's how C# stores metadata about your code, or information about how the code should be used or treated. When you add [Serializable] to the top of a class just above the class declaration, you're telling C# that your class is safe for serialization. And you only use it with classes that include fields that are either value types (like an int, decimal, or enum) or other serializable classes. If you don't add the attribute to the class you want to serialize, or if you include a field with a type that isn't serializable, then your program will have an error when you try to run it. See for yourself…

</template>
<template #vi>

Attribute là nhãn đặc biệt thêm trên đầu lớp C#. Cách C# lưu metadata, thông tin cách dùng/xử lý code. Thêm [Serializable] ngay trên khai báo lớp báo C# lớp an toàn để tuần tự hóa. Chỉ dùng với lớp có trường là kiểu giá trị (int, decimal, enum) hoặc lớp serializable khác. Thiếu attribute hoặc có trường kiểu không tuần tự hóa được thì lỗi lúc chạy. Tự kiểm chứng…

</template>
</Parallel>

<h2><span class="hh-en">Create a class and serialize it. 1</span> <span class="hh-vi">Tạo lớp và tuần tự hóa nó. 1</span></h2>

<Parallel>
<template #en>

Attributes are a way to add information to your class or member declaration. The [Serializable] attribute is in the System namespace.

Let's serialize Joe so we can keep a file that knows how much money he's got in his pocket even after you close your program. Open the "Fun with Joe and Bob" project from Chapter 3 and update the Guy class:

</template>
<template #vi>

Attribute thêm thông tin vào khai báo lớp hay thành viên. [Serializable] nằm trong System.

Tuần tự hóa Joe để giữ số tiền trong túi dù đóng chương trình. Mở "Fun with Joe and Bob" Chương 3, cập nhật Guy:

</template>
</Parallel>

<figure id="fig-09-050" data-figs="9.50">
  <img src="/figs-vi/ch09/fig-09-050.jpg" alt="Fig. 9.50" />
  <figcaption><strong>Fig. 9.50</strong> Figure from Chapter 9: Reading and writing files — Create a class and serialize it. 1<br><strong>Hình 9.50</strong> Hình từ Chương 9: Đọc và Ghi tệp — Tạo lớp và tuần tự hóa nó. 1</figcaption>
</figure>

```
[Serializable] class Guy { You need to add this attribute to the top of any class in order to serialize it.
```

<Parallel>
<template #en>

Next, add a "Save Joe" button and a "Load Joe" button to the form. Here's code for their event handler methods to serialize the Joe object to a file called Guy\_file.dat and read it back:

</template>
<template #vi>

Thêm nút "Save Joe" và "Load Joe". Code handler tuần tự hóa Joe ra Guy_file.dat và đọc lại:

</template>
</Parallel>

```
using System.IO; using System.Runtime.Serialization.Formatters.Binary; ... private void saveJoe_Click(object sender, EventArgs e) { using (Stream output = File.Create("Guy_File.dat")) { BinaryFormatter formatter = new BinaryFormatter(); formatter.Serialize(output, joe); } } private void loadJoe_Click(object sender, EventArgs e) { using (Stream input = File.OpenRead("Guy_File.dat")) { BinaryFormatter formatter = new BinaryFormatter(); joe = (Guy)formatter.Deserialize(input); } UpdateForm(); }
```

<h2><span class="hh-en">Run the program and play around with it. 2</span> <span class="hh-vi">Chạy chương trình và thử nghiệm. 2</span></h2>

<Parallel>
<template #en>

You'll need these two using lines. The first one is for the file and stream methods, and the second is for serialization.

If Joe had two hundred dollars saved up from his transactions with Bob during your time running the program, it would be a pain to lose all that money just because you needed to exit. Now your program can save Joe out to a file and restore him whenever you want.

What happens if you delete Guy\_File.dat from the bin/Debug folder and then click Load Joe?

</template>
<template #vi>

Cần hai using: một cho tệp/luồng, một cho serialization.

Nếu Joe có 200 đô la từ giao dịch với Bob mà thoát chương trình là mất sạch. Giờ lưu Joe ra tệp và khôi phục bất cứ lúc nào.

Chuyện gì nếu xóa Guy_File.dat trong bin/Debug rồi nhấn Load Joe?

</template>
</Parallel>

<figure id="fig-09-051" data-figs="9.51">
  <img src="/figs-vi/ch09/fig-09-051.jpg" alt="Fig. 9.51" />
  <figcaption><strong>Fig. 9.51</strong> Figure from Chapter 9: Reading and writing files — Run the program and play around with it. 2<br><strong>Hình 9.51</strong> Hình từ Chương 9: Đọc và Ghi tệp — Chạy chương trình và thử nghiệm. 2</figcaption>
</figure>

<h2><span class="hh-en">Let's serialize and deserialize a deck of cards</span> <span class="hh-vi">Tuần tự hóa và giải tuần tự hóa bộ bài</span></h2>

<Parallel>
<template #en>

Take a deck of cards and write it out to a file. C# makes serializing objects really easy. All you need to do is create a stream and write out your objects.

</template>
<template #vi>

Ghi bộ bài ra tệp. C# làm tuần tự hóa rất dễ: chỉ cần tạo luồng và ghi đối tượng.

</template>
</Parallel>

<figure id="fig-09-052" data-figs="9.52">
  <img src="/figs-vi/ch09/fig-09-052.jpg" alt="Fig. 9.52" />
  <figcaption><strong>Fig. 9.52</strong> Figure from Chapter 9: Reading and writing files — Let's serialize and deserialize a deck of cards<br><strong>Hình 9.52</strong> Hình từ Chương 9: Đọc và Ghi tệp — Tuần tự hóa và giải tuần tự hóa bộ bài</figcaption>
</figure>

<h2><span class="hh-en">Create a new project and add the Deck and Card classes.</span> <span class="hh-vi">Tạo dự án mới thêm lớp Deck và Card.</span></h2>

<Parallel>
<template #en>

Right-click on the project in the Solution Explorer and choose Add→Existing Item, and add the Card and Deck classes (and the Suits and Values enums and CardComparer\_bySuit and CardComparer\_byValue interfaces) you used in Go Fish! in Chapter 8. You'll also need to add the two card comparer classes, since Deck uses them. The IDE will copy the files into the new project-make sure you change the namespace line at the top of each class file to match your new project's namespace.

</template>
<template #vi>

Chuột phải dự án Add→Existing Item, thêm lớp Card, Deck (và enum Suits, Values, giao diện CardComparer_bySuit, CardComparer_byValue) từ Go Fish! Chương 8. Còn thêm hai lớp comparer vì Deck dùng. IDE chép tệp — nhớ đổi namespace đầu mỗi tệp cho khớp dự án mới.

</template>
</Parallel>

<h2><span class="hh-en">Mark the classes serializable. 2</span> <span class="hh-vi">Đánh dấu các lớp serializable. 2</span></h2>

<Parallel>
<template #en>

Add the [Serializable] attribute to both classes you added to the project.

</template>
<template #vi>

Thêm [Serializable] vào cả hai lớp.

</template>
</Parallel>

<h2><span class="hh-en">Add a couple of useful methods to the form. 3</span> <span class="hh-vi">Thêm vài phương thức hữu ích vào biểu mẫu. 3</span></h2>

<Parallel>
<template #en>

If you don't do this, C# won't let you serialize the classes to a file.

The RandomDeck method creates a random deck of cards, and the DealCards method deals all of the cards and prints them to the console.

This creates an empty

</template>
<template #vi>

Không làm vậy C# không tuần tự hóa được. / RandomDeck tạo bộ bài ngẫu nhiên, DealCards chia và in ra console.

Tạo đối tượng Deck rỗng.

</template>
</Parallel>

```
Random random = new Random(); private Deck RandomDeck(int number) { Deck myDeck = new Deck(new Card[] { }); for (int i = 0; i < number; i++) { myDeck.Add(new Card( (Suits)random.Next(4), (Values)random.Next(1, 14))); } return myDeck; } private void DealCards(Deck deckToDeal, string title) { Console.WriteLine(title); while (deckToDeal.Count > 0) { Card nextCard = deckToDeal.Deal(0); Console.WriteLine(nextCard.Name); } Console.WriteLine("------------------"); } The DealCards() method deals each of the cards off of the deck and prints it to the console. deck and then adds some random cards to it using the Card class from the last chapter.
```

<Parallel>
<template #en>

Don't forget to open the IDE's Ouptut window to view the console output from a WinForms program.

</template>
<template #vi>

Đừng quên mở cửa sổ Output của IDE xem console output từ WinForms.

</template>
</Parallel>

<h2><span class="hh-en">OK, prep work's done...now serialize that deck. 4</span> <span class="hh-vi">Xong công tác chuẩn bị... giờ tuần tự hóa bộ bài. 4</span></h2>

<Parallel>
<template #en>

Start by adding buttons to serialize a random deck to a file and read it back. Check the console output to make sure the deck you wrote out is the same as the deck you read.

</template>
<template #vi>

Bắt đầu thêm nút tuần tự hóa bộ bài ngẫu nhiên ra tệp rồi đọc lại. Kiểm tra output bộ ghi ra giống bộ đọc vào.

</template>
</Parallel>

```
private void button1_Click(object sender, EventArgs e) { Deck deckToWrite = RandomDeck(5); using (Stream output = File.Create("Deck1.dat")) { BinaryFormatter bf = new BinaryFormatter(); bf.Serialize(output, deckToWrite); } DealCards(deckToWrite, "What I just wrote to the file"); } private void button2_Click(object sender, EventArgs e) { using (Stream input = File.OpenRead("Deck1.dat")) { BinaryFormatter bf = new BinaryFormatter(); Deck deckFromFile = (Deck)bf.Deserialize(input); DealCards(deckFromFile, "What I read from the file"); } } Flip back a page to see the using statements to add to the form.
```

```
The BinaryFormatter object takes any object marked with the Serializable attribute-in this case a Deck object-and writes it out to a stream using its Serialize() method. The BinaryFormatter's Deserialize() method returns an Object, which is just the general type that every C# object inherits from-which is why we need to cast it to a
```

<Parallel>
<template #en>

Deck object.

</template>
<template #vi>

Deck object.

</template>
</Parallel>

<h2><span class="hh-en">Now serialize a bunch of decks to the same file. 5</span> <span class="hh-vi">Giờ tuần tự hóa nhiều bộ bài vào cùng tệp. 5</span></h2>

<Parallel>
<template #en>

Once you open a stream, you can write as much as you want to it. You can serialize as many objects as you need into the same file. So now add two more buttons to write out a random number of decks to the file. Check the output to make sure everything looks good.

</template>
<template #vi>

Mở luồng xong ghi bao nhiêu cũng được, tuần tự hóa nhiều đối tượng vào cùng tệp. Thêm hai nút ghi số lượng bộ bài ngẫu nhiên ra tệp. Kiểm tra output.

</template>
</Parallel>

```
private void button3_Click(object sender, EventArgs e) { using (Stream output = File.Create("Deck2.dat")) { BinaryFormatter bf = new BinaryFormatter(); for (int i = 1; i <= 5; i++) { Deck deckToWrite = RandomDeck(random.Next(1,10)); bf.Serialize(output, deckToWrite); DealCards(deckToWrite, "Deck #" + i + " written"); } } } private void button4_Click(object sender, EventArgs e) { using (Stream input = File.OpenRead("Deck2.dat")) { BinaryFormatter bf = new BinaryFormatter(); for (int i = 1; i <= 5; i++) { Deck deckToRead = (Deck)bf.Deserialize(input); DealCards(deckToRead, "Deck #" + i + " read"); } } } You can serialize one object after another to the same stream. As long as you cast the objects you read off the stream to the right type, you can serialize or deserialize a while bunch of objects, one after another. Notice how the line that reads a single deck from the file uses (Deck) to cast the output of Deserialize() to a Deck. That's because Deserialize() returns an object, but doesn't necessarily know what type of object.
```

<h2><span class="hh-en">Take a look at the file you wrote. 6</span> <span class="hh-vi">Xem tệp bạn vừa ghi. 6</span></h2>

<Parallel>
<template #en>

Open up Deck1.dat in Notepad (File.Create() created it in the bin\Debug folder under your project folder). It may not be something you'd read on the beach, but it's got all the information to restore your whole deck of cards.

</template>
<template #vi>

Mở Deck1.dat bằng Notepad (File.Create() tạo trong bin\Debug). Có thể chẳng đọc được, nhưng chứa đủ thông tin khôi phục cả bộ bài.

</template>
</Parallel>

<figure id="fig-09-053" data-figs="9.53">
  <img src="/figs-vi/ch09/fig-09-053.jpg" alt="Fig. 9.53" />
  <figcaption><strong>Fig. 9.53</strong> Figure from Chapter 9: Reading and writing files — Take a look at the file you wrote. 6<br><strong>Hình 9.53</strong> Hình từ Chương 9: Đọc và Ghi tệp — Xem tệp bạn vừa ghi. 6</figcaption>
</figure>

<Parallel>
<template #en>

Wait a minute. I'm not sure I like all this writing objects out to some weird file that looks like garbage when I open it up. When I wrote the deck of cards as strings, I could open up the output in Notepad and see everything in it. Isn't C# supposed to make it easy for me to understand everything I'm doing?

</template>
<template #vi>

Khoan, mình không thích ghi đối tượng ra tệp lạ trông như rác khi mở. Lúc ghi bộ bài thành chuỗi, mở Notepad thấy hết. C# không nên làm dễ hiểu hơn sao?

</template>
</Parallel>

<h2><span class="hh-en">When you serialize objects out to a file, they're written in a binary format.</span> <span class="hh-vi">Khi tuần tự hóa ra tệp, đối tượng được ghi ở định dạng nhị phân.</span></h2>

<Parallel>
<template #en>

But that doesn't mean it's indecipherable-just compact. That's why you can recognize the strings when you open up a file with serialized objects in it: that's the most compact way C# can write strings to a file-as strings. But writing out a number as a string would be really wasteful. Any int can be stored in four bytes. Storing the number 49,369,144 as an 8-character string that you could read takes 8 characters (10 if you include commas), but a binary formatted int only takes 4 bytes.

Later in the book you'll learn about a less compact, more human-readable (and editable!) serialization format.

.NET uses Unicode to encode a char or string into bytes. Luckily, Windows has a useful little tool to help us figure out how Unicode works. Open up the Character Map (use the Search charm on the Start page to find it, or press Windows-R and type "charmap.exe").

</template>
<template #vi>

Nhưng không phải không giải mã được — chỉ là nén. Nên vẫn nhận ra chuỗi khi mở tệp tuần tự hóa: đó là cách nén nhất C# ghi chuỗi — dạng chuỗi. Còn ghi số thành chuỗi rất lãng phí. int bất kỳ chứa trong 4 byte. Lưu 49.369.144 thành chuỗi 8 ký tự tốn 8 ký tự (10 nếu có dấu phẩy), nhưng int nhị phân chỉ 4 byte.

Sau sách học định dạng tuần tự hóa dễ đọc (và sửa được) hơn.

.NET dùng Unicode mã hóa char/string thành byte. Windows có công cụ nhỏ: Character Map (tìm bằng Search charm trên Start, hoặc Windows-R gõ "charmap.exe").

</template>
</Parallel>

<figure id="fig-09-054" data-figs="9.54">
  <img src="/figs-vi/ch09/fig-09-054.jpg" alt="Fig. 9.54" />
  <figcaption><strong>Fig. 9.54</strong> Figure from Chapter 9: Reading and writing files — When you serialize objects out to a file, they're written in a binary format.<br><strong>Hình 9.54</strong> Hình từ Chương 9: Đọc và Ghi tệp — Khi tuần tự hóa ra tệp, đối tượng được ghi ở định dạng nhị phân.</figcaption>
</figure>

<h2><span class="hh-en">Behind the Scenes</span> <span class="hh-vi">Phía sau hậu trường</span></h2>

<Parallel>
<template #en>

When you look at all the letters and symbols that are used in languages all around the world, you realize just how many different things need to be written to a file just to store text. That's why .NET encodes all of its strings and characters in a format called Unicode. Encoding just means taking the logical data (like the letter H) and turning it into bytes (the number 72). It needs to do that because letters, numbers, enums, and other data all end up in bytes on disk or in memory. And that's why Character Map is useful-it shows you how letters are encoded into numbers.

Select the Segoe UI font and scroll down until you Find the letter Shin and reach the Hebrew letters. click on it. As soon as you click on the letter, its Unicode number shows up in the status bar. The Hebrew letter Shin is number 05E9. That's a hexadecimal number-"hex" for short. You can convert it to decimal using the Windows calculator: open it up, put it in Scientific mode, click the "Hex" radio button, enter "05E9", and then click "Dec"-it's 1,513.

</template>
<template #vi>

Nhìn các chữ cái, ký hiệu trên thế giới mới thấy cần lưu nhiều thứ chỉ để chứa văn bản. Nên .NET mã hóa chuỗi, ký tự bằng Unicode. Mã hóa là lấy dữ liệu logic (chữ H) đổi thành byte (số 72), vì chữ, số, enum... cuối cùng đều thành byte trên đĩa hay bộ nhớ. Character Map cho thấy chữ mã hóa thành số.

Chọn font Segoe UI, cuộn tới chữ Hebrew Shin, nhấp. Unicode hiện ở thanh trạng thái: 05E9 — số thập lục phân ("hex"). Đổi sang thập phân bằng máy tính Windows: Scientific, chọn Hex, gõ 05E9, nhấn Dec → 1.513.

</template>
</Parallel>

<figure id="fig-09-055" data-figs="9.55">
  <img src="/figs-vi/ch09/fig-09-055.jpg" alt="Fig. 9.55" />
  <figcaption><strong>Fig. 9.55</strong> Figure from Chapter 9: Reading and writing files — Behind the Scenes<br><strong>Hình 9.55</strong> Hình từ Chương 9: Đọc và Ghi tệp — Phía sau hậu trường</figcaption>
</figure>

<Parallel>
<template #en>

Unicode is an industry standard developed by a nonprofit group called the Unicode Consortium, and it works across programs and different computer platforms. Take a minute and look at their website: http://unicode.org/

</template>
<template #vi>

Unicode là chuẩn công nghiệp do tổ chức phi lợi nhuận Unicode Consortium phát triển, dùng xuyên chương trình và nền tảng. Xem http://unicode.org/

</template>
</Parallel>

<h2><span class="hh-en">.NET uses Unicode to store characters and text</span> <span class="hh-vi">.NET dùng Unicode lưu ký tự và văn bản</span></h2>

<figure id="fig-09-056" data-figs="9.56">
  <img src="/figs-vi/ch09/fig-09-056.jpg" alt="Fig. 9.56" />
  <figcaption><strong>Fig. 9.56</strong> Figure from Chapter 9: Reading and writing files — .NET uses Unicode to store characters and text<br><strong>Hình 9.56</strong> Hình từ Chương 9: Đọc và Ghi tệp — .NET dùng Unicode lưu ký tự và văn bản</figcaption>
</figure>

<Parallel>
<template #en>

The two C# types for storing text and characters-string and char-keep their data in memory as Unicode. When that data's written out as bytes to a file, each of those Unicode numbers is written out to the file. So start a new project and drag three buttons onto a form, and we'll use the File.WriteAllBytes() and ReadAllBytes() methods to get a sense of exactly how Unicode data is written out to a file.

2 3

</template>
<template #vi>

Hai kiểu C# lưu văn bản, ký tự — string và char — giữ dữ liệu dạng Unicode trong bộ nhớ. Ghi ra tệp, từng số Unicode được ghi. Tạo dự án mới kéo ba nút vào form, dùng File.WriteAllBytes() và ReadAllBytes() xem Unicode ghi ra thế nào.

2 3

</template>
</Parallel>

<h2><span class="hh-en">Write a normal string out to a file and read it back.</span> <span class="hh-vi">Ghi chuỗi thường ra tệp rồi đọc lại.</span></h2>

<Parallel>
<template #en>

Use the same WriteAllText() method that you used in the text editor to have the first button write the string "Eureka!" out to a file called eureka.txt. Then create a new byte array called eurekaBytes, read the file into it, and then print out all of the bytes read:

</template>
<template #vi>

Dùng WriteAllText() như trình soạn văn bản để nút một ghi "Eureka!" ra eureka.txt. Tạo mảng eurekaBytes, đọc tệp vào, in các byte:

</template>
</Parallel>

```
File.WriteAllText("eureka.txt", "Eureka!"); byte[] eurekaBytes = File.ReadAllBytes("eureka.txt"); foreach (byte b in eurekaBytes) Console.Write("{0} ", b); Console.WriteLine(); The ReadAllBytes() method returns a reference to a new array of bytes that contains all of the bytes that were read in from the file.
```

<Parallel>
<template #en>

You'll see these bytes written to the output: 69 117 114 101 107 97 33. Now open up the file in the Simple Text Editor that you wrote earlier in the chapter. It says "Eureka!"

</template>
<template #vi>

Bạn thấy: 69 117 114 101 107 97 33. Mở tệp trong Simple Text Editor bạn viết: hiện "Eureka!"

</template>
</Parallel>

<h2><span class="hh-en">Make the second button display the bytes as hex numbers.</span> <span class="hh-vi">Để nút hai hiện byte dưới dạng số hex.</span></h2>

<Parallel>
<template #en>

It's not just Character Map that shows numbers in hex. Almost anything you read that has to do with encoding data will show that data in hex, so it's useful to know how to work with it. Make the code for the second button's event handler in your program identical to the first one, except change the Console. Write() line so it looks like this instead:

</template>
<template #vi>

Không chỉ Character Map hiện số hex. Gần như mọi thứ về mã hóa đều hiện hex, nên biết dùng很有 ích. Làm handler nút hai giống nút một, chỉ đổi dòng Console.Write():

</template>
</Parallel>

```
Console.Write("{0:x2} ", b);
```

<Parallel>
<template #en>

Hex uses the numbers 0 through 9 and letters A through F to represent numbers in base 16, so 6B is equal to 107.

That tells Write() to print parameter 0 (the first one after the string to print) as a two-character hex code. So it writes the same seven bytes in hex instead of decimal: 45 75 72 65 6b 61 21

</template>
<template #vi>

Hex dùng 0–9 và A–F cho cơ số 16, nên 6B = 107.

Báo Write() in tham số 0 dạng mã hex hai ký tự. Vẫn bảy byte nhưng dạng hex: 45 75 72 65 6b 61 21

</template>
</Parallel>

<h2><span class="hh-en">Make the third button write out Hebrew letters.</span> <span class="hh-vi">Để nút ba ghi các chữ Do Thái.</span></h2>

<Parallel>
<template #en>

Go back to Character Map and double-click on the Shin character (or click the Select button). It'll add it to the "Characters to copy" box. Then do the same for the rest of the letters in "Shalom": Lamed (U+05DC), Vav (U+05D5), and Final Mem (U+05DD). Now add the code for the third button's event handler. It'll look exactly like button 2, except for one change. Click the Copy button in Character Map, and then paste the letters over "Eureka!" and add the Encoding.Unicode parameter, so it looks like this:

</template>
<template #vi>

Về Character Map nhấp đúp Shin (hoặc Select), thêm vào "Characters to copy". Làm tương tự các chữ "Shalom": Lamed (U+05DC), Vav (U+05D5), Final Mem (U+05DD). Code nút ba giống nút hai, đổi một chỗ: nhấn Copy dán chữ thay "Eureka!" thêm tham số Encoding.Unicode:

</template>
</Parallel>

```
Encoding.Unicode); ,"שלום" File.WriteAllText("eureka.txt",
```

<Parallel>
<template #en>

Did you notice that the IDE pasted the letters in backward? That's because it knows that Hebrew is read right-to-left, so any time it encounters Hebrew Unicode letters, it displays them right-to-left. Put your cursor in the middle of the letters-the left and right arrow keys reversed! That makes it a lot easier if you need to type in Hebrew. Now run the code, and look closely at the output: ff fe e9 05 dc 05 d5 05 dd 05. The first two characters are "FF FE", which is the Unicode way of saying that we're going to have a string of two-byte characters. The rest of the bytes are the Hebrew letters-but they're reversed, so U+05E9 appears as e9 05. Now open the file up in your simple text editor-it looks right!

</template>
<template #vi>

Bạn thấy IDE dán chữ ngược không? Vì nó biết tiếng Do Thái đọc phải sang trái. Đặt con trỏ giữa các chữ — phím mũi tên trái/phải đảo ngược! Tiện khi gõ Do Thái. Chạy, nhìn output: ff fe e9 05 dc 05 d5 05 dd 05. Hai đầu "FF FE" là cách Unicode báo chuỗi gồm ký tự hai byte. Các byte sau là chữ Do Thái nhưng đảo: U+05E9 thành e9 05. Mở tệp trong trình soạn đơn giản — hiện đúng!

</template>
</Parallel>

<h2><span class="hh-en">C# can use byte arrays to move data around</span> <span class="hh-vi">C# dùng mảng byte để chuyển dữ liệu</span></h2>

<figure id="fig-09-057" data-figs="9.57">
  <img src="/figs-vi/ch09/fig-09-057.jpg" alt="Fig. 9.57" />
  <figcaption><strong>Fig. 9.57</strong> Figure from Chapter 9: Reading and writing files — C# can use byte arrays to move data around<br><strong>Hình 9.57</strong> Hình từ Chương 9: Đọc và Ghi tệp — C# dùng mảng byte để chuyển dữ liệu</figcaption>
</figure>

<Parallel>
<template #en>

Reversing the bytes in "Hello!!" only works because each of those characters is one byte long. Can you figure out why this won't work ?שלום for

</template>
<template #vi>

Đảo byte của "Hello!!" chỉ được vì mỗi chữ dài một byte. Tại sao không dùng được cho שלום? Bạn đoán ra không?

</template>
</Parallel>

<h2><span class="hh-en">Use a BinaryWriter to write binary data</span> <span class="hh-vi">Dùng BinaryWriter ghi dữ liệu nhị phân</span></h2>

<Parallel>
<template #en>

StreamWriter also encodes your data. It just specializes in text and text encoding.

You could encode all of your strings, chars, ints, and floats into byte arrays before writing them out to files, but that would get pretty tedious. That's why .NET gives you a very useful class called BinaryWriter that automatically encodes your data and writes it to a file. All you need to do is create a FileStream and pass it into the BinaryWriter's constructor. Then you can call its methods to write out your data. So let's create a new Console Application that uses BinaryWriter to write binary data to a file.

</template>
<template #vi>

StreamWriter cũng mã hóa dữ liệu, chuyên văn bản. / Bạn tự mã hóa chuỗi, char, int, float thành mảng byte trước khi ghi thì rất tẻ. Nên .NET có BinaryWriter tự mã hóa và ghi. Tạo FileStream truyền vào hàm khởi tạo BinaryWriter, gọi phương thức ghi. Tạo Console Application dùng BinaryWriter ghi nhị phân.

</template>
</Parallel>

<figure id="fig-09-058" data-figs="9.58">
  <img src="/figs-vi/ch09/fig-09-058.jpg" alt="Fig. 9.58" />
  <figcaption><strong>Fig. 9.58</strong> Figure from Chapter 9: Reading and writing files — Use a BinaryWriter to write binary data<br><strong>Hình 9.58</strong> Hình từ Chương 9: Đọc và Ghi tệp — Dùng BinaryWriter ghi dữ liệu nhị phân</figcaption>
</figure>

<Parallel>
<template #en>

Start by creating a Console Application and setting up some data to write to a file.

</template>
<template #vi>

Bắt đầu tạo Console Application và chuẩn bị dữ liệu ghi ra tệp.

</template>
</Parallel>

```
int intValue = 48769414; string stringValue = "Hello!"; byte[] byteArray = { 47, 129, 0, 116 }; float floatValue = 491.695F; char charValue = 'E';
```

<Parallel>
<template #en>

If you use File.Create(), it'll start a new file-if there's one there already, it'll blow it away and start a brand-new one. There's also the File. OpenWrite() method, which opens the existing one and starts overwriting it from the beginning.

- To use a BinaryWriter, first you need to open a new stream with File.Create(): 2
- using (FileStream output = File.Create("binarydata.dat"))
- Now just call its Write() method. Each time you do, it adds new bytes onto the end of the file that contain an encoded version of whatever data you passed it as a parameter. 3

</template>
<template #vi>

File.Create() bắt đầu tệp mới — có sẵn thì xóa làm lại. File.OpenWrite() mở tệp cũ và ghi đè từ đầu.

- Dùng BinaryWriter: mở luồng bằng File.Create(): 2
- using (FileStream output = File.Create("binarydata.dat"))
- Gọi Write(): mỗi lần thêm byte mới vào cuối tệp chứa dạng mã hóa của tham số. 3

</template>
</Parallel>

```
using (BinaryWriter writer = new BinaryWriter(output)) {
```

```
writer.Write(intValue); writer.Write(stringValue); writer.Write(byteArray); writer.Write(floatValue); writer.Write(charValue);
```

<Parallel>
<template #en>

Each Write() statement encodes one value into bytes, and then sends those bytes to the FileStream object. You can pass it any value type, and it'll encode it automatically.

The FileStream writes the bytes to the end of the file.

}

- Now use the same code you used before to read in the file you just wrote. 4

</template>
<template #vi>

Mỗi Write() mã hóa một giá trị thành byte rồi gửi tới FileStream. Truyền kiểu giá trị nào cũng tự mã hóa.

FileStream ghi byte vào cuối tệp.

}

- Dùng code cũ đọc lại tệp vừa ghi. 4

</template>
</Parallel>

<figure id="fig-09-059" data-figs="9.59">
  <img src="/figs-vi/ch09/fig-09-059.jpg" alt="Fig. 9.59" />
  <figcaption><strong>Fig. 9.59</strong> Figure from Chapter 9: Reading and writing files — Use a BinaryWriter to write binary data<br><strong>Hình 9.59</strong> Hình từ Chương 9: Đọc và Ghi tệp — Dùng BinaryWriter ghi dữ liệu nhị phân</figcaption>
</figure>

```
byte[] dataWritten = File.ReadAllBytes("binarydata.dat"); foreach (byte b in dataWritten) Console.Write("{0:x2} ", b); Console.WriteLine(" - {0} bytes", dataWritten.Length); Console.ReadKey();
```

<Parallel>
<template #en>

Here's a hint: strings can be different lengths, so the string has to start with a number to tell .NET how long it is. Also, you can look up the string and char Unicode values using Character Map.

Write down the output in the blanks below. Can you figure out what bytes correspond to each of the five Write() statements? Mark each group of bytes with the name of the variable.

\_\_ \_\_ \_\_ \_\_ \_\_ \_\_ \_\_ \_\_ \_\_ \_\_ \_\_ \_\_ \_\_ \_\_ \_\_ \_\_ \_\_ \_\_ \_\_ \_\_ - \_\_\_ bytes float and int values take up 4 bytes when you write them to a file. If you'd used long or double, then they'd take up 8 bytes each.

</template>
<template #vi>

Gợi ý: chuỗi độ dài thay đổi nên phải bắt đầu bằng số báo độ dài. Tra cứu giá trị Unicode của chuỗi, char bằng Character Map.

Điền output: đoán nhóm byte ứng với năm lệnh Write(), ghi tên biến vào mỗi nhóm.

____ ____ ____ ____ ____ ____ ____ ____ ____ ____ ____ ____ ____ ____ ____ ____ ____ ____ ____ ____ - ___ bytes float và int chiếm 4 byte khi ghi. long hay double chiếm 8 byte.

</template>
</Parallel>

<figure id="fig-09-060" data-figs="9.60">
  <img src="/figs-vi/ch09/fig-09-060.jpg" alt="Fig. 9.60" />
  <figcaption><strong>Fig. 9.60</strong> Figure from Chapter 9: Reading and writing files — Use a BinaryWriter to write binary data<br><strong>Hình 9.60</strong> Hình từ Chương 9: Đọc và Ghi tệp — Dùng BinaryWriter ghi dữ liệu nhị phân</figcaption>
</figure>

<h2><span class="hh-en">86 29 e8 02 06 48 65 6c 6c 6f 21 2f 81 00 74 f6 d8 f5 43 45 20 \_\_ \_\_ \_\_ \_\_ \_\_ \_\_ \_\_ \_\_ \_\_ \_\_ \_\_ \_\_ \_\_ \_\_ \_\_ \_\_ \_\_ \_\_ \_\_ \_\_ - \_\_\_ bytes</span> <span class="hh-vi">86 29 e8 02 06 48 65 6c 6c 6f 21 2f 81 00 74 f6 d8 f5 43 45 20 ____ ____ ____ ____ ____ ____ ____ ____ ____ ____ ____ ____ ____ ____ ____ ____ ____ ____ ____ ____ - ___ bytes</span></h2>

<Parallel>
<template #en>

intValue

</template>
<template #vi>

intValue

</template>
</Parallel>

<h2><span class="hh-en">stringValue</span> <span class="hh-vi">stringValue</span></h2>

<Parallel>
<template #en>

The first byte in the string is 6-that's the length of the string. You can use Character Map to look up each of the characters in "Hello!"-it starts with U+0048 and ends with U+0021.

</template>
<template #vi>

Byte đầu của chuỗi là 6 — độ dài "Hello!". Character Map tra từng chữ, bắt đầu U+0048 kết thúc U+0021.

</template>
</Parallel>

<h2><span class="hh-en">byteArray</span> <span class="hh-vi">byteArray</span></h2>

<h2><span class="hh-en">floatValue</span> <span class="hh-vi">floatValue</span></h2>

<Parallel>
<template #en>

If you use the Windows calculator to convert these bytes from hex to decimal, you can see that these are the numbers in byteArray.

</template>
<template #vi>

Đổi hex sang thập phân bằng máy tính Windows sẽ ra các số trong byteArray.

</template>
</Parallel>

<h2><span class="hh-en">Use BinaryReader to read the data back in</span> <span class="hh-vi">Dùng BinaryReader đọc dữ liệu lại</span></h2>

<Parallel>
<template #en>

The BinaryReader class works just like BinaryWriter. You create a stream, attach the BinaryReader object to it, and then call its methods. But the reader doesn't know what data's in the file! And it has no way of knowing. Your float value of 491.695F was encoded as d8 f5 43 45. But those same bytes are a perfectly valid int-1,140,185,334. So you'll need to tell the BinaryReader exactly what types to read from the file. Add the following code to your program, and have it read the data you just wrote.

1

- 2
- 3

If you're adding this code to the end of the program on the previous page, don't forget the other ReadKey() that waits for a keystroke. charValue char holds a Unicode character, and 'E' only takes one byte-it's encoded as U+0045.

</template>
<template #vi>

BinaryReader như BinaryWriter: tạo luồng, gắn BinaryReader, gọi phương thức. Nhưng reader không biết tệp chứa gì! Giá trị float 491.695F mã hóa thành d8 f5 43 45, mà cùng byte đó là int hợp lệ 1.140.185.334. Nên phải bảo BinaryReader đúng kiểu cần đọc. Thêm code đọc dữ liệu vừa ghi.

1

- 2
- 3

Nếu nối vào cuối chương trình trước, đừng quên ReadKey() chờ phím. charValue char chứa Unicode, 'E' chỉ một byte — U+0045.

</template>
</Parallel>

<Parallel>
<template #en>

Don't take our word for it. Replace the line that reads the float with a call to ReadInt32(). (You'll need to change the type of floatRead to int.) Then you can see for yourself what it reads from the file.

Start out by setting up the FileStream and BinaryReader objects:

</template>
<template #vi>

Đừng chỉ tin lời mình. Đổi dòng đọc float sang ReadInt32() (đổi floatRead thành int) để tự thấy nó đọc gì. / Bắt đầu thiết lập FileStream, BinaryReader:

</template>
</Parallel>

```
using (FileStream input = File.OpenRead("binarydata.dat")) using (BinaryReader reader = new BinaryReader(input)) {
```

<Parallel>
<template #en>

- You tell BinaryReader what type of data to read by calling its different methods. byte[] byteArrayRead = reader.ReadBytes(4); Each value type has its own method in any parameters, but ReadBytes() takes

</template>
<template #vi>

- Báo BinaryReader kiểu cần đọc qua phương thức. byte[] byteArrayRead = reader.ReadBytes(4); Mỗi kiểu giá trị có phương thức riêng, ReadBytes() nhận

</template>
</Parallel>

```
int intRead = reader.ReadInt32(); string stringRead = reader.ReadString(); float floatRead = reader.ReadSingle(); char charRead = reader.ReadChar();
```

<Parallel>
<template #en>

BinaryReader() that returns the data in the correct type. Most don't need one parameter that tells BinaryReader how many bytes to read.

You tell BinaryReader what type of data to read by calling its different methods.

</template>
<template #vi>

BinaryReader() trả đúng kiểu. Hầu hết không tham số, ReadBytes() nhận một tham số báo số byte cần đọc.

Báo kiểu bằng cách gọi phương thức tương ứng.

</template>
</Parallel>

```
Console.Write("int: {0} string: {1} bytes: ", intRead, stringRead); foreach (byte b in byteArrayRead) Console.Write("{0} ", b); Console.Write(" float: {0} char: {1} ", floatRead, charRead); } Console.ReadKey(); Here's the output that gets printed to the console: int: 48769414 string: Hello! bytes: 47 129 0 116 float: 491.695 char: E
```

<h2><span class="hh-en">You can read and write serialized files manually, too</span> <span class="hh-vi">Bạn cũng đọc ghi tệp tuần tự hóa bằng tay được</span></h2>

<Parallel>
<template #en>

Serialized files don't look so pretty when you open them up in Notepad. You'll find all the files you write in your project's bin\Debug folder-let's take a minute and get more acquainted with the inner workings of a serialized file.

There are some words in the file, but it's mostly unreadable.

</template>
<template #vi>

Tệp tuần tự hóa chẳng đẹp khi mở Notepad. Mọi tệp ghi nằm trong bin\Debug — cùng tìm hiểu bên trong.

Có vài chữ nhưng phần lớn không đọc được.

</template>
</Parallel>

<h2><span class="hh-en">Serialize two Card objects to different files.</span> <span class="hh-vi">Tuần tự hóa hai đối tượng Card ra hai tệp.</span></h2>

<figure id="fig-09-061" data-figs="9.61">
  <img src="/figs-vi/ch09/fig-09-061.jpg" alt="Fig. 9.61" />
  <figcaption><strong>Fig. 9.61</strong> Figure from Chapter 9: Reading and writing files — Serialize two Card objects to different files.<br><strong>Hình 9.61</strong> Hình từ Chương 9: Đọc và Ghi tệp — Tuần tự hóa hai đối tượng Card ra hai tệp.</figcaption>
</figure>

<Parallel>
<template #en>

Use the serialization code you've already written to serialize the Three of Clubs to three-c.dat and Six of Hearts to six-h.dat. Check to make sure that both files were written out and are now in a folder, and that they both have the same file size. Then open one of them in Notepad:

</template>
<template #vi>

Dùng code tuần tự hóa đã viết lưu Ba Bích (Three of Clubs) ra three-c.dat và Sáu Tim (Six of Hearts) ra six-h.dat. Kiểm tra cả hai nằm cùng thư mục, cùng kích thước. Mở một cái bằng Notepad:

</template>
</Parallel>

<figure id="fig-09-062" data-figs="9.62">
  <img src="/figs-vi/ch09/fig-09-062.jpg" alt="Fig. 9.62" />
  <figcaption><strong>Fig. 9.62</strong> Figure from Chapter 9: Reading and writing files — Serialize two Card objects to different files.<br><strong>Hình 9.62</strong> Hình từ Chương 9: Đọc và Ghi tệp — Tuần tự hóa hai đối tượng Card ra hai tệp.</figcaption>
</figure>

<h2><span class="hh-en">Write a loop to compare the two binary files. 2</span> <span class="hh-vi">Viết vòng lặp so sánh hai tệp nhị phân. 2</span></h2>

<Parallel>
<template #en>

We used the ReadByte() method to read the next byte from a stream-it returns an int that contains the value of that byte. We also used the stream's Length field to make sure we read the whole file.

</template>
<template #vi>

Dùng ReadByte() đọc byte kế từ luồng — trả int chứa giá trị byte. Dùng Length của luồng để đọc hết tệp.

</template>
</Parallel>

```
byte[] firstFile = File.ReadAllBytes("three-c.dat"); byte[] secondFile = File.ReadAllBytes("six-h.dat"); for (int i = 0; i < firstFile.Length; i++) if (firstFile[i] != secondFile[i]) Console.WriteLine("Byte #{0}: {1} versus {2}", i, firstFile[i], secondFile[i]);
```

<figure id="fig-09-063" data-figs="9.63">
  <img src="/figs-vi/ch09/fig-09-063.jpg" alt="Fig. 9.63" />
  <figcaption><strong>Fig. 9.63</strong> Figure from Chapter 9: Reading and writing files — Write a loop to compare the two binary files. 2<br><strong>Hình 9.63</strong> Hình từ Chương 9: Đọc và Ghi tệp — Viết vòng lặp so sánh hai tệp nhị phân. 2</figcaption>
</figure>

<figure id="fig-09-064" data-figs="9.64">
  <img src="/figs-vi/ch09/fig-09-064.jpg" alt="Fig. 9.64" />
  <figcaption><strong>Fig. 9.64</strong> Figure from Chapter 9: Reading and writing files — Write a loop to compare the two binary files. 2<br><strong>Hình 9.64</strong> Hình từ Chương 9: Đọc và Ghi tệp — Viết vòng lặp so sánh hai tệp nhị phân. 2</figcaption>
</figure>

<Parallel>
<template #en>

This loop examines the first byte from each of the files and compares them, then the second byte, then the third, etc. When it finds a difference, it writes a line to the console.

</template>
<template #vi>

Vòng lặp so byte đầu của hai tệp, rồi byte hai, ba... Gặp khác biệt thì in dòng ra console.

</template>
</Parallel>

<h2><span class="hh-en">When you write to a file, you don't always start from a clean slate!</span> <span class="hh-vi">Khi ghi tệp, không phải lúc nào cũng bắt đầu từ trang trắng!</span></h2>

<Parallel>
<template #en>

Be careful if you use File.OpenWrite(). It doesn't delete the file-it just starts overwriting the data starting at the beginning. That's why we've been using File.Create()-it creates a new file.

</template>
<template #vi>

Cẩn thận File.OpenWrite(): không xóa tệp, chỉ ghi đè từ đầu. Nên ta dùng File.Create() — tạo tệp mới.

</template>
</Parallel>

<figure id="fig-09-065" data-figs="9.65">
  <img src="/figs-vi/ch09/fig-09-065.jpg" alt="Fig. 9.65" />
  <figcaption><strong>Fig. 9.65</strong> Figure from Chapter 9: Reading and writing files — When you write to a file, you don't always start from a clean slate!<br><strong>Hình 9.65</strong> Hình từ Chương 9: Đọc và Ghi tệp — Khi ghi tệp, không phải lúc nào cũng bắt đầu từ trang trắng!</figcaption>
</figure>

<Parallel>
<template #en>

Don't forget the two using statements!

The two files are read into two different byte arrays, so they can be compared byte by byte. Since the same class was serialized to two different files, they'll be almost identical…but let's see just HOW identical they are.

</template>
<template #vi>

Đừng quên hai using! / Hai tệp đọc vào hai mảng byte khác nhau để so từng byte. Cùng lớp tuần tự hóa ra hai tệp nên gần như giống hệt… xem giống ĐẾN MỨC nào.

</template>
</Parallel>

<h2><span class="hh-en">Find where the files differ, and use that information to alter them</span> <span class="hh-vi">Tìm chỗ hai tệp khác nhau và dùng thông tin đó để sửa</span></h2>

<Parallel>
<template #en>

The loop you just wrote pinpoints exactly where the two serialized Card files differ. Since the only difference between the two objects were their Suit and Value fields, then that should be the only difference in their files, too. So if we find the bytes that hold the suit and value, we should be able to change them to make a new card with whatever suit and value we want!

</template>
<template #vi>

Vòng lặp chỉ đúng chỗ hai tệp Card khác nhau. Khác biệt duy nhất giữa hai đối tượng là Suit và Value, nên trong tệp cũng vậy. Tìm được byte chứa chất và điểm là đổi được thành bất kỳ lá nào!

</template>
</Parallel>

<h2><span class="hh-en">Take a look at the console output to see how the two files differ.</span> <span class="hh-vi">Xem console để thấy hai tệp khác nhau chỗ nào.</span></h2>

<Parallel>
<template #en>

The console should show that two bytes differ:

&lt;!-- formula-not-decoded --&gt; That should make a lot of sense! Go back to the Suits enum from the last chapter, and you'll find the value for Clubs is 1 and the value for Hearts is 3, so that's the first difference. And the second difference-six versus three-is pretty obviously the card's value. You might see different byte numbers, which isn't surprising: you might be using a different namespace, which would change the length of the file.

Remember how the namespace was included as part of the serialized file? If your namespace is longer or shorter, then the byte numbers will be different.

</template>
<template #vi>

Console hiện hai byte khác nhau:

&lt;!-- formula-not-decoded --&gt; Dễ hiểu! Nhìn lại enum Suits chương trước: Clubs = 1, Hearts = 3 → khác biệt đầu. Khác biệt hai — sáu với ba — rõ ràng là điểm lá bài. Số byte có thể khác nếu namespace khác làm đổi độ dài tệp.

Nhớ namespace nằm trong tệp tuần tự hóa? Namespace dài hơn hay ngắn hơn thì chỉ số byte đổi.

</template>
</Parallel>

<Parallel>
<template #en>

If you found different byte numbers in step #3, substitute them in here.

Hmm, if byte #307 in the serialized file represents the suit, then we should be able to change the suit of the card by reading that file in, changing that one byte, and writing it out again. (Remember, your own serialized file might store the suit at a different location.)

</template>
<template #vi>

Nếu tìm số byte khác ở bước #3, thay vào đây.

Hmm, nếu byte #307 trong tệp là chất, ta đổi chất bằng đọc tệp, sửa một byte, ghi lại. (Tệp của bạn có thể lưu chất ở chỗ khác.)

</template>
</Parallel>

<figure id="fig-09-066" data-figs="9.66">
  <img src="/figs-vi/ch09/fig-09-066.jpg" alt="Fig. 9.66" />
  <figcaption><strong>Fig. 9.66</strong> Figure from Chapter 9: Reading and writing files — Take a look at the console output to see how the two files differ.<br><strong>Hình 9.66</strong> Hình từ Chương 9: Đọc và Ghi tệp — Xem console để thấy hai tệp khác nhau chỗ nào.</figcaption>
</figure>

<h2><span class="hh-en">Write code to manually create a new file that contains the King of Spades.</span> <span class="hh-vi">Viết code tự tạo tệp mới chứa Át Bích (King of Spades).</span></h2>

<Parallel>
<template #en>

We'll take one of the arrays that we read, alter it to contain a new card, and write it back out.

</template>
<template #vi>

Ta lấy một mảng đã đọc, sửa thành lá mới, ghi lại.

</template>
</Parallel>

```
firstFile[307] = (byte)Suits.Spades; firstFile[364] = (byte)Values.King; File.Delete("king-s.dat"); File.WriteAllBytes("king-s.dat", firstFile);
```

<Parallel>
<template #en>

Now deserialize the card from king-s.dat and see if it's the King of Spades!

Now that you know which bytes contain the suit and value, you can change just those bytes in the array before it gets written out to king-s.dat.

</template>
<template #vi>

Giờ giải tuần tự hóa từ king-s.dat xem có phải King of Spades không! / Biết byte nào chứa chất, điểm rồi, chỉ sửa mấy byte đó trước khi ghi ra king-s.dat.

</template>
</Parallel>

<h2><span class="hh-en">Working with binary files can be tricky</span> <span class="hh-vi">Làm việc với tệp nhị phân có thể khó</span></h2>

<Parallel>
<template #en>

What do you do if you have a file and you aren't quite sure what's inside it? You don't know what application created it, and you need to know something about it-but when you open it in Notepad, it looks like a bunch of garbage. What if you've exhausted all your other options, and really need to just look inside? Looking at that picture, it's pretty clear that Notepad just isn't the right tool. Here's the serialized card, opened up in

</template>
<template #vi>

Có tệp mà không biết bên trong gì? Không biết chương trình nào tạo, cần biết đôi nét, mở Notepad thành rác. Hết cách mà vẫn phải nhìn vào? Nhìn ảnh thì rõ Notepad không phải công cụ phù hợp. Lá bài tuần tự hóa mở bằng

</template>
</Parallel>

<figure id="fig-09-067" data-figs="9.67">
  <img src="/figs-vi/ch09/fig-09-067.jpg" alt="Fig. 9.67" />
  <figcaption><strong>Fig. 9.67</strong> Figure from Chapter 9: Reading and writing files — Working with binary files can be tricky<br><strong>Hình 9.67</strong> Hình từ Chương 9: Đọc và Ghi tệp — Làm việc với tệp nhị phân có thể khó</figcaption>
</figure>

<Parallel>
<template #en>

There's another option-it's a format called a hex dump, and it's a pretty standard way to look at binary data. It's definitely more informative than looking at the file in Notepad. Hexadecimal-or "hex"-is a convenient way to display bytes in a file. Every byte takes 2 characters to display in hex, so you can see a lot of data in a really small space, and in a format that makes it easy to spot patterns. Also, it's useful to display binary data in rows that are 8, 16, or 32 bytes long because most binary data tends to break down in chunks of 4, 8, 16, or 32…like all the types in C#. For example, an int takes up 4 bytes, and is 4 bytes long when serialized on disk. Here's what that same file looks like as a hex dump, using one of any number of free hex dump programs available for Windows:

</template>
<template #vi>

Có lựa chọn khác: hex dump — cách chuẩn xem dữ liệu nhị phân, giàu thông tin hơn Notepad. Hex (thập lục phân) hiển thị byte tiện lợi: mỗi byte 2 ký tự, nhẹ gọn dễ nhận mẫu. Nên hiện theo hàng 8, 16 hay 32 byte vì dữ liệu nhị phân thường chia khối 4, 8, 16, 32… như kiểu C#. int chiếm 4 byte, trên đĩa cũng 4 byte. Đây là tệp ấy dạng hex dump bằng một trong nhiều phần mềm miễn phí trên Windows:

</template>
</Parallel>

<figure id="fig-09-068" data-figs="9.68">
  <img src="/figs-vi/ch09/fig-09-068.jpg" alt="Fig. 9.68" />
  <figcaption><strong>Fig. 9.68</strong> Figure from Chapter 9: Reading and writing files — Working with binary files can be tricky<br><strong>Hình 9.68</strong> Hình từ Chương 9: Đọc và Ghi tệp — Làm việc với tệp nhị phân có thể khó</figcaption>
</figure>

<h2><span class="hh-en">Use file streams to build a hex dumper</span> <span class="hh-vi">Dùng luồng tệp xây công cụ hex dump</span></h2>

<Parallel>
<template #en>

A hex dump is a hexadecimal view of the contents of a file, and it's a really common way for programmers to take a deep look at a file's internal structure. Most operating systems ship with a built-in hex dump utility. Unfortunately, Windows doesn't. So let's build one!

</template>
<template #vi>

Hex dump là nhìn nội dung tệp dưới dạng hex, cách rất phổ biến để lập trình viên soi cấu trúc bên trong. Hầu hết hệ điều hành có sẵn công cụ, tiếc Windows không. Nên tự xây một cái!

</template>
</Parallel>

<h2><span class="hh-en">How to make a hex dump</span> <span class="hh-vi">Cách tạo hex dump</span></h2>

```
Start with some familiar text: We the People of the United States, in Order to form a more perfect Union... Here's what a hex dump of that text would look like: Again, you can immediately see the numeric value of each byte in the file. We'll add the number at the beginning of each line by using the offset of the first byte in the line. 0000: 57 65 20 74 68 65 20 50 -- 65 6f 70 6c 65 20 6f 66 We the People of 0010: 20 74 68 65 20 55 6e 69 -- 74 65 64 20 53 74 61 74 the United Stat 0020: 65 73 2c 20 69 6e 20 4f -- 72 64 65 72 20 74 6f 20 es, in Order to 0030: 66 6f 72 6d 20 61 20 6d -- 6f 72 65 20 70 65 72 66 form a more perf 0040: 65 63 74 20 55 6e 69 6f -- 6e 2e 2e 2e ect Union...
```

<Parallel>
<template #en>

Each of those numbers-57, 65, 6F-is the value of one byte in the file. The reason some of the "numbers" have letter values is that they're hexadecimal (or hex). That's just another way of writing a number. Instead of using 10 digits from 0 to 9, it uses 16 digits from 0 to 9 plus the letters A through F.

Each line in our hex dump represents 16 characters in the input that was used to generate it. In our dump, the first four characters are the offset in the file-the first line starts at character 0, the next at character 16 (or hex 10), then character 32 (hex 20), etc. (Other hex dumps look slightly different, but this one will do for us.)

</template>
<template #vi>

Mỗi số 57, 65, 6F là giá trị một byte. Một số "số" có chữ vì dạng hex: dùng 16 ký tự 0–9 + A–F thay vì 10.

Mỗi dòng dump đại diện 16 ký tự đầu vào. Bốn ký tự đầu là offset: dòng đầu ở 0, kế 16 (hex 10), rồi 32 (hex 20)... (Dump khác hơi khác, cái này đủ dùng.)

</template>
</Parallel>

<h2><span class="hh-en">Working with hex</span> <span class="hh-vi">Làm việc với hex</span></h2>

<Parallel>
<template #en>

You can put hex numbers directly into your program-just add the characters 0x (a zero followed by an x) in front of the number:

</template>
<template #vi>

Gõ số hex trực tiếp vào code: thêm 0x (số không + x) trước số:

</template>
</Parallel>

```
int j = 0x20; MessageBox.Show("The value is " + j);
```

<Parallel>
<template #en>

When you use the + operator to concatenate a number into a string, it gets converted to decimal. You can use the static String. Format() method to convert your number to a hex-formatted string instead:

</template>
<template #vi>

Dùng + nối số vào chuỗi sẽ đổi sang thập phân. Dùng String.Format() static để đổi sang chuỗi hex:

</template>
</Parallel>

<figure id="fig-09-069" data-figs="9.69">
  <img src="/figs-vi/ch09/fig-09-069.jpg" alt="Fig. 9.69" />
  <figcaption><strong>Fig. 9.69</strong> Figure from Chapter 9: Reading and writing files — Working with hex<br><strong>Hình 9.69</strong> Hình từ Chương 9: Đọc và Ghi tệp — Làm việc với hex</figcaption>
</figure>

```
string h = String.Format("{0:x2}", j);
```

<Parallel>
<template #en>

And we'll need to replace the garbage characters with periods.

String.Format() uses parameters just like Console.WriteLine(), so you don't need to learn anything new to use it.

</template>
<template #vi>

Rồi thay ký tự rác bằng dấu chấm. / String.Format() nhận tham số như Console.WriteLine(), không cần học gì mới.

</template>
</Parallel>

<h2><span class="hh-en">StreamReader and StreamWriter will do just fine (for now)</span> <span class="hh-vi">StreamReader và StreamWriter đủ dùng (tạm thời)</span></h2>

<Parallel>
<template #en>

Our hex dumper will write its dump out to a file, and since it's just writing text a StreamWriter will do just fine. But we can also take advantage of the ReadBlock() method in StreamReader. It reads a block of characers into a char array-you specify the number of characters you want to read, and it'll either read that many characters or, if there are fewer than that many left in the file, it'll read the rest of the file. Since we're displaying 16 characters per line, we'll read blocks of 16 characters.

So add one more button to your program-add this hex dumper to it. Change the first two lines so that they point to real files on your hard drive. Start with a serialized Card file. Then see if you can modify it to use the Open and Save As dialog boxes.

</template>
<template #vi>

Hex dumper ghi ra tệp, chỉ là chữ nên StreamWriter đủ. Ta cũng tận dụng ReadBlock() của StreamReader: đọc một khối ký tự vào mảng char, bạn chỉ số lượng, nó đọc đúng hoặc phần còn lại nếu ít hơn. Vì hiện 16 ký tự/dòng, đọc khối 16.

Thêm nút nữa — hex dumper vào. Đổi hai dòng đầu trỏ tới tệp thật trên ổ. Bắt đầu tệp Card tuần tự hóa. Rồi sửa dùng hộp thoại Open, Save As.

</template>
</Parallel>

<Parallel>
<template #en>

The reason the method's called ReadBlock() is that when you call it, it "blocks" (which means it keeps executing and doesn't return to your program) until it's either read all the characters you asked for or run out of data to read.

</template>
<template #vi>

Tên ReadBlock() vì khi gọi, nó "chặn" (tiếp tục chạy, không trả về chương trình) tới khi đọc đủ số ký tự yêu cầu hoặc hết dữ liệu.

</template>
</Parallel>

```
using (StreamReader reader = new StreamReader(@"c:\files\inputFile.txt")) using (StreamWriter writer = new StreamWriter(@"c:\files\outputFile.txt", false)) { int position = 0; while (!reader.EndOfStream) { char[] buffer = new char[16]; int charactersRead = reader.ReadBlock(buffer, 0, 16); writer.Write("{0}: ", String.Format("{0:x4}", position)); position += charactersRead; for (int i = 0; i < 16; i++) { if (i < charactersRead) { string hex = String.Format("{0:x2}", (byte)buffer[i]); writer.Write(hex + " "); } else writer.Write(" "); if (i == 7) { writer.Write("-- "); } if (buffer[i] < 32 || buffer[i] > 250) { buffer[i] = '.'; } } string bufferContents = new string(buffer); writer.WriteLine(" " + bufferContents.Substring(0, charactersRead)); } } You can convert a char[] array to a string by passing it to the overloaded constructor for string. Every string has a Substring method that returns a piece of the string. In this case, it returns the first charactersRead characters starting at the beginning (position 0). (Look back at the top of the loop to see where charactersRead is set-the ReadBlock() method returns the number The static String.Format method converts numbers to strings. "{0:x4}" tells Format() to print the second parameter-in this case, position-as a fourcharacter hex number. A StreamReader's EndOfStream property returns false if there are characters still left to read in the file. This ReadBlock() call reads up to 16 characters into a char array. This loop goes through the characters and prints each of them to a line in the output. Some characters with a value under 32 don't print, so we'll replace all of them with a period.
```

<Parallel>
<template #en>

of characters that it read into the array.)

</template>
<template #vi>

số ký tự đã đọc vào mảng.)

</template>
</Parallel>

<h2><span class="hh-en">Use Stream.Read() to read bytes from a stream</span> <span class="hh-vi">Dùng Stream.Read() đọc byte từ luồng</span></h2>

<figure id="fig-09-070" data-figs="9.70">
  <img src="/figs-vi/ch09/fig-09-070.jpg" alt="Fig. 9.70" />
  <figcaption><strong>Fig. 9.70</strong> Figure from Chapter 9: Reading and writing files — Use Stream.Read() to read bytes from a stream<br><strong>Hình 9.70</strong> Hình từ Chương 9: Đọc và Ghi tệp — Dùng Stream.Read() đọc byte từ luồng</figcaption>
</figure>

<Parallel>
<template #en>

The hex dumper works just fine for text files. But there's a problem. Try using File.WriteAllBytes() to write an array of bytes with values over 127 to a file and then run it through your dumper. Uh oh-they're all read in as "fd"! That's because StreamReader is built to read text files, which only contain bytes with values under 128. So let's do this right-by reading the bytes directly from the stream using the Stream.Read() method. And as a bonus, we'll build it just like a real hex dump utility: we'll make it take a filename as a command-line argument.

Create a new Console Application and call it HexDumper. The code for the program is on the facing page. Here's what it will look like when you run the program:

</template>
<template #vi>

Hex dumper chạy tốt với tệp văn bản. Nhưng có vấn đề: thử File.WriteAllBytes() ghi mảng byte có giá trị >127 rồi dump — toàn thành "fd"! Vì StreamReader đọc tệp văn bản chỉ chứa byte <128. Nên làm đúng: đọc byte trực tiếp bằng Stream.Read(). Bonus: xây như công cụ thật — nhận tên tệp làm tham số dòng lệnh.

Tạo Console Application tên HexDumper. Code ở trang đối diện. Khi chạy:

</template>
</Parallel>

<Parallel>
<template #en>

If you run HexDumper without any arguments, it returns an error message and exits with an error code.

It also exits with an error if you pass it the name of a file that doesn't exist.

If args.Length is not array to different strings.

</template>
<template #vi>

Chạy HexDumper không tham số báo lỗi, thoát với mã lỗi. / Truyền tên tệp không tồn tại cũng thoát lỗi. / Nếu args.Length không... mảng sang chuỗi khác.

</template>
</Parallel>

<figure id="fig-09-071" data-figs="9.71">
  <img src="/figs-vi/ch09/fig-09-071.jpg" alt="Fig. 9.71" />
  <figcaption><strong>Fig. 9.71</strong> Figure from Chapter 9: Reading and writing files — Use Stream.Read() to read bytes from a stream<br><strong>Hình 9.71</strong> Hình từ Chương 9: Đọc và Ghi tệp — Dùng Stream.Read() đọc byte từ luồng</figcaption>
</figure>

```
reading and writing files static void Main(string[] args) { if (args.Length != 1) { Console.Error.WriteLine("usage: HexDumper file-to-dump"); System.Environment.Exit(1); } if (!File.Exists(args[0])) { Console.Error.WriteLine("File does not exist: {0}", args[0]); System.Environment.Exit(2); } using (Stream input = File.OpenRead(args[0])) { int position = 0; byte[] buffer = new byte[16]; while (position < input.Length) { int charactersRead = input.Read(buffer, 0, buffer.Length); if (charactersRead > 0) { Console.Write("{0}: ", String.Format("{0:x4}", position)); position += charactersRead; for (int i = 0; i < 16; i++) { if (i < charactersRead) { string hex = String.Format("{0:x2}", (byte)buffer[i]); Console.Write(hex + " "); } else Console.Write(" "); if (i == 7) Console.Write("-- "); if (buffer[i] < 32 || buffer[i] > 250) { buffer[i] = (byte)'.'; } } string bufferContents = Encoding.UTF8.GetString(buffer); Console.WriteLine(" " + bufferContents); } } } } Command-line arguments will be passed using the args parameter. equal to 1, then either zero or more than one argument was passed on the command line. Let's make sure that a valid file was passed. If it doesn't exist, print a different error message and return a different exit code. This Exit() method quits the program. If you pass it an int, it will return that error code (which is useful when you're writing command scripts and batch files). We don't need a StreamReader because we're reading bytes directly from the stream. This part of the program is exactly the same, except the buffer contains bytes and not characters (but String.Format() does the right thing in either case). Use the Stream.Read() method to read bytes directly into a buffer. Notice how this time the buffer is a byte array. That makes sense-we're reading bytes, not characters from a text file. Notice how we're using Console. Error.WriteLine() here. This is an easy way to convert a byte array to a string. It's part of Encoding.UTF8 (or another Unicode encoding, or ASCII, or another encoding) because different encodings can map the same byte If you use Start Without Debugging (Ctrl-F5) from the Debug menu to run a Console App, you'll get a convenient pause and a "Press any key to continue..." prompt after the program exits.
```

<Parallel>
<template #en>

Q: Why didn't I have to use the Close() method to close the file after I used File.ReadAllText() and File.WriteAllText()?

A: The File class has several very useful static methods that automatically open up a file, read or write data, and then close it automatically. In addition to the ReadAllText() and WriteAllText() methods, there are ReadAllBytes() and WriteAllBytes(), which work with byte arrays, and ReadAllLines() and WriteAllLines(), which read and write string arrays, where each string in the array is a separate line in the file. All of these methods automatically open and close the streams, so you can do your whole file operation in a single statement.

Q: If the FileStream has methods for reading and writing, why do I ever need to use StreamReader and StreamWriter?

</template>
<template #vi>

Hỏi: Sao không cần Close() sau File.ReadAllText() và WriteAllText()?

Đ: Lớp File có nhiều static tự mở tệp, đọc/ghi rồi tự đóng. Ngoài ReadAllText/WriteAllText còn ReadAllBytes/WriteAllBytes cho mảng byte, ReadAllLines/WriteAllLines cho mảng chuỗi (mỗi chuỗi một dòng). Tự mở đóng hết, làm cả thao tác trong một lệnh.

Hỏi: FileStream đã có đọc ghi, sao cần StreamReader/Writer?

</template>
</Parallel>

<Parallel>
<template #en>

A: The FileStream class is really useful for reading and writing bytes to binary files. Its methods for reading and writing operate with bytes and byte arrays. But a lot of programs work exclusively with text fileslike the first version of the Excuse Generator, which only wrote strings out to files. That's where the StreamReader and StreamWriter come in really handy. They have methods that are built specifically for reading and writing lines of text. Without them, if you wanted to read a line of text in from a file, you'd have to first read a byte array and then write a loop to search through that array for a linebreak-so it's easy to see how they make your life easier.

</template>
<template #vi>

Đ: FileStream đọc ghi byte vào tệp nhị phân, thao tác với byte và mảng byte. Nhưng nhiều chương trình chỉ làm việc với văn bản — như Excuse Generator đầu tiên chỉ ghi chuỗi. StreamReader/Writer có phương thức chuyên đọc ghi dòng chữ. Thiếu chúng, muốn đọc một dòng phải đọc mảng byte rồi viết vòng tìm ký tự xuống dòng — dễ thấy tiện hơn nhiều.

</template>
</Parallel>

<h2><span class="hh-en">Q: When should I use File, and when should I use FileInfo?</span> <span class="hh-vi">Hỏi: Khi nào dùng File, khi nào dùng FileInfo?</span></h2>

<Parallel>
<template #en>

A: The main difference between the File and FileInfo classes is that the methods in File are static, so you don't need to create an instance of them. On the other hand, FileInfo requires that you instantiate it with a filename. In some cases, that would be more cumbersome, like if you only need to perform a single file operation (like just deleting or moving one file). On the other hand, if you need to do many file operations to the same file, then it's more efficient to use FileInfo, because you only need to pass it the filename once. You should decide which one to use based on the particular situation you encounter. In other words, if you're doing one file operation, use File. If you're doing a lot of file operations in a row, use FileInfo.

</template>
<template #vi>

Đ: Khác chính: phương thức File là static, không cần instance; FileInfo bắt khởi tạo với tên tệp. Có lúc File tiện hơn (chỉ xóa hay dời một tệp). Ngược lại làm nhiều thao tác trên cùng tệp thì FileInfo hiệu quả hơn, chỉ truyền tên một lần. Quyết định theo tình huống: một thao tác dùng File, nhiều thao tác liên tiếp dùng FileInfo.

</template>
</Parallel>

<Parallel>
<template #en>

Q: Back up a minute. Why was "Eureka!" written out with one byte per character, but when I wrote out the Hebrew letters they took up two bytes? And what was that "FF FE" thing at the beginning of the bytes?

A: What you're seeing is the difference between two closely related Unicode encodings. Plain English letters, numbers, normal punctuation marks, and some standard characters (like curly brackets, ampersands, and other things you see on your keyboard) all have very low Unicode numbers-between 0 and 127. (If you've used ASCII before, they're the same as the ASCII characters.) If a file only contains those Unicode characters with low numbers, it just prints out their bytes.

Things get a little more complicated when you add higher-numbered Unicode characters into the mix. One byte can only hold a number between 0 and 255. But two bytes in a row can store numbers between 0 and 65,536-which, in hex, is FFFF. The file needs to be able to tell whatever program opens it up that it's going to contain these higher-numbered characters. So it puts a special reserved byte sequence at the beginning of the file: FF FE. That's called the byte order mark. As soon as a program sees that, it knows that all of the characters are encoded with two bytes each. (So an E is encoded as 00 45-with leading zeroes.)

</template>
<template #vi>

Hỏi: Khoan — sao "Eureka!" ghi một byte/chữ, còn chữ Do Thái hai byte? Và "FF FE" đầu byte là gì?

Đ: Đó là khác biệt giữa hai mã Unicode liên quan. Chữ Anh, số, dấu câu thường, ký hiệu bàn phím đều có số Unicode thấp (0–127; nếu dùng ASCII thì giống ASCII). Tệp chỉ chứa mấy ký tự số thấp thì ghi thẳng byte.

Phức tạp khi thêm ký tự số cao. Một byte chỉ 0–255, hai byte liên tiếp 0–65.536 (hex FFFF). Tệp phải báo cho chương trình mở biết có ký tự số cao, nên đặt chuỗi byte đặc biệt đầu tệp: FF FE — gọi là byte order mark (BOM). Thấy BOM là biết mọi ký tự mã hóa hai byte (E thành 00 45, có số 0 đầu).

</template>
</Parallel>

<h2><span class="hh-en">Q: Why is it called a byte order mark?</span> <span class="hh-vi">Hỏi: Sao gọi là byte order mark?</span></h2>

<figure id="fig-09-072" data-figs="9.72">
  <img src="/figs-vi/ch09/fig-09-072.jpg" alt="Fig. 9.72" />
  <figcaption><strong>Fig. 9.72</strong> Figure from Chapter 9: Reading and writing files — Q: Why is it called a byte order mark?<br><strong>Hình 9.72</strong> Hình từ Chương 9: Đọc và Ghi tệp — Hỏi: Sao gọi là byte order mark?</figcaption>
</figure>

<Parallel>
<template #en>

A: Remember how your bytes were reversed? Shin's Unicode value of U+05E9 was written to the file as E9 05. That's called "little endian." Go back to the code that wrote out those bytes and change the third parameter to WriteAllText(): Encoding.BigEndianUnicode. That tells it to write the data out in "big endian," which doesn't flip the bytes around.You'll see the bytes come out as "05 E9" this time. You'll also see a different byte order mark: FE FF. And your simple text editor is smart enough to read both of them!

If you're writing a string that only has Unicode characters with low numbers, it writes one byte per character. But if it's got high-numbered characters, they'll be written using two or more bytes each.

</template>
<template #vi>

Đ: Nhớ byte bị đảo không? Shin U+05E9 ghi thành E9 05 — gọi là "little endian". Sửa tham số thứ ba của WriteAllText(): Encoding.BigEndianUnicode để ghi "big endian", không đảo. Lần này ra "05 E9", kèm BOM khác: FE FF. Trình soạn đơn giản đọc được cả hai!

Chuỗi chỉ có ký tự Unicode số thấp ghi một byte/chữ; có ký tự số cao thì mỗi cái hai byte trở lên.

</template>
</Parallel>

<Parallel>
<template #en>

The encoding is called UTF-8, which .NET uses by default. You can tell File.WriteAllText() to use a different encoding by passing it a different encoding value. You can learn more about Unicode encodings at http://unicode.org.

</template>
<template #vi>

Mã hóa gọi là UTF-8, .NET dùng mặc định. Truyền giá trị Encoding khác cho WriteAllText() để đổi. Tìm hiểu thêm tại http://unicode.org.

</template>
</Parallel>

<figure id="fig-09-073" data-figs="9.73">
  <img src="/figs-vi/ch09/fig-09-073.jpg" alt="Fig. 9.73" />
  <figcaption><strong>Fig. 9.73</strong> Figure from Chapter 9: Reading and writing files — Q: Why is it called a byte order mark?<br><strong>Hình 9.73</strong> Hình từ Chương 9: Đọc và Ghi tệp — Hỏi: Sao gọi là byte order mark?</figcaption>
</figure>

<Parallel>
<template #en>

Change Brian's Excuse Manager so it uses binary files with serialized Excuse objects instead of text files.

- Make the Excuse class serializable. Mark the Excuse class with the [Serializable] attribute to make it serializable. Also, you'll need to add the using line: using System.Runtime.Serialization.Formatters.Binary; 1
- Change the Excuse.Save() method to serialize the excuse. When the Save() method writes a file out to the folder, instead of using StreamWriter to write the file out, have it open a file and serialize itself out. You'll need to figure out how the current class can deserialize itself. 2

Hint: What keyword can you use inside of a class that returns a reference to itself?

- Change the Excuse.OpenFile() method to deserialize an excuse. You'll need to create a temporary Excuse object to deserialize from the file, and then copy its fields into the current class. 3
- Now just change the form so it uses a new file extension. There's just one very small change you need to make to the form. Since we're no longer working with text files, we shouldn't use the .txt extension anymore. Change the dialog boxes, default filenames, and directory search code so that they work with *.excuse files instead. 4

</template>
<template #vi>

Đổi Excuse Manager của Brian dùng tệp nhị phân chứa đối tượng Excuse tuần tự hóa thay vì tệp văn bản.

- Làm Excuse serializable: thêm [Serializable], thêm using System.Runtime.Serialization.Formatters.Binary; 1
- Đổi Excuse.Save() để tuần tự hóa: thay StreamWriter bằng mở tệp và tự tuần tự hóa. Tự tìm cách giải tuần tự hóa chính nó. 2

Gợi ý: từ khóa nào trong lớp trả tham chiếu tới chính nó?

- Đổi Excuse.OpenFile() giải tuần tự hóa: tạo đối tượng Excuse tạm giải từ tệp rồi chép trường sang lớp hiện tại. 3
- Đổi phần mở rộng trên form: bỏ .txt, đổi hộp thoại, tên tệp mặc định, mã tìm thư mục sang *.excuse. 4

</template>
</Parallel>

<figure id="fig-09-074" data-figs="9.74">
  <img src="/figs-vi/ch09/fig-09-074.jpg" alt="Fig. 9.74" />
  <figcaption><strong>Fig. 9.74</strong> Figure from Chapter 9: Reading and writing files — Q: Why is it called a byte order mark?<br><strong>Hình 9.74</strong> Hình từ Chương 9: Đọc và Ghi tệp — Hỏi: Sao gọi là byte order mark?</figcaption>
</figure>

<Parallel>
<template #en>

Wow, that took just a few small changes to the code! All the code for saving and opening excuses was inside the Excuse class. I just had to change the class-I barely had to touch the form at all. It's like the form doesn't even care how the class saves its data. It just passes in the filename and knows everything will get saved properly.

</template>
<template #vi>

Wow, chỉ vài sửa nhỏ! Toàn bộ code lưu/mở nằm trong Excuse, mình chỉ đổi lớp, gần như không đụng form. Form chẳng quan tâm lớp lưu thế nào, chỉ truyền tên tệp và biết mọi thứ sẽ ổn.

</template>
</Parallel>

<h2><span class="hh-en">That's right! Your code was very easy to change because the class was well encapsulated.</span> <span class="hh-vi">Đúng vậy! Code dễ đổi vì lớp được đóng gói tốt.</span></h2>

<Parallel>
<template #en>

When you've got a class that hides its internal operations from the rest of the program and only exposes the behavior that needs to be exposed, it's called a well-encapsulated class. In the Excuse Manager program, the form doesn't have any information about how excuses are saved to files. It just passes a filename into the excuse class, and the class takes care of the rest. That makes it very easy to make big changes to how your class works with files. The better you encapsulate your classes, the easier they are to alter later on.

Remember how encapsulation was one of the four core OOP principles? Here's an example of how using those principles makes your programs better.

</template>
<template #vi>

Lớp giấu thao tác nội bộ, chỉ lộ hành vi cần thiết gọi là lớp đóng gói tốt. Trong Excuse Manager, form không biếtExcuse lưu vào tệp ra sao, chỉ đưa tên tệp, lớp lo rest. Nhờ vậy đổi lớn cách làm việc với tệp rất dễ. Đóng gói càng tốt, sửa về sau càng dễ.

Nhớ đóng gói là một trong bốn nguyên lý OOP? Đây là ví dụ nguyên lý ấy làm chương trình tốt hơn.

</template>
</Parallel>

<figure id="fig-09-075" data-figs="9.75">
  <img src="/figs-vi/ch09/fig-09-075.jpg" alt="Fig. 9.75" />
  <figcaption><strong>Fig. 9.75</strong> Figure from Chapter 9: Reading and writing files — That's right! Your code was very easy to change because the class was well encapsulated.<br><strong>Hình 9.75</strong> Hình từ Chương 9: Đọc và Ghi tệp — Đúng vậy! Code dễ đổi vì lớp được đóng gói tốt.</figcaption>
</figure>

<Parallel>
<template #en>

Change Brian's Excuse Manager so it uses binary files with serialized Excuse objects instead of text files.

You only need to change these three statements in the form: two in the Save button's Click event, and one in the Open button's-they just change the dialogs to use the .excuse extension, and set the default save filename.

</template>
<template #vi>

ĐổiExcuse Manager dùng tệp nhị phân chứa Excuse tuần tự hóa. / Chỉ đổi ba lệnh trên form: hai trong Click của Save, một của Open — đổi hộp thoại sang .excuse và tên lưu mặc định.

</template>
</Parallel>

```
private void save_Click(object sender, EventArgs e) { // existing code saveFileDialog1.Filter = "Excuse files (*.excuse)|*.excuse|All files (*.*)|*.*"; saveFileDialog1.FileName = description.Text + ".excuse"; // existing code } private void open_Click(object sender, EventArgs e) { // existing code openFileDialog1.Filter = "Excuse files (*.excuse)|*.excuse|All files (*.*)|*.*"; // existing code } [Serializable] class Excuse { public string Description { get; set; } public string Results { get; set; } public DateTime LastUsed { get; set; } public string ExcusePath { get; set; } public Excuse() { ExcusePath = ""; } public Excuse(string excusePath) { OpenFile(excusePath); } public Excuse(Random random, string folder) { string[] fileNames = Directory.GetFiles(folder, "*.excuse"); OpenFile(fileNames[random.Next(fileNames.Length)]); } private void OpenFile(string excusePath) { this.ExcusePath = excusePath; BinaryFormatter formatter = new BinaryFormatter(); Excuse tempExcuse; using (Stream input = File.OpenRead(excusePath)) { tempExcuse = (Excuse)formatter.Deserialize(input); } Description = tempExcuse.Description; Results = tempExcuse.Results; LastUsed = tempExcuse.LastUsed; } public void Save(string fileName) { BinaryFormatter formatter = new BinaryFormatter(); using (Stream output = File.OpenWrite(fileName)) { formatter.Serialize(output, this); } } } We pass in "this" because we want this class to be serialized. The only change to the form is to have it change the file extension it passes to the Excuse class. The constructor for loading random excuses needs to look for the ".excuse" extension instead of "*.txt" files. Standard save and open dialog boxes do the trick here. Here's the entire Excuse class. You'll need using System.IO; and using System.Runtime. Serialization.Formatters. Binary;in the Excuse class.
```

<h2><span class="hh-en">Across</span> <span class="hh-vi">Ngang</span></h2>

<Parallel>
<template #en>

- Across 6. The method in the File class that checks whether or 6. The method in the File class that checks whether or not a specific file is on the drive
- not a specific file is on the drive 9. This statement indicates the end of a case inside a switch statement 9. This statement indicates the end of a case inside a switch statement

10. The abstract class that FileStream inherits from 10. The abstract class that FileStream inherits from 11. A nonvisual control that lets you pop up the standard Windows "Save As" dialog box 15. How you write numbers in base-16 11. A nonvisual control that lets you pop up the standard Windows Save As dialog box 16. If you don't call this method, your stream could be 15. How you write numbers in base-16 17. The StreamReader method that reads data into a char[] array 16. If you don't call this method, your stream could be locked open so other methods or programs can't open it locked open so other methods or programs can't open it

</template>
<template #vi>

- Ngang 6. Phương thức trong File kiểm tra tệp có trên đĩa không 9. Lệnh báo kết thúc một case trong switch

10. Lớp trừu tượng FileStream kế thừa 11. Điều khiển phi trực quan bật hộp "Save As" chuẩn 15. Cách viết số cơ 16 16. Không gọi phương thức này, luồng bị khóa không chương trình khác mở được 17. Phương thức StreamReader đọc vào mảng char[]

</template>
</Parallel>

<Parallel>
<template #en>

18. An encoding system that assigns a uniue number to each character 17. The StreamReader method that reads data into a char[] array 18. An encoding system that assigns a unique number to each character 19. Use this statement to indicate which statements should be executed 3. when the value being tested in a switch statement does not match

any of the cases

</template>
<template #vi>

18. Hệ mã hóa gán số duy nhất cho mỗi ký tự / 19. Dùng lệnh này chỉ định câu lệnh chạy khi giá trị switch không khớp case nào / 3.

</template>
</Parallel>

<figure id="fig-09-076" data-figs="9.76">
  <img src="/figs-vi/ch09/fig-09-076.jpg" alt="Fig. 9.76" />
  <figcaption><strong>Fig. 9.76</strong> Figure from Chapter 9: Reading and writing files — Across<br><strong>Hình 9.76</strong> Hình từ Chương 9: Đọc và Ghi tệp — Ngang</figcaption>
</figure>

<figure id="fig-09-077" data-figs="9.77">
  <img src="/figs-vi/ch09/fig-09-077.jpg" alt="Fig. 9.77" />
  <figcaption><strong>Fig. 9.77</strong> Figure from Chapter 9: Reading and writing files — Across<br><strong>Hình 9.77</strong> Hình từ Chương 9: Đọc và Ghi tệp — Ngang</figcaption>
</figure>

<h2><span class="hh-en">Down Down</span> <span class="hh-vi">Dọc Dọc</span></h2>

<Parallel>
<template #en>

1. This class has a method that writes any value type 1. This class has a method that writes a type to a file 2. to a file 2. The static method in the Array class that turns an 2. The static method in the Array class that turns an array backward 3. array backwards 3. The event handler that gets run whenever someone 3. The event handler that gets run whenever someone modifies the data in an input control 4. modifies the data in an input control 4. This class has many static methods that let you 4. This class has many static methods that let you manipulate folders 5. manipulate folders 5. Using this OOP principle makes it a lot easier to maintain your code 5. Using this OOP principle makes it a lot easier to maintain your code 7. If you don't use this attribute to indicate that a class 7. If you don't use this attribute to indicate that a class can be written to a stream, BinaryFormatter will generate an error 7. can be written to a stream, BinaryFormatter will generate an error 8. This BinaryFormatter method reads an object from 8. This BinaryFormatter method reads an object from a stream

</template>
<template #vi>

1. Lớp có phương thức ghi kiểu giá trị bất kỳ ra tệp 2. Phương thức static trong Array đảo ngược mảng 3. Handler chạy khi ai sửa dữ liệu trong điều khiển nhập 4. Lớp có nhiều static thao tác thư mục 5. Nguyên lý OOP giúp bảo trì code dễ hơn 7. Thiếu attribute này BinaryFormatter báo lỗi khi ghi lớp ra luồng 8. Phương thức BinaryFormatter đọc đối tượng từ luồng

</template>
</Parallel>

<Parallel>
<template #en>

8. a stream 12. \n and \r are examples of this kind of sequence 12. \n and \r are examples of this kind of sequence 13. This class lets you perform all the operations in the File class for a specific file 14. This method sends text to a stream followed by a line break

</template>
<template #vi>

8. a stream 12. \n và \r là ví dụ chuỗi thoát loại nào 13. Lớp làm mọi việc của File cho một tệp cụ thể 14. Phương thức gửi chữ ra luồng kèm xuống dòng

</template>
</Parallel>

<figure id="fig-09-078" data-figs="9.78">
  <img src="/figs-vi/ch09/fig-09-078.jpg" alt="Fig. 9.78" />
  <figcaption><strong>Fig. 9.78</strong> Figure from Chapter 9: Reading and writing files — Down Down<br><strong>Hình 9.78</strong> Hình từ Chương 9: Đọc và Ghi tệp — Dọc Dọc</figcaption>
</figure>

<Parallel>
<template #en>

Filecross solution

Across 6. The method in the File class that checks whether or not a specific file is on the drive [exists]

9. This statement indicates the end of a case inside a switch statement [break]

10. The abstract class that FileStream inherits from [stream]

11. A nonvisual control that lets you pop up the standard Windows "Save As" dialog box [savefiledialog]

15. How you write numbers in base-16 [hexadecimal]

16. If you don't call this method, your stream could be locked open so other methods or programs can't open it [close]

17. The StreamReader method that reads data into a char[] array [readblock]

Down 1. This class has a method that writes any value type to a file [binarywriter]

2. The static method in the Array class that turns an array backwards [reverse]

3. The event handler that gets run whenever someone modifies the data in an input control [changed]

4. This class has many static methods that let you manipulate folders [directory]

</template>
<template #vi>

Đáp án Filecross / Ngang 6. Phương thức File kiểm tra tệp có trên đĩa [exists] / 9. Lệnh kết thúc case trong switch [break] / 10. Lớp trừu tượng FileStream kế thừa [stream] / 11. Điều khiển phi trực quan bật "Save As" [savefiledialog] / 15. Cách viết số cơ 16 [hexadecimal] / 16. Không gọi thì luồng bị khóa [close] / 17. StreamReader đọc vào char[] [readblock] / Dọc 1. Lớp ghi kiểu giá trị ra tệp [binarywriter] / 2. Array đảo mảng [reverse] / 3. Handler khi sửa dữ liệu nhập [changed] / 4. Lớp thao tác thư mục [directory]

</template>
</Parallel>

<figure id="fig-09-079" data-figs="9.79">
  <img src="/figs-vi/ch09/fig-09-079.jpg" alt="Fig. 9.79" />
  <figcaption><strong>Fig. 9.79</strong> Figure from Chapter 9: Reading and writing files — Down Down<br><strong>Hình 9.79</strong> Hình từ Chương 9: Đọc và Ghi tệp — Dọc Dọc</figcaption>
</figure>

<Parallel>
<template #en>

5. Using this OOP principle makes it a lot easier to maintain your code [encapsulation]

7. If you don't use this attribute to indicate that a class can be written to a stream, BinaryFormatter will generate an error [serializable]

8. This BinaryFormatter method reads an object from a stream [deserialize]

Name:

Date:

</template>
<template #vi>

5. Nguyên lý OOP dễ bảo trì [encapsulation] / 7. Attribute cho phép ghi ra luồng [serializable] / 8. BinaryFormatter đọc đối tượng [deserialize] / Name: / Date:

</template>
</Parallel>
