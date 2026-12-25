---
title: "Appendix: Leftovers"
description: "Phụ lục: Những điều còn bỏ ngỏ"
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Dự án thưởng: Xây dựng ứng dụng Windows Phone</span><span class=\"nav-en\">Bonus Project: Build a Windows Phone app</span></span>"
  link: "/ch17/bonus-windows-phone-app"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chỉ mục</span><span class=\"nav-en\">Index</span></span>"
  link: "/ch18/book-index"
---

<h1><span class="hh-en">Appendix: Leftovers</span> <span class="hh-vi">Phụ lục: Những điều còn bỏ ngỏ</span></h1>

<h2><span class="hh-en">The fun's just beginning!</span> <span class="hh-vi">Vui mới chỉ bắt đầu!</span></h2>

<Parallel>
<template #en>

We've shown you a lot of great tools to build some really powerful software with C#. But there's no way that we could include every single tool, technology, or technique in this book-there just aren't enough pages. We had to make some really tough choices about what to include and what to leave out. Here are some of the topics that didn't make the cut. But even though we couldn't get to them, we still think that they're important and useful, and we wanted to give you a small head start with them.

</template>
<template #vi>

Chúng tôi đã chỉ nhiều công cụ tuyệt để xây phần mềm mạnh với C#. Nhưng không thể nhét mọi công cụ, công nghệ, kỹ thuật vào một cuốn — không đủ trang. Phải chọn rất khó khăn cái nào đưa, cái nào bỏ. Đây là vài chủ đề không kịp đưa. Dù không trình bày được, chúng tôi vẫn thấy quan trọng, hữu ích và muốn cho bạn khởi đầu nhỏ.

</template>
</Parallel>

<h2><span class="hh-en">#1. There's so much more to Windows Store</span> <span class="hh-vi">#1. Windows Store còn nhiều hơn thế</span></h2>

<Parallel>
<template #en>

Looking to learn more about programming Windows Store apps? Microsoft has some fantastic resources to help you learn. The first step is downloading the Windows 8 Camp Training Kit, which has presentations, samples, links to really useful resources, and most importantly, a set of hands-on labs that teach you about everything from capturing data from a device's camera to adding live tiles and push notifications to your apps. You can download the installer for the Windows 8 Camp Training Kit here:

</template>
<template #vi>

Muốn học thêm lập trình ứng dụng Windows Store? Microsoft có tài nguyên tuyệt. Bước đầu tải Windows 8 Camp Training Kit gồm bài thuyết trình, mẫu, link hữu ích, quan trọng nhất là loạt lab thực hành từ chụp ảnh camera tới live tile, push notification. Tải tại:

</template>
</Parallel>

<h2><span class="hh-en">http://www.microsoft.com/en-us/download/details.aspx?id=29854</span> <span class="hh-vi">http://www.microsoft.com/en-us/download/details.aspx?id=29854</span></h2>

<Parallel>
<template #en>

Once you install it, you'll get a set of web pages, media files, and presentations, as well as documentation and source code for the hands-on labs. It's a great next step for continuing to get C# concepts into your brain.

</template>
<template #vi>

Cài xong bạn có trang web, tệp media, bài thuyết trình, tài liệu và mã nguồn lab. Bước tiếp theo tuyệt để đưa khái niệm C# vào đầu.

</template>
</Parallel>

<figure id="fig-18-001" data-figs="18.1">
  <img src="/figs-vi/ch18/fig-18-001.jpg" alt="Fig. 18.1" />
  <figcaption><strong>Fig. 18.1</strong> Figure from Appendix: Leftovers — http://www.microsoft.com/en-us/download/details.aspx?id=29854<br><strong>Hình 18.1</strong> Hình từ Phụ lục: Những điều còn bỏ ngỏ — http://www.microsoft.com/en-us/download/details.aspx?id=29854</figcaption>
</figure>

<figure id="fig-18-002" data-figs="18.2">
  <img src="/figs-vi/ch18/fig-18-002.jpg" alt="Fig. 18.2" />
  <figcaption><strong>Fig. 18.2</strong> Figure from Appendix: Leftovers — http://www.microsoft.com/en-us/download/details.aspx?id=29854<br><strong>Hình 18.2</strong> Hình từ Phụ lục: Những điều còn bỏ ngỏ — http://www.microsoft.com/en-us/download/details.aspx?id=29854</figcaption>
</figure>

<h2><span class="hh-en">#2. The Basics</span> <span class="hh-vi">#2. Những kiến thức cơ bản</span></h2>

<Parallel>
<template #en>

We wish we could give this material the same kind of thorough treatment we were able to provide throughout the book, but we just didn't have enough pages to do it! But we still want to give you a good starting point and a place to go for more information.

Before we get started, here's a Guy class that we'll be using throughout this appendix. Take a look at how it's commented. Notice how the class, its methods, and its properties are all commented with triple-slash (///) comments? Those are called XML comments, and the IDE will help you add them. Just type "///" right before a class, method, property, or field declaration (and a few other places, too), and the IDE will fill in the skeleton of the XML comment for it. Then later, when you go to use the property, method, etc., the IDE will display information from the XML comments in its IntelliSense window.

</template>
<template #vi>

Ước gì trình bày phần này kỹ như sách, nhưng không đủ trang! Vẫn muốn cho điểm khởi đầu và nguồn tìm hiểu thêm.

Trước khi bắt đầu, đây là lớp Guy dùng xuyên phụ lục. Nhìn cách chú thích: lớp, phương thức, thuộc tính đều dùng /// (XML comments), IDE giúp thêm. Gõ /// ngay trước khai báo lớp, phương thức, thuộc tính, trường, IDE điền khung; sau khi dùng, IntelliSense hiện thông tin từ đó.

</template>
</Parallel>

```
/// <summary> /// A guy with a name, age and a wallet full of bucks /// </summary> class Guy { /* * Notice how Name and Age are properties with backing fields that are * marked readonly. That means those backing fields can only be set when * the object is initialized (in their declarations or in the constructor). */ /// <summary> /// Read-only backing field for the Name property /// </summary> private readonly string name; /// <summary> /// The name of the guy /// </summary> public string Name { get { return name; } } /// <summary> /// Read-only backing field for the Age property /// </summary> private readonly int age; /// <summary> /// The guy's age /// </summary> public int Age { get { return age; } } /* * Cash is not readonly because it might change during the life of the Guy. */ /// <summary> /// The number of bucks the guy has /// </summary> public int Cash { get; private set; } The XML comment for a class consists of a <summary> block. Notice how it starts with <summary> and ends with </summary>. Marking a field readonly is a useful tool for encapsulation, because it means that field can never be changed once the object is instantiated. You'll learn about the readonly keyword in Chapter 16, but we want to make sure you know what you're looking at in case you flip to this earlier in the book.
```

<Parallel>
<template #en>

}

</template>
<template #vi>

}

</template>
</Parallel>

<h2><span class="hh-en">leftovers</span> <span class="hh-vi">còn bỏ ngỏ</span></h2>

```
/// <summary> /// The constructor sets the name, age and cash /// </summary> /// <param name="name">The name of the guy</param> /// <param name="age">The guy's age</param> /// <param name="cash">The amount of cash the guy starts with</param> public Guy(string name, int age, int cash) { this.name = name; this.age = age; Cash = cash; } public override string ToString() { return String.Format("{0} is {1} years old and has {2} bucks", Name, Age, Cash); } /// <summary> /// Give cash from my wallet /// </summary> /// <param name="amount">The amount of cash to give</param> /// <returns>The amount of cash I gave, or 0 if I don't have enough cash</returns> public int GiveCash(int amount) { if (amount <= Cash && amount > 0) { Cash -= amount; return amount; } else { return 0; } } /// <summary> /// Receive some cash into my wallet /// </summary> /// <param name="amount">Amount to receive</param> /// <returns>The amount of cash received, or 0 if no cash was received</returns> public int ReceiveCash(int amount) { if (amount > 0) { if (amount > 0) { Cash += amount; return amount; } Console.WriteLine("{0} says: {1} isn't an amount I'll take", Name, amount); } return 0; } When the IDE adds the skeleton for a constructor or another method, it adds <param> tags for each of the parameters. Here's where we're overriding ToString(). This is covered in Chapter 8.
```

<h2><span class="hh-en">…more basics…</span> <span class="hh-vi">…thêm cơ bản…</span></h2>

<Parallel>
<template #en>

It's easy to get overwhelmed when learning any computer language, and C# is no exception. That's why we concentrated on the parts of the language that, in our experience, are most common for novice and intermediate developers. But there's some basic C# and .NET syntax that's really useful, but are a lot easier to approach at your own speed once you're used to things. Here's a console application that demonstrates some of it.

</template>
<template #vi>

Học ngôn ngữ nào cũng dễ choáng, C# không ngoại lệ. Nên tập trung phần phổ biến nhất cho người mới, trung cấp. Vẫn có cú pháp C#, .NET rất hữu ích, dễ tiếp cận hơn theo tốc độ riêng khi quen rồi. Đây là console app minh họa vài thứ.

</template>
</Parallel>

```
static void Main(string[] args) { // We'll use these Guy and Random instances throughout this example. Guy bob = new Guy("Bob", 43, 100); Guy joe = new Guy("Joe", 41, 100); Random random = new Random(); A really good way to get a handle on this is to debug through it and use watches to see what's happening. As you go through the
```

```
/* * Here are two useful keywords that you can use with loops. The "continue" keyword * tells the loop to jump to the next iteration of a loop, and the "break" keyword * tells the loop to end immediately. * * The break, continue, throw, and return statements are called "jump statements" * because they cause your program to jump to another place in the code when they're * executed. (You learned about break with switch/case statements in Chapter 8, and * the throw statement in Chapter 10.) There's one more jump statement, goto, which * jumps to a label. (You'll recognize these labels as having very similar syntax * to what you use in a case statement.) * * You could easily write this next loop without continue and break. That's a good * example of how C# lets you do the same thing many different ways. That's why you * don't need break, continue, or any of these other keywords or operators to write * any of the programs in this book. * * The break statement is also used with "case", which you can see in Chapter 8. */ while (true) { int amountToGive = random.Next(20); // The continue keyword jumps to the next iteration of a loop // Use the continue keyword to only give Joe amounts over 10 bucks if (amountToGive < 10) continue; // The break keyword terminates a loop early if (joe.ReceiveCash(bob.GiveCash(amountToGive)) == 0) break; Console.WriteLine("Bob gave Joe {0} bucks, Joe has {1} bucks, Bob has {2} bucks", amountToGive, joe.Cash, bob.Cash); } Console.WriteLine("Bob's left with {0} bucks", bob.Cash); book, try experimenting with some of these concepts. The continue statement causes the program to jump over the rest of the iteration and back to the top of the loop. The break statement causes the loop to end, and the program to move to the Console. WriteLine() statement. A lot of people say that jump statements are bad practice. There are typically other ways that you can achieve the same results. But it's useful to know how they work in case you run across them.
```

```
afterLoop:
```

```
// The ?: conditional operator is an if/then/else collapsed into a single expression // [boolean test] ? [statement to execute if true] : [statement to execute if false] Console.WriteLine("Bob {0} more cash than Joe", bob.Cash > joe.Cash ? "has" : "does not have"); // The ?? null coalescing operator checks if a value is null, and either returns // that value if it's not null, or the value you specify if it is // [value to test] ?? [value to return if it's null] bob = null; Console.WriteLine("Result of ?? is '{0}'", bob ?? joe); // Here's a loop that uses goto statements and labels. It's rare to see them, but // they can be useful with nested loops. (The break statement only breaks out of // the innermost loop) for (int i = 0; i < 10; i++) { for (int j = 0; j < 3; j++) { if (i > 3) goto afterLoop; Console.WriteLine("i = {0}, j = {1}", i, j); } } // When you use the = operator to make an assignment, it returns a value that you // can turn around and use in an assignment or an if statement int a; int b = (a = 3 * 5); Console.WriteLine("a = {0}; b = {1};", a, b); // When you put the ++ operator before a variable, it increments the variable // first, and then executes the rest of the statement. a = ++b * 10; Console.WriteLine("a = {0}; b = {1};", a, b); // Putting it after the variable executes the statement first and then increments a = b++ * 10; Console.WriteLine("a = {0}; b = {1};", a, b); /* * When you use && and || to do logical tests, they "short-circuit" -- which means * that as soon as the test fails, they stop executing. When (A || B) is being * evaluated, if A is true then (A || B) will always be true no matter what B is. * And when (A && B) is being evaluated, then if A is false then (A && B) will always * be false no matter what B is. In both of those cases, B will never get executed * because the operator doesn't need its value in order to come up with a return value. */ int x = 0; int y = 10; int z = 20; Since bob is null, the ?? operator returns joe instead. A label is a string of letters, numbers, or underscores, followed by a colon. The goto statement causes execution to jump directly to a label. This statement first sets a to 3 * 5, and then sets b to the result. ++b means that b is incremented first, and a is set to b * 10. b++ means that first a is set to b * 10, and then b is incremented. We'll use these values in the code on the next page! When you use /* and */ to add comments, you don't have to add a * at the beginning of each line,
```

<Parallel>
<template #en>

but it makes them easier to read.

Using the logical "or" and "and" operators' short-circuiting statement. This is the same as saying "only execute (y / x == 4)

</template>
<template #vi>

nhưng dễ đọc hơn. / Dùng rút gọn (short-circuit) của toán tử logic "or", "and". Tương đương "chỉ chạy (y / x == 4)"

</template>
</Parallel>

```
even more basics // y / x will throw a DivideByZeroException because x is 0. But since (y < z) is true, // the || operator knows it will be true without ever having to execute the other // statement, so it short-circuits and never executes (y / x == 4) if ((y < z) || (y / x == 4)) Console.WriteLine("this line printed because || short-circuited"); // Since (y > z) is false, the && operator knows it will return false without // executing the other statement, so it short-circuits and doesn't throw the exception if ((y > z) && (y / x == 4)) Console.WriteLine("this line will never print because && short-circuited"); /* * A lot of us think of 1's and 0's when we think of programming, and manipulating * those 1's and 0's is what logic operators are all about. */ // Use Convert.ToString() and Convert.ToInt32() to convert a number to or from a // string of 1's and 0's in its binary form. The second argument specifies that you're // converting to base 2. string binaryValue = Convert.ToString(217, 2); int intValue = Convert.ToInt32(binaryValue, 2); Console.WriteLine("Binary {0} is integer {1}", binaryValue, intValue); // The &, |, ^, and ~ operators are logical AND, OR, XOR, and bitwise complement int val1 = Convert.ToInt32("100000001", 2); int val2 = Convert.ToInt32("001010100", 2); int or = val1 | val2; int and = val1 & val2; int xor = val1 ^ val2; int not = ~val1; // Print the values -- and use the String.PadLeft() method to add leading 0's Console.WriteLine("val1: {0}", Convert.ToString(val1, 2)); Console.WriteLine("val2: {0}", Convert.ToString(val2, 2).PadLeft(9, '0')); Console.WriteLine(" or: {0}", Convert.ToString(or, 2).PadLeft(9, '0')); Console.WriteLine(" and: {0}", Convert.ToString(and, 2).PadLeft(9, '0')); Console.WriteLine(" xor: {0}", Convert.ToString(xor, 2).PadLeft(9, '0')); Console.WriteLine(" not: {0}", Convert.ToString(not, 2).PadLeft(9, '0')); // Notice what the ~ operator returned: 11111111111111111111111011111110 // It's the 32-bit complement of val1: 00000000000000000000000100000001 // The logical operators are operating on int, which is a 32-bit integer. This will make a lot more sense when you run the program and look at the output. Remember, you don't need to type in all of this code-you can download it all from the Head First Labs website! http://www.headfirstlabs.com/books/hfcsharp Convert.ToString() returns a String object, and we're calling the PadLeft() method on that object to pad the result out with zeroes. properties is another way you can effectively write an if/else if (y < z) is true. The logical operators &, |, and ^ are built-in on all the integral numeric types, all enums, and bool. The only difference between & and && (and | and ||) on bool is that these don't short-circuit. ~ is logical negation on integral numeric types and enums, which, in a way, is an analog to ! for bool.
```

<Parallel>
<template #en>

}

</template>
<template #vi>

}

</template>
</Parallel>

```
// The << and >> operators shift bits left and right. And you can combine any // logical operator with =, so >>= or &= is just like += or *=. int bits = Convert.ToInt32("11", 2); for (int i = 0; i < 5; i++) { bits <<= 2; Console.WriteLine(Convert.ToString(bits, 2).PadLeft(12, '0')); } for (int i = 0; i < 5; i++) { bits >>= 2; Console.WriteLine(Convert.ToString(bits, 2).PadLeft(12, '0')); } // You can instantiate a new object and call a method on it without // using a variable to refer to it. Console.WriteLine(new Guy("Harry", 47, 376).ToString()); // We've used the + operator for string concatenation throughout the book, and that // works just fine. However, a lot of people avoid using + in loops that will have // to execute many times over time, because each time + executes it creates an extra // object on the heap that will need to be garbage collected later. That's why .NET // has a class called StringBuilder, which is great for efficiently creating and // concatenating strings together. Its Append() method adds a string onto the end, // AppendFormat() appends a formatted string (using {0} and {1} just like // String.Format() and Console.WriteLine() do), and AppendLine() adds a string // with a line break at the end. To get the final concatenated string, call // its ToString() method. StringBuilder stringBuilder = new StringBuilder("Hi "); stringBuilder.Append("there, "); stringBuilder.AppendFormat("{0} year old guy named {1}. ", joe.Age, joe.Name); stringBuilder.AppendLine("Nice weather we're having."); Console.WriteLine(stringBuilder.ToString()); Console.ReadKey(); /* * This is a good start, but it's by no means complete. Luckily, Microsoft gives you * a reference that has a complete list of all of the C# operators, keywords, and * other features of the language. Take a look through it -- and if you're just getting * started with C#, don't worry if it seems a little difficult to understand. MSDN * is a great source of information, but it's meant to be a reference, not a learning * or teaching guide. * * C# Programmer Reference: http://msdn.microsoft.com/en-us/library/618ayhy6.aspx * C# Operators: http://msdn.microsoft.com/en-us/library/6a71f45d.aspx * C# Keywords: http://msdn.microsoft.com/en-us/library/x53a06bb.aspx */ This doesn't have anything to do with logic, it's just something useful that you see reasonably often. One thing to note here: in this particular example, StringBuilder performs worse than +, because + will pre-compute the length of the string and figure out exactly how much memory to allocate. You typically use StringBuilder when you don't know in advance the number of concatenations you want to perform.
```

<h2><span class="hh-en">#3. Namespaces and assemblies</span> <span class="hh-vi">#3. Namespace và Assembly</span></h2>

<Parallel>
<template #en>

We made the decision to focus this book on the really practical stuff you need to know in order to build and run applications. Throughout every chapter, you create your projects in Visual Studio and run them in the debugger. We showed you where your compiled code ended up in an executable, and how to publish that executable so that other people can install it on their machines. That's enough to get you through every exercise in this book, but it's worth taking a step back and looking a little closer at what it is that you're building.

When you compile your C# program, you're creating an assembly. An assembly is a file that contains the compiled code. There are two kinds of assemblies. Executables (occasionally called "process assemblies") have the EXE file extension. All of the programs you write in this book are compiled as executables. Those are the assemblies that you can execute (you know, EXE files you can double-click and run). There are also library assemblies, which have the DLL file extension. They contain classes that you can use in your programs, and, as you'll see shortly, namespaces play a big role in how you use them.

</template>
<template #vi>

Sách tập trung thực tế để xây, chạy ứng dụng. Mỗi chương tạo project trong Visual Studio, chạy debugger, xem code biên dịch thành exe, publish để người khác cài. Đủ làm bài, nhưng nên lùi lại nhìn kỹ đang xây cái gì.

Biên dịch C# tạo assembly — tệp chứa code biên dịch. Hai loại: executable (đôi khi "process assembly") đuôi EXE, mọi chương trình trong sách đều exe có thể chạy. Còn library assembly đuôi DLL chứa lớp dùng trong chương trình; namespace đóng vai trò lớn khi dùng.

Bắt đầu bằng tạo class library rồi chương trình dùng nó. Mở VS2012 Desktop tạo Class Library Headfirst.Csharp.Leftover3. Xóa Class.cs thêm Guy.cs:

Cũng tạo được class library trong VS for Windows 8. Ở đây dùng Desktop vì mọi Framework assembly đã referenced, cửa sổ "Add Reference" trống.

</template>
</Parallel>

<Parallel>
<template #en>

You can get a handle on the basics of assemblies by first creating a class library, and then building a program that uses it. Start by opening Visual Studio 2012 for Desktop and creating a new Class Library project called Headfirst. Csharp.Leftover3. When the library is first created, it contains the file Class.cs. Delete that file and add a new class called Guy.cs. Open up the new Guy.cs file:

You can also create class libraries in Visual Studio for Windows 8. We asked you to create this project in the Desktop edition because all of the Framework assemblies are already referenced, so the "Add Reference" window that we show on the facing page will be empty.

</template>
<template #vi>

Thấy Visual Studio đặt namespace trùng tên class library không? Rất chuẩn. / Điền Guy từ leftover #2 (dùng ngay sau). Thêm HiThereWriter, LineWriter. HiThereWriter:

</template>
</Parallel>

```
namespace Headfirst.Csharp.Leftover3 { class Guy { } }
```

<Parallel>
<template #en>

Notice how Visual Studio made the namespace match your class library name? That's a very standard pattern.

Go ahead and fill in the Guy class with the code from leftover #2-we'll use it in a minute. Next, add two more classes called HiThereWriter and LineWriter. Here's the code for HiThereWriter:

</template>
<template #vi>

LineWriter (cùng namespace Headfirst.Csharp.Leftover3): / Đặt tên Headfirst.Csharp.Leftover3 vì cách đặt assembly phổ biến. Xem: http://msdn.microsoft.com/en-us/library/ms229048.aspx

</template>
</Parallel>

```
namespace Headfirst.Csharp.Leftover3 { public static class HiThereWriter { public static void HiThere(string name) { MessageBox.Show("Hi there! My name is " + name); } } }
```

<Parallel>
<template #en>

And here's the code for LineWriter (it's also in the Headfirst.Csharp.Leftover3 namespace):

We named the class library Headfirst.Csharp.Leftover3 because that's a pretty standard way of naming assemblies. Read more about assembly naming here: http://msdn.microsoft.com/en-us/ library/ms229048.aspx

</template>
<template #vi>

Thử biên dịch gặp lỗi: / Desktop dễ sửa: thêm using System.Windows.Forms; đầu lớp.

Vẫn lỗi! Và lạ: gõ tới "using System.Win" IntelliSense ngừng gợi ý vì dự án chưa reference assembly System.Windows.Forms.

Vào Solution Explorer mở References, chuột phải "Add Reference…":

</template>
</Parallel>

```
internal static class LineWriter { public static void WriteALine(string message) { Console.WriteLine(message); } }
```

<Parallel>
<template #en>

Now try to compile your program. You'll get an error:

OK, no problem-we know how to fix this in a Desktop app. Add a line to the top of your class: using System.Windows.Forms;

Wait, it still doesn't compile! And something's weird here. When you typed in that line, did you notice that when you got as far as "using System.Win" the IntelliSense window stopped giving you suggestions? That's because your project hasn't referenced the System.Windows.Forms assembly.

Let's fix this by referencing the correct assembly. Go to the Solution Explorer and expand the "References" folder in your project. Right-click on it and choose "Add Reference…"; a window should pop up:

</template>
<template #vi>

Tab .NET gõ "System.Windows.Forms", chọn OK. Giờ xuất hiện dưới References, biên dịch được! / Cửa sổ Add References đọc registry key, không GAC: http://support.microsoft.com/kb/306149

</template>
</Parallel>

<figure id="fig-18-003" data-figs="18.3">
  <img src="/figs-vi/ch18/fig-18-003.jpg" alt="Fig. 18.3" />
  <figcaption><strong>Fig. 18.3</strong> Figure from Appendix: Leftovers — #3. Namespaces and assemblies<br><strong>Hình 18.3</strong> Hình từ Phụ lục: Những điều còn bỏ ngỏ — #3. Namespace và Assembly</figcaption>
</figure>

<figure id="fig-18-004" data-figs="18.4">
  <img src="/figs-vi/ch18/fig-18-004.jpg" alt="Fig. 18.4" />
  <figcaption><strong>Fig. 18.4</strong> Figure from Appendix: Leftovers — #3. Namespaces and assemblies<br><strong>Hình 18.4</strong> Hình từ Phụ lục: Những điều còn bỏ ngỏ — #3. Namespace và Assembly</figcaption>
</figure>

<Parallel>
<template #en>

On the .NET tab, start typing "System.Windows.Forms"-it should jump down to that assembly. Make sure it's highlighted and click OK. Now System.Windows.Forms should show up under the References folder in the Solution Explorer-and your program compiles!

The "Add References" window figures out which assemblies to display by checking a registry key, not the GAC. For more info: http://support.microsoft.com/kb/306149

</template>
<template #vi>

Nhìn kỹ khai báo LineWriter, HiThereWriter:

Có công cụ sửa truy cập: HiThereWriter public, LineWriter internal. Chương trình console sau chỉ truy cập trực tiếp lớp public của thư viện (gián tiếp thì được qua phương thức gọi, trả instance implementing public interface). / Về Guy:

</template>
</Parallel>

<h2><span class="hh-en">…so what did I just do?</span> <span class="hh-vi">…vậy mình vừa làm gì thế?</span></h2>

<Parallel>
<template #en>

Take a close look at the declarations for LineWriter and HiThereWriter:

</template>
<template #vi>

Không công cụ sửa nên mặc định internal. Muốn lộ Guy cho assembly khác, đổi public:

</template>
</Parallel>

```
public class HiThereWriter internal static class LineWriter
```

<Parallel>
<template #en>

There are access modifiers on the class declarations: HiThereWriter is declared with the public access modifier, and LineWriter is declared with the internal one. In a minute, you'll write a console application that references this class library. A program can only directly access another class library's public classes-although they can be accessed indirectly, like when one method calls another or returns an instance of an internal object that implements a public interface.

Now go back to your Guy class and look at its declaration:

</template>
<template #vi>

Giờ thử chạy debugger gặp lỗi:

</template>
</Parallel>

```
class Guy
```

<Parallel>
<template #en>

Since there's no access modifier, it defaults to internal. We'll want to expose Guy to other assemblies that reference this one, so change the declaration to be public:

</template>
<template #vi>

Hợp lý: class library không có điểm vào, chỉ tập lớp cho chương trình khác dùng. Thêm exe dùng các lớp ấy để debugger có thứ chạy. VS cho nhiều project trong một solution: chuột phải Solution → Add >> New Project… thêm Console Application MyProgram.

Chuột phải References dưới MyProgram → Add reference… → Projects chọn class library, tick. Thêm using Headfirst.Csharp.Leftover3; đầu Program.cs:

</template>
</Parallel>

```
public class Guy
```

<Parallel>
<template #en>

Next, try running your program in the debugger. You'll see this error:

</template>
<template #vi>

Viết chương trình: gõ Guy. xem IntelliSense hiện đủ namespace, chứng tỏ dùng lớp từ assembly kia. Hoàn thiện:

</template>
</Parallel>

<figure id="fig-18-005" data-figs="18.5">
  <img src="/figs-vi/ch18/fig-18-005.jpg" alt="Fig. 18.5" />
  <figcaption><strong>Fig. 18.5</strong> Figure from Appendix: Leftovers — …so what did I just do?<br><strong>Hình 18.5</strong> Hình từ Phụ lục: Những điều còn bỏ ngỏ — …vậy mình vừa làm gì thế?</figcaption>
</figure>

<Parallel>
<template #en>

That makes sense when you think about it, because a class library doesn't have an entry point. It's just a bunch of classes that other programs can use. So let's add an executable program that uses those classes-that way the debugger has something to run. Visual Studio has a really useful feature that we'll take advantage of next: it can load multiple projects into a single solution. Right-click on the Solution in the Solution Explorer and choose Add &gt;&gt; New Project… to bring up the usual Add Project window. Add a new console application called MyProgram.

Once your new program's added, it should appear in the Solution Explorer right under the class library. Right-click on References underneath MyProgram, choose "Add reference..." from the menu, expand , and click on Projects. You should see your class library project listed ( ). Make sure it's checked. It should now appear in the Solution Explorer when you expand "References" under your MyProgram project. Next, go to the top of your new project's Program.cs file and start adding this using line: using Headfirst.Csharp.Leftover3;

</template>
<template #vi>

Chạy lại vẫn lỗi như cũ vì không chạy được class library. Chuột phải MyProgram chọn "Set as Startup Project". Solution có nhiều project, đây cách chọn cái khởi động. Chạy lại — được!

</template>
</Parallel>

<figure id="fig-18-006" data-figs="18.6">
  <img src="/figs-vi/ch18/fig-18-006.jpg" alt="Fig. 18.6" />
  <figcaption><strong>Fig. 18.6</strong> Figure from Appendix: Leftovers — …so what did I just do?<br><strong>Hình 18.6</strong> Hình từ Phụ lục: Những điều còn bỏ ngỏ — …vậy mình vừa làm gì thế?</figcaption>
</figure>

<Parallel>
<template #en>

Now we can write a new program. Start by typing Guy. Watch what pops up:

The IntelliSense window lists the entire namespace for Guy, so you can see that you're actually using the class that you defined in the other assembly. Finish the program:

</template>
<template #vi>

Có truyền thống Hello World: in một dòng "Hello World", thường là chương trình đầu khi học ngôn ngữ mới, chứng tỏ công cụ chạy được. Developer Command Prompt cài cùng VS2012, csc.exe trong path. Mở nó, dùng Notepad tạo HelloWorld.cs, build bằng csc.exe, chạy exe:

</template>
</Parallel>

<figure id="fig-18-007" data-figs="18.7">
  <img src="/figs-vi/ch18/fig-18-007.jpg" alt="Fig. 18.7" />
  <figcaption><strong>Fig. 18.7</strong> Figure from Appendix: Leftovers — …so what did I just do?<br><strong>Hình 18.7</strong> Hình từ Phụ lục: Những điều còn bỏ ngỏ — …vậy mình vừa làm gì thế?</figcaption>
</figure>

```
static void Main(string[] args) { Guy guy = new Guy("Joe", 43, 125); HiThereWriter.HiThere(guy.Name); }
```

<Parallel>
<template #en>

Now run your program. Oh, wait-you get the same error message as before, because you can't run a class library! No problem. Right-click on your new MyProgram project in the Solution Explorer and choose . Your solution can have many different projects, and this is how you tell it which one to start when you run it in the debugger. Now run your program again-this time it runs!

</template>
<template #vi>

Sách nói biên dịch code: thực ra thành Common Intermediate Language (IL), ngôn ngữ bậc thấp .NET, dễ đọc dạng assembly, mọi ngôn ngữ .NET (C#, VB) đều biên dịch sang. IL biên dịch thành machine code khi chạy nhờ JIT compiler của CLR (biên dịch đúng lúc chạy). / Nên EXE, DLL chứa IL, nhiều ngôn ngữ cùng biên dịch sang IL cho CLR chạy (VB.NET, F#, J#, C++/CLI, JScript .NET, PowerShell, IronPython, IronRuby...). Code VB.NET ra IL nên xây assembly C# dùng trong VB.NET được (và ngược lại).

</template>
</Parallel>

<h2><span class="hh-en">Building a "Hello World" program from the command line</span> <span class="hh-vi">Xây chương trình "Hello World" từ dòng lệnh</span></h2>

<Parallel>
<template #en>

There's a tradition in programming called Hello World: a program that just prints one line of text ("Hello World"). This is typically the first program you'll write in a new language, because if you can do that it proves that your tools work well enough to run more complex programs. The Developer Command Prompt is installed with Visual Studio 2012, and when you run it the C# compiler csc.exe is in your path. Run the Developer Command Prompt, then try using Notepad to create HelloWorld.cs, using csc.exe to build an executable, and then running that executable:

</template>
<template #vi>

Có Mac hay Linux thử cài Mono — triển khai IL mã nguồn mở chạy EXE build trên PC ("mono MyProgram.exe", chỉ một số assembly). Sách tập trung Microsoft nên không nói thêm, nhưng thú vị khi Go Fish hay Hide and Seek chạy nguyên bản trên Mac/Linux! / Mới chỉ sơ qua assembly, còn versioning, ký bảo mật. Xem: http://msdn.microsoft.com/en-us/library/k3677y81.aspx

</template>
</Parallel>

<figure id="fig-18-008" data-figs="18.8">
  <img src="/figs-vi/ch18/fig-18-008.jpg" alt="Fig. 18.8" />
  <figcaption><strong>Fig. 18.8</strong> Figure from Appendix: Leftovers — Building a "Hello World" program from the command line<br><strong>Hình 18.8</strong> Hình từ Phụ lục: Những điều còn bỏ ngỏ — Xây chương trình "Hello World" từ dòng lệnh</figcaption>
</figure>

<Parallel>
<template #en>

Throughout the book we tell you that you compile your code. When you do, it's compiled to Common Intermediate Language (IL), the low-level language used by .NET. It's a human-readable assembly language, and all .NET languages (including C# and Visual Basic) are compiled into it. The IL code is compiled into native machine language when you run your program using the CLR's just-intime compiler, so named because it compiles the IL into native code just in time to execute it (rather than pre-compiling it before it's run).

That means your EXEs and DLLs contain IL, and not native assembly code, which is important because it means many languages can compile to IL that the CLR can run-including Visual Basic .NET, F#, J#, managed C++/CLI, JScript .NET, Windows PowerShell, IronPython, Iron Ruby, and more. This is really useful: since VB.NET code compiles to IL, you can build an assembly in C# and use it in a VB.NET program (or vice versa).

</template>
<template #vi>

Sách chỉ vài cách làm nhiều việc cùng lúc. Chương 2 DoEvents() cho form phản hồi trong vòng lặp — không tốt. Chương 4 dùng timer bắn sự kiện định kỳ. Sau học async, await, Task. Thay thế là threading, dễ lỗi khó chịu. May .NET có BackgroundWorker giúp dùng thread an toàn.

</template>
</Parallel>

<Parallel>
<template #en>

If you have a Macintosh or Linux box, try installing Mono. It's an open source implementation of IL that runs EXE files that you've built on the PC (typically by typing "mono MyProgram.exe"-but this only works on some .NET assemblies). We're not going to talk any more about that, though, because this book is focused on Microsoft technology. But we do have to admit that it is pretty cool to see the Go Fish game or Hide and Seek running natively on Mac or Linux!

We're just scratching the surface of assemblies. There's a lot more (including versioning and signing them for security). You can read more about assemblies here: http://msdn.microsoft.com/en-us/library/k3677y81.aspx

</template>
<template #vi>

Dự án nhỏ hiểu BackgroundWorker: xây form với CheckBox useBackgroundWorkerCheckbox, hai nút goButton, cancelButton, ProgressBar progressBar1, kéo BackgroundWorker (vùng xám dưới designer), giữ tên backgroundWorker1, đặt WorkerReportsProgress, WorkerSupportsCancellation = true.

</template>
</Parallel>

<h2><span class="hh-en">#4. Use BackgroundWorker to make your WinForms responsive</span> <span class="hh-vi">#4. Dùng BackgroundWorker làm WinForms phản hồi</span></h2>

<Parallel>
<template #en>

Throughout the book, we've shown you a few ways that you can make your programs do more than one thing at a time. In Chapter 2, you learned about how to use the Application.DoEvents() method to let your form respond to button clicks while still in a loop. But that's not a good solution (for a bunch of reasons we didn't get into), so we showed you a much better solution in Chapter 4: using a timer to trigger an event at a regular interval. Later on, you learned how ot use async, await, and Task. An alternative to asynchronous methods is threading, but it can be very tricky and can lead to some very nasty bugs if you're not careful. Luckily, .NET gives you a really useful component called BackgroundWorker that makes it easier to let your program use threads safely.

</template>
<template #vi>

Chọn BackgroundWorker, sang Events (tia sét): DoWork, ProgressChanged, RunWorkerCompleted. Nhấp đúp từng cái thêm handler. / Code form ở hai trang sau.

</template>
</Parallel>

<Parallel>
<template #en>

Here's a simple project to help you understand how BackgroundWorker works. Start by building this form. You'll need to drag a CheckBox onto it (name it useBackgroundWorkerCheckbox), two buttons (named goButton and cancelButton) and a ProgressBar (named progressBar1). Then drag a BackgroundWorker onto the form. It'll show up in the gray box on the bottom of the designer. Keep its name backgroundWorker1, and set its WorkerReportsProgress and WorkerSupportsCancellation properties to true.

</template>
<template #vi>

Xong chạy, dễ thấy BackgroundWorker giúp phản hồi:

- ≥ ≥ Bỏ tick "Use BackgroundWorker", nhấn Go!: thanh tiến trình đầy dần, kéo form không được, khóa cứng.
- ≥ ≥ Tick "Use BackgroundWorker", nhấn Go!: form phản hồi hoàn toàn, kéo đóng mượt, xong dùng RunWorkerCompleted bật lại nút.

</template>
</Parallel>

<figure id="fig-18-009" data-figs="18.9">
  <img src="/figs-vi/ch18/fig-18-009.jpg" alt="Fig. 18.9" />
  <figcaption><strong>Fig. 18.9</strong> Figure from Appendix: Leftovers — #4. Use BackgroundWorker to make your WinForms responsive<br><strong>Hình 18.9</strong> Hình từ Phụ lục: Những điều còn bỏ ngỏ — #4. Dùng BackgroundWorker làm WinForms phản hồi</figcaption>
</figure>

<Parallel>
<template #en>

Select the BackgroundWorker and go to the Events page in the Properties window (by clicking on the lightningbolt icon). It's got three events: DoWork, ProgressChanged, and RunWorkerCompleted. Double-click on each of them to add an event handler for each event.

The code for the form is on the next two pages.

</template>
<template #vi>

- ≥ ≥ Khi chạy (dùng BackgroundWorker), nhấn Cancel: đặt CancellationPending báo hủy, thoát vòng lặp.

Thắc mắc sao dùng ReportProgress() thay gán trực tiếp ProgressBar.Value? Thử thêm vào DoWork:

</template>
</Parallel>

<figure id="fig-18-010" data-figs="18.10">
  <img src="/figs-vi/ch18/fig-18-010.jpg" alt="Fig. 18.10" />
  <figcaption><strong>Fig. 18.10</strong> Figure from Appendix: Leftovers — #4. Use BackgroundWorker to make your WinForms responsive<br><strong>Hình 18.10</strong> Hình từ Phụ lục: Những điều còn bỏ ngỏ — #4. Dùng BackgroundWorker làm WinForms phản hồi</figcaption>
</figure>

<h2><span class="hh-en">Here's the code for the form.</span> <span class="hh-vi">Đây là code của biểu mẫu.</span></h2>

```
/// <summary> /// Waste CPU cycles causing the program to slow down by doing calculations for 100ms /// </summary> private void WasteCPUCycles() { DateTime startTime = DateTime.Now; double value = Math.E; while (DateTime.Now < startTime.AddMilliseconds(100)) { value /= Math.PI; value *= Math.Sqrt(2); } } /// <summary> /// Clicking the Go button starts wasting CPU cycles for 10 seconds /// </summary> private void goButton_Click(object sender, EventArgs e) { goButton.Enabled = false; if (!useBackgroundWorkerCheckbox.Checked) { // If we're not using the background worker, just start wasting CPU cycles for (int i = 1; i <= 100; i++) { WasteCPUCycles(); progressBar1.Value = i; } goButton.Enabled = true; } else { cancelButton.Enabled = true; // If we are using the background worker, use its RunWorkerAsync() // to tell it to start its work backgroundWorker1.RunWorkerAsync(new Guy("Bob", 37, 146)); } } /// <summary> /// The BackgroundWorker object runs its DoWork event handler in the background /// </summary> private void backgroundWorker1_DoWork(object sender, DoWorkEventArgs e) { // The e.Argument property returns the argument that was passed to RunWorkerAsync() Console.WriteLine("Background worker argument: " + (e.Argument ?? "null")); // Start wasting CPU cycles for (int i = 1; i <= 100; i++) { WasteCPUCycles(); // Use the BackgroundWorker.ReportProgress method to report the % complete backgroundWorker1.ReportProgress(i); // If the BackgroundWorker.CancellationPending property is true, cancel if (backgroundWorker1.CancellationPending) { Console.WriteLine("Cancelled"); break; } } } The WasteCPUCycles() does a whole bunch of mathematical calculations to tie up the CPU for 100 milliseconds, and then it returns. When the user clicks on the Go! button, the event handler checks to see if the "Use BackgroundWorker" checkbox is checked. If it isn't, the form wastes CPU cycles for 10 seconds. If it is, the form calls the BackgroundWorker's RunWorkerAsync() method to tell it to start doing its work in the background. If the form's using the background worker, it enables the Cancel button. When the BackgroundWorker's RunWorkerAsync() method is called, it starts running its DoWork event handler method in the background. Notice how it's still calling the same WasteCPUCycles() method to waste CPU cycles. It's also calling the ReportProgress() method to report a percent complete (a number from 0 to 100). When you tell a BackgroundWorker to start work, you can give it an argument. In this case, we're passing it a Guy object (see leftover #1 for its definition). Here's a good example of how to use the ?? null coalescing operator we talked about in leftover #1. If e.Argument is null, this returns "null", otherwise it returns e.Argument. The CancellationPending method checks if the BackgroundWorker's CancelAsync() method was called.
```

```
type safe /// <summary> /// BackgroundWorker fires its ProgressChanged event when the worker thread reports progress /// </summary> private void backgroundWorker1_ProgressChanged(object sender, ProgressChangedEventArgs e) { progressBar1.Value = e.ProgressPercentage; } /// <summary> /// BackgroundWorker fires its RunWorkerCompleted event when its work is done (or cancelled) /// </summary> private void backgroundWorker1_RunWorkerCompleted(object sender, RunWorkerCompletedEventArgs e) { goButton.Enabled = true; cancelButton.Enabled = false; } /// <summary> /// When the user clicks Cancel, call BackgroundWorker.CancelAsync() to send it a cancel message /// </summary> private void cancelButton_Click(object sender, EventArgs e) { backgroundWorker1.CancelAsync(); } When the DoWork event handler calls the ProgressChanged() method, it causes the BackgroundWorker to raise its ProgressChanged event. and set e.ProgressPercentage to the percent passed to it. The BackgroundWorker only fires its ProgressChanged and RunWorkerCompleted events if its WorkerReportsProgress and WorkerSupportsCancellation properties are true. When the work is complete, the RunWorkerCompleted event handler re-enables the Go! button and disables the Cancel button. If the user clicks Cancel, it calls the BackgroundWorker's CancelAsync() method to give it the message to cancel.
```

<Parallel>
<template #en>

Once you've got your form working, run the program. It's easy to see how BackgroundWorker makes your program much more responsive:

- ≥ ≥ Make sure the "Use BackgroundWorker" checkbox isn't checked, then click the Go! button. You'll see the progress bar start to fill up. Try to drag the form around-you can't. The form's all locked up. If you're lucky, it might jump a bit as it eventually responds to your mouse drag.
- ≥ ≥ When it's done, check the "Use BackgroundWorker" checkbox and click the Go! button again. This time, the form is perfectly responsive. You can move it around and even close it, and there's no delay. When it finishes, it uses the RunWorkerCompleted method to re-enable the buttons.

</template>
<template #vi>

Chạy lại, vừa tới dòng đó ném InvalidOperationException: "Cross-thread operation not valid: Control 'progressBar1' accessed from a thread other than the thread it was created on." BackgroundWorker chạy DoWork trên thread riêng: có GUI thread và background thread. Luật .NET: chỉ GUI thread cập nhật điều khiển form. / Đó là một bẫy threading khiến sách không nói về threading. Muốn học: http://www.albahari.com/threading

</template>
</Parallel>

<Parallel>
<template #en>

- ≥ ≥ While the program is running (using BackgroundWorker), click the Cancel button. It will update its CancellationPending property, which will tell the program to cancel and exit the loop.

Are you wondering why you need to use the ReportProgress() method rather than setting the ProgressBar's Value property directly? Try it out. Add the following line to the DoWork event handler:

</template>
<template #vi>

Điểm mạnh C# là hệ kiểu phong phú, nhưng cần kinh nghiệm mới thấy được, lúc đầu hơi rối. Cho bạn nếm chút kiểu C#, .NET: console app giới thiệu công cụ. Xem thêm: http://msdn.microsoft.com/en-us/library/ms173104.aspx

</template>
</Parallel>

```
progressBar1.Value = 10;
```

<Parallel>
<template #en>

Then run your program again. As soon as it hits that line, it throws an InvalidOperationException with this message: "Cross-thread operation not valid: Control 'progressBar1' accessed from a thread other than the thread it was created on." The reason it throws that exception is that BackgroundWorker starts a separate thread and executes the DoWork method on it. So there are two threads: the GUI thread that's running the form and the background thread. One of the .NET threading rules is that only the GUI thread can update form controls; otherwise, that exception is thrown.

This is just one of the many threading pitfalls that can trap a new developer-that's why we didn't talk about threading anywhere in this book. If you're looking to get started with threads, we highly recommend Joe Albahari's excellent e-book about threading in C# and .NET: http://www.albahari.com/threading

</template>
<template #vi>

Sách dùng == so sánh hai biến. Nhưng "bằng" có nhiều mức: == ổn với kiểu giá trị (int, double, DateTime, struct), với kiểu tham chiếu chỉ so hai biến có trỏ cùng đối tượng không (hay cả null). C# .NET có nhiều công cụ so sánh giá trị đối tượng.

Mọi đối tượng có Equals(), mặc định chỉ true nếu truyền chính nó. Có Object.ReferenceEquals() static nhận hai tham số, true nếu cùng đối tượng. Ví dụ:

Lại dùng

</template>
</Parallel>

<h2><span class="hh-en">#5. The Type class and GetType()</span> <span class="hh-vi">#5. Lớp Type và GetType()</span></h2>

<Parallel>
<template #en>

One of the most powerful aspects of the C# programming language is its rich type system. But until you've got some experience building programs, it's difficult to appreciate it-in fact, it can be a little baffling at first. But we want to give you at least a taste of how types work in C# and .NET. Here's a console application that gives you an introduction to some of the tools you have at your disposal to work with types. here: http://msdn.microsoft.com/en-us/library/ms173104.aspx

</template>
<template #vi>

Mới chỉ bắt đầu. .NET có IEquatable&lt;T&gt; để lớp tự so sánh giá trị với đối tượng kiểu T, một phương thức Equals(). MSDN: http://msdn.microsoft.com/en-us/library/ms131190.aspx. Trích quan trọng:

"Nếu triển khai Equals, cũng nên ghi đè Object.Equals(Object) và GetHashCode để nhất quán với IEquatable&lt;T&gt;.Equals. Nếu ghi đè Object.Equals(Object), bản ghi đè cũng được gọi khi gọi static Equals(System.Object, System.Object), đảm bảo mọi lời gọi Equals nhất quán."

</template>
</Parallel>

```
class Program { class NestedClass { public class DoubleNestedClass { // Nested class contents ... } } static void Main(string[] args) { Type guyType = typeof(Guy); Console.WriteLine("{0} extends {1}", guyType.FullName, guyType.BaseType.FullName); // output: TypeExamples.Guy extends System.Object Type nestedClassType = typeof(NestedClass.DoubleNestedClass); Console.WriteLine(nestedClassType.FullName); // output: TypeExamples.Program+NestedClass+DoubleNestedClass List<Guy> guyList = new List<Guy>(); Console.WriteLine(guyList.GetType().Name); // output: List`1 Dictionary<string, Guy> guyDictionary = new Dictionary<string, Guy>(); Console.WriteLine(guyDictionary.GetType().Name); // output: Dictionary`2 Type t = typeof(Program); Console.WriteLine(t.FullName); // output: TypeExamples.Program Type intType = typeof(int); Type int32Type = typeof(Int32); Console.WriteLine("{0} - {1}", intType.FullName, int32Type.FullName); // System.Int32 - System.Int32 Console.WriteLine("{0} {1}", float.MinValue, float.MaxValue); // output:-3.402823E+38 3.402823E+38 Console.WriteLine("{0} {1}", int.MinValue, int.MaxValue); // output:-2147483648 2147483647 Console.WriteLine("{0} {1}", DateTime.MinValue, DateTime.MaxValue); // output: 1/1/0001 12:00:00 AM 12/31/9999 11:59:59 PM Console.WriteLine(12345.GetType().FullName); // output: System.Int32 Console.ReadKey(); } } float is an alias for System.Single and int is an alias for System. Int32. They're both structs (which you learned all about in Chapter 14). There's so much more to learn about types! Read more about them We only mentioned it briefly, but here's a reminder that you can nest classes inside of each other. Program contains NestedClass, which contains DoubleNestedClass. Here's the entry point… This is the System.Type class. The GetType() method returns a Type object. The FullName property we used in the first part of this program is a member of System.Type. Numeric value types and DateTime have MinValue and MaxValue properties that return the lowest and highest valid value Literals have types, too! And you can use GetType() to get those types. You can use the typeof keyword to turn a type (like Guy, int, or DateTime) into a Type object. Then you can find out its full name and base type (and if it didn't inherit from anything, its base type is System.Object). When you get the type of a generic, its name is the type name followed by a backward quote and the number of its generic parameters.
```

<h2><span class="hh-en">#6. Equality, IEquatable, and Equals()</span> <span class="hh-vi">#6. Bằng nhau, IEquatable và Equals()</span></h2>

<Parallel>
<template #en>

Throughout the book, when you've wanted to compare values in two variables, you'd use the == operator. But you already know that all things being equal, some values are more "equal" than others. The == operator works just fine for value types (like ints, doubles, DateTimes, or other structs), but when you use it on reference types you just end up comparing whether two reference variables are pointing to the same object (or if they're both null). That's fine for what it is, but it turns out that C# and .NET provide a rich set of tools for dealing with value equality in objects.

To start out, every object has a method Equals(), which by default returns true only if you pass it a reference to itself. And there's a static method, Object.ReferenceEquals(), which takes two parameters and returns true if they both point to the same object (or if they're both null). Here's an example, which you can try yourself in a console application:

Again, we're using the

</template>
<template #vi>

Đây là EquatableGuy kế thừa Guy triển khai IEquatable&lt;Guy&gt;:

</template>
</Parallel>

```
Guy joe1 = new Guy("Joe", 37, 100); Guy joe2 = joe1; Console.WriteLine(Object.ReferenceEquals(joe1, joe2)); // True Console.WriteLine(joe1.Equals(joe2)); // True Console.WriteLine(Object.ReferenceEquals(null, null)); // True joe2 = new Guy("Joe", 37, 100); Console.WriteLine(Object.ReferenceEquals(joe1, joe2)); // False Console.WriteLine(joe1.Equals(joe2)); // False same Guy class from leftover #1.
```

<Parallel>
<template #en>

But that's just the beginning. There's an interface built into .NET called IEquatable&lt;T&gt; that you can use to add code to your objects so they can tell if they're equal to other objects. An object that implements IEquatable&lt;T&gt; knows how to compare its value to the value of an object of type T. It has one method, Equals(), and you implement it by writing code to compare the current object's value to that of another object. There's an MSDN page that has more information about it (http://msdn.microsoft.com/en-us/library/ms131190.aspx). Here's an important excerpt:

"If you implement Equals, you should also override the base class implementations of Object.Equals(Object) and GetHashCode so that their behavior is consistent with that of the IEquatable&lt;T&gt;.Equals method. If you do override Object.Equals(Object), your overridden implementation is also called in calls to the static Equals(System.Object, System.Object) method on your class. This ensures that all invocations of the Equals method return consistent results, which the example illustrates."

</template>
<template #vi>

}

</template>
</Parallel>

```
If you don't do this, the compiler will give you a warning.
```

<Parallel>
<template #en>

Here's a class called EquatableGuy, which extends Guy and implements IEquatable&lt;Guy&gt;:

</template>
<template #vi>

So sánh hai EquatableGuy bằng ==, != chỉ kiểm cùng đối tượng hay cả null. Muốn so giá trị thật? Nạp chồng toán tử — định nghĩa lại cho kiểu cụ thể. Xem EquatableGuyWithOverload kế thừa EquatableGuy nạp chồng ==, !=:

</template>
</Parallel>

```
/// <summary> /// A guy that knows how to compare itself with other guys /// </summary> class EquatableGuy : Guy, IEquatable<Guy> { public EquatableGuy(string name, int age, int cash) : base(name, age, cash) { } /// <summary> /// Compare this object against another EquatableGuy /// </summary> /// <param name="other">The EquatableGuy object to compare with</param> /// <returns>True if the objects have the same values, false otherwise</returns> public bool Equals(Guy other) { if (ReferenceEquals(null, other)) return false; if (ReferenceEquals(this, other)) return true; return Equals(other.Name, Name) && other.Age == Age && other.Cash == Cash; The Equals() method compares the actual values in the other Guy object's fields, checking his Name, Age, and Cash to see if they're the same and only returning true if they are.
```

<Parallel>
<template #en>

}

</template>
<template #vi>

Chương 8 học IEnumerable, foreach. C# .NET cho công cụ xây tập hợp, kiểu liệt kê của riêng bạn. Giả sử tự tạo enumerator trả lần lượt giá trị enum Sport:

</template>
</Parallel>

```
you are here 4 863 /// <summary> /// Override the Equals method and have it call Equals(Guy) /// </summary> /// <param name="obj">The object to compare to</param> /// <returns>True if the value of the other object is equal to this one</returns> public override bool Equals(object obj) { if (!(obj is Guy)) return false; return Equals((Guy)obj); } /// <summary> /// Part of the contract for overriding Equals is that you need to override /// GetHashCode() as well. It should compare the values and return true /// if the values are equal. /// </summary> /// <returns></returns> public override int GetHashCode() { const int prime = 397; int result = Age; result = (result * prime) ^ (Name != null ? Name.GetHashCode() : 0); result = (result * prime) ^ Cash; return result; } } And here's what it looks like when you use Equals() to compare two EquatableGuy objects: joe1 = new EquatableGuy("Joe", 37, 100); joe2 = new EquatableGuy("Joe", 37, 100); Console.WriteLine(Object.ReferenceEquals(joe1, joe2)); // False Console.WriteLine(joe1.Equals(joe2)); // True joe1.GiveCash(50); Console.WriteLine(joe1.Equals(joe2)); // False joe2.GiveCash(50); Console.WriteLine(joe1.Equals(joe2)); // True And now that Equals() and GetHashCode() are implemented to check the values of the fields and properties, the method List.Contains() now works. Here's a List<Guy> that contains several Guy objects, including a new EquatableGuy object with the same values as the one referenced by joe1. List<Guy> guys = new List<Guy>() { new Guy("Bob", 42, 125), new EquatableGuy(joe1.Name, joe1.Age, joe1.Cash), new Guy("Ed", 39, 95) }; Console.WriteLine(guys.Contains(joe1)); // True Console.WriteLine(joe1 == joe2); // False We're also overriding the Equals() method that we inherited from Object, as well as GetHashCode (because of the contract mentioned in that MSDN article). Since our other Equals() method already compares guys, we'll just call it. This is a pretty standard pattern for GetHashCode(). Note the use of the bitwise XOR (^) operator, a prime number, and the conditional operator (?:). List.Contains() will go through its contents and call each object's Equals() method to compare it with the reference you pass to it. Even though joe1 and joe2 point to objects with the same values, == and != still compare Guy.Equals() will only return true if the actual values of the objects are the same. Isn't there something we can do about that? Flip the page and find out!
```

```
the references, not the values themselves.
```

<Parallel>
<template #en>

If you try to compare two EquatableGuy references with the == or != operators, they'll just check if both references are pointing to the same object or if they're both null. But what if you want to make them actually compare the values of the objects? It turns out that you can actually overload an operator-redefining it to do something specific when it operates on references of a certain type. You can see an example of how it works in the EquatableGuyWithOverload class, which extends EquatableGuy and adds overloading of the == and =! operators:

</template>
<template #vi>

Tự triển khai IEnumerable, xây Current, MoveNext():

</template>
</Parallel>

```
/// <summary> /// A guy that knows how to compare itself with other guys /// </summary> class EquatableGuyWithOverload : EquatableGuy { public EquatableGuyWithOverload(string name, int age, int cash) : base(name, age, cash) { } public static bool operator ==(EquatableGuyWithOverload left, EquatableGuyWithOverload right) { if (Object.ReferenceEquals(left, null)) return false; else return left.Equals(right); } public static bool operator !=(EquatableGuyWithOverload left, EquatableGuyWithOverload right) { return !(left == right); } public override bool Equals(object obj) { return base.Equals(obj); } public override int GetHashCode() { return base.GetHashCode(); } } Here's some code that uses EquatableGuyWithOverload objects: joe1 = new EquatableGuyWithOverload(joe1.Name, joe1.Age, joe1.Cash); joe2 = new EquatableGuyWithOverload(joe1.Name, joe1.Age, joe1.Cash); Console.WriteLine(joe1 == joe2); // False Console.WriteLine(joe1 != joe2); // True Console.WriteLine((EquatableGuyWithOverload)joe1 == (EquatableGuyWithOverload)joe2); // True Console.WriteLine((EquatableGuyWithOverload)joe1 != (EquatableGuyWithOverload)joe2); // False joe2.ReceiveCash(25); Console.WriteLine((EquatableGuyWithOverload)joe1 == (EquatableGuyWithOverload)joe2); // False Console.WriteLine((EquatableGuyWithOverload)joe1 != (EquatableGuyWithOverload)joe2); // True If we don't override Equals() and GetHashCode(), the IDE will give this warning: 'EquatableGuyWithOverload' defines operator == or operator != but does not override Object. GetHashCode(). Since EquatableGuyWithOverload acts just like EquatableGuy and Guy, we can just call the base methods. Wait, what happened? It's calling Guy's == and =! operators. Cast to EquatableGuyWithOverload to call the correct == and =! If we used == to check for null instead of Object.ReferenceEquals(), we'd get a StackOverflowException. Can you figure out why? Since we've already defined ==, we can just invert it for !=.
```

<h2><span class="hh-en">#7. Using yield return to create enumerable objects</span> <span class="hh-vi">#7. Dùng yield return tạo đối tượng liệt kê được</span></h2>

<Parallel>
<template #en>

In Chapter 8 we learned about the IEnumerable interface and how it's used by the foreach loop. C# and .NET give you some useful tools for building your own collections and enumerable types, starting with the IEnumerable interface. Let's say you want to create your own enumerator that returns values from this Sport enum in order:

</template>
<template #vi>

Foreach duyệt ManualSportCollection trả đúng thứ tự Football, Baseball, Basketball, Hockey, Boxing, Rugby, Fencing:

</template>
</Parallel>

```
enum Sport { Football, Baseball, Basketball, Hockey, Boxing, Rugby, Fencing, }
```

<Parallel>
<template #en>

You could manually implement IEnumerable yourself, building the Current property and MoveNext() method:

</template>
<template #vi>

Tự xây enumerator tốn công, tự quản lý state, nhớ mục đã trả. May C# có yield return — lật trang xem. / Nhắc Chương 15: mọi tập hợp liệt kê được, nhưng không phải cái liệt kê được đều là tập hợp trừ khi ICollection&lt;T&gt;. yield return tạo enumerator tự động all-in-one: SportCollection làm y hệt trang trước nhưng chỉ ba dòng:

</template>
</Parallel>

```
class SportCollection : IEnumerable<Sport> { public IEnumerator<Sport> GetEnumerator() { return new ManualSportEnumerator(); } System.Collections.IEnumerator System.Collections.IEnumerable.GetEnumerator() { return GetEnumerator(); } class ManualSportEnumerator : IEnumerator<Sport> { int current = -1; public Sport Current { get { return (Sport)current; } } public void Dispose() { return; } // Nothing to dispose object System.Collections.IEnumerator.Current { get { return Current; } } public bool MoveNext() { int maxEnumValue = Enum.GetValues(typeof(Sport)).Length - 1; if ((int)current >= maxEnumValue) return false; current++; return true; } public void Reset() { current = 0; } } } The MoveNext() method increments current and uses it to return the next sport in the enum. The enumerator implements IEnumerator<Sport>. The foreach loop uses its Current property and MoveNext() method. IEnumerable just contains one method, GetEnumerator(), but we also need to build the class for the enumerator it returns.
```

<Parallel>
<template #en>

Here's a foreach loop that loops through ManualSportCollection. It returns the sports in order (Football, Baseball, Basketball, Hockey, Boxing, Rugby, Fencing):

</template>
<template #vi>

Thoạt lạ, nhưng debug sẽ rõ. Khi trình biên dịch thấy phương thức có yield return trả IEnumerator/IEnumerator&lt;T&gt;, tự thêm MoveNext(), Current. Chạy tới yield return đầu trả giá trị đầu cho foreach; foreach gọi MoveNext() thì chạy tiếp ngay sau yield return vừa rồi; MoveNext() trả false khi phương thức kết thúc. Khó tưởng tượng trên giấy, dễ hơn khi F11 step. Ví dụ NameEnumerator() duyệt bốn tên:

</template>
</Parallel>

```
Console.WriteLine("SportCollection contents:"); SportCollection sportCollection = new SportCollection(); foreach (Sport sport in sportCollection) Console.WriteLine(sport.ToString());
```

<Parallel>
<template #en>

That's a lot of work to build an enumerator-it has to manage its own state, and keep track of which sport it returned. Luckily, C# gives you a really useful tool to help you easily build enumerators. It's called yield return, and you'll learn about it when you flip the page.

Just a reminder of something from Chapter 15: all collections are enumerable, but not everything that's enumerable is technically a collection unless it implements the ICollection&lt;T&gt; interface. We didn't show you how to build collections from the ground up, but understanding enumerators is definitely enough to get you started down that road.

The yield return statement is a kind of all-in-one automatic enumerator creator. This SportCollection class does exactly the same thing as the one on the previous page, but its enumerator is only three lines long.:

</template>
<template #vi>

Foreach duyệt:

</template>
</Parallel>

```
class SportCollection : IEnumerable<Sport> { System.Collections.IEnumerator System.Collections.IEnumerable.GetEnumerator() { return GetEnumerator(); } public IEnumerator<Sport> GetEnumerator() { int maxEnumValue = Enum.GetValues(typeof(Sport)).Length - 1; for (int i = 0; i < maxEnumValue; i++) { yield return (Sport)i; } } } Like we said earlier, this is just the start for a SportCollection class. You'd still want to implement the ICollection<Sport> interface.
```

<Parallel>
<template #en>

That looks a little odd, but if you actually debug through it you can see what's going on. When the compiler sees a method with a yield return statement that returns an IEnumerator or IEnumerator&lt;T&gt;, it automatically adds the MoveNext() and Current methods. When it executes, the the first yield return that it encounters causes it to return the first value to the foreach loop. When the foreach loop continues (by calling the MoveNext() method), it resumes execution with the statement immediately after the last yield return that it executed. Its MoveNext() method returns false if the enumerator method returns. This may be a little hard to follow on paper, but it's much easier to follow if you load it into the debugger and step through it using Step Into (F11). To make it a little easier, here's a really simple enumerator called NameEnumerator() that iterates through four names:

</template>
<template #vi>

Trong tập hợp còn indexer. Dùng [] lấy từ list, array, dictionary (myList[3], myDictionary["Steve"]) là dùng indexer. Indexer thực ra là phương thức, giống property nhưng có một tham số tên.

IDE có snippet: gõ indexer + hai Tab tự thêm khung. Indexer cho SportCollection:

</template>
</Parallel>

```
static IEnumerable<string> NameEnumerator() { yield return "Bob"; // The method exits after this statement ... yield return "Harry"; // ... and resumes here the next time through yield return "Joe"; yield return "Frank"; }
```

<Parallel>
<template #en>

And here's a foreach loop that iterates through it. Use Step Into (F11) to see exactly what's going on:

</template>
<template #vi>

Truyền 3 trả Hockey.

</template>
</Parallel>

```
IEnumerable<string> names = NameEnumerator(); // Put a breakpoint here foreach (string name in names) Console.WriteLine(name);
```

<Parallel>
<template #en>

There's another thing that you typically see in a collection: an indexer. When you use brackets [] to retrieve an object from a list, array, or dictionary (like myList[3] or myDictionary["Steve"]), you're using an indexer. An indexer is actually just a method. It looks a lot like a property, except it's got a single named parameter.

The IDE has an especially useful code snippet. Type indexer followed by two tabs, and the IDE will add the skeleton of an indexer for you automatically.

Here's an indexer for the SportCollection class:

</template>
<template #vi>

IEnumerable&lt;Guy&gt; giữ nhiều Guy với indexer get/set tuổi:

</template>
</Parallel>

```
public Sport this[int index] { get { return (Sport)index; } }
```

<Parallel>
<template #en>

Passing that indexer 3 will return the enum value Hockey.

</template>
<template #vi>

Code dùng indexer cập nhật tuổi một người, thêm hai người, duyệt:

</template>
</Parallel>

<h2><span class="hh-en">leftovers</span> <span class="hh-vi">còn bỏ ngỏ</span></h2>

<Parallel>
<template #en>

Here's an IEnumerable&lt;Guy&gt; that keeps track of a bunch of guys, with an indexer that lets you get or set guys' ages.

</template>
<template #vi>

http://www.headfirstlabs.com/hfcsharp Refactoring là đổi cấu trúc code không đổi hành vi. Viết phương thức phức tạp nên lùi lại làm rõ dễ hiểu. IDE có công cụ refactoring hữu ích, vài cái hay dùng:

</template>
</Parallel>

```
class GuyCollection : IEnumerable<Guy> { private static readonly Dictionary<string, int> namesAndAges = new Dictionary<string, int>() { {"Joe", 41}, {"Bob", 43}, {"Ed", 39}, {"Larry", 44}, {"Fred", 45} }; public IEnumerator<Guy> GetEnumerator() { Random random = new Random(); int pileOfCash = 125 * namesAndAges.Count; int count = 0; foreach (string name in namesAndAges.Keys) { int cashForGuy = (++count < namesAndAges.Count) ? random.Next(125) : pileOfCash; pileOfCash -= cashForGuy; yield return new Guy(name, namesAndAges[name], cashForGuy); } } System.Collections.IEnumerator System.Collections.IEnumerable.GetEnumerator() { return GetEnumerator(); } /// <summary> /// Gets or sets the age of a given guy /// </summary> /// <param name="name">Name of the guy</param> /// <returns>Age of the guy</returns> public int this[string name] { get { if (namesAndAges.ContainsKey(name)) return namesAndAges[name]; throw new IndexOutOfRangeException("Name " + name + " was not found"); } set { if (namesAndAges.ContainsKey(name)) namesAndAges[name] = value; else namesAndAges.Add(name, value); } } } The enumerator uses this private Dictionary to keep track of the guys it'll create, but it doesn't actually create the Guy objects themselves until its enumerator is used. It creates Guy objects with random amounts of cash. We're just doing this to show that the enumerator can create objects on the fly during a foreach loop. When an invalid index is passed to an indexer, it typically throws an IndexOutOfRangeException. This indexer has a set accessor that either updates a guy's age or adds a new guy to the Dictionary.
```

<Parallel>
<template #en>

And here's some code that uses the indexers to update one guy's age and add two more guys, and then loop through them:

</template>
<template #vi>

Khi viết renderer GDI+ PDF ban đầu có foreach:

</template>
</Parallel>

```
Console.WriteLine("Adding two guys and modifying one guy"); guyCollection["Bob"] = guyCollection["Joe"] + 3; guyCollection["Bill"] = 57; guyCollection["Harry"] = 31; foreach (Guy guy in guyCollection) Console.WriteLine(guy.ToString());
```

<h2><span class="hh-en">#8. Refactoring</span> <span class="hh-vi">#8. Tái cấu trúc (Refactoring)</span></h2>

<h2><span class="hh-en">The code examples on this page are from the downloadable GDI+ PDF that's on our website:</span> <span class="hh-vi">Ví dụ code trang này từ tệp PDF GDI+ tải được trên website:</span></h2>

<Parallel>
<template #en>

http://www.headfirstlabs.com/hfcsharp Refactoring means changing the way your code is structured without changing its behavior. Whenever you write a complex method, you should take a few minutes to step back and figure out how you can change it so that you make it easier to understand. Luckily, the IDE has some very useful refactoring tools built in. There are all sorts of refactorings you can do-here are some we use often.

</template>
<template #vi>

Reviewer Joe Albahari bảo khó đọc, đề xuất tách hai khối bốn dòng thành phương thức. Chọn khối đầu, chuột phải "Refactor >> Extract Method…":

</template>
</Parallel>

<h2><span class="hh-en">Extract a method</span> <span class="hh-vi">Trích phương thức</span></h2>

<Parallel>
<template #en>

When we were writing the control-based renderer for the GDI+ PDF, we originally included this foreach loop:

</template>
<template #vi>

Rồi tách khối kia thành MoveBeeFromHiveToField(). Foreach sau dễ đọc hẳn:

</template>
</Parallel>

```
foreach (Bee bee in world.Bees) { beeControl = GetBeeControl(bee); if (bee.InsideHive) { if (fieldForm.Controls.Contains(beeControl)) { fieldForm.Controls.Remove(beeControl); beeControl.Size = new Size(40, 40); hiveForm.Controls.Add(beeControl); beeControl.BringToFront(); } else if (hiveForm.Controls.Contains(beeControl)) { hiveForm.Controls.Remove(beeControl); beeControl.Size = new Size(20, 20); fieldForm.Controls.Add(beeControl); beeControl.BringToFront(); } beeControl.Location = bee.Location; } These four lines move a BeeControl from the Field form to the Hive form. And these four lines move a BeeControl from the Hive form to the Field form.
```

<Parallel>
<template #en>

One of our tech reviewers, Joe Albahari, pointed out that this was a little hard to read. He suggested that we extract those two four-line blocks into methods. So we selected the first block, right-clicked on it, and selected "Refactor &gt;&gt; Extract Method…". This window popped up:

</template>
<template #vi>

Chương 3 nói tên trực quan giúp code dễ hiểu. IDE giúp đổi tên: chuột phải lớp, biến, trường, thuộc tính, namespace, hằng… chọn "Refactor >> Rename" hay F2 (dùng hoài). / Chọn "beeControl" đổi tên:

</template>
</Parallel>

<figure id="fig-18-011" data-figs="18.11">
  <img src="/figs-vi/ch18/fig-18-011.jpg" alt="Fig. 18.11" />
  <figcaption><strong>Fig. 18.11</strong> Figure from Appendix: Leftovers — Extract a method<br><strong>Hình 18.11</strong> Hình từ Phụ lục: Những điều còn bỏ ngỏ — Trích phương thức</figcaption>
</figure>

<Parallel>
<template #en>

Then we did the same thing for the other four-line block, extracting it into a method that we named MoveBeeFromHiveToField(). Here's how that foreach loop ended up-it's a lot easier to read:

</template>
<template #vi>

Mẹo dùng "Extract Method": mở chương trình thêm nút, code:

</template>
</Parallel>

```
foreach (Bee bee in world.Bees) { beeControl = GetBeeControl(bee); if (bee.InsideHive) { if (fieldForm.Controls.Contains(beeControl)) MoveBeeFromFieldToHive(beeControl); } else if (hiveForm.Controls.Contains(beeControl)) MoveBeeFromHiveToField(beeControl, bee); beeControl.Location = bee.Location; }
```

<h2><span class="hh-en">Rename a variable</span> <span class="hh-vi">Đổi tên biến</span></h2>

<Parallel>
<template #en>

Back in Chapter 3, we explained how choosing intuitive names for your classes, methods, fields, and variables makes your code a lot easier to understand. The IDE can really help you out when it comes to naming things in your code. Just right-click on any class, variable, field, property, namespace, constant-pretty much anything that you can name-and choose "Refactor &gt;&gt; Rename". You can also just use F2, which comes in handy because once you start renaming things, you find yourself doing it all the time.

We selected "beeControl" in the code from the simulator and renamed it. Here's what popped up:

</template>
<template #vi>

Chọn phần trong if: value == 36 || text.Contains("there"), chuột phải "Refactor >> Extract Method…":

</template>
</Parallel>

<figure id="fig-18-012" data-figs="18.12">
  <img src="/figs-vi/ch18/fig-18-012.jpg" alt="Fig. 18.12" />
  <figcaption><strong>Fig. 18.12</strong> Figure from Appendix: Leftovers — Rename a variable<br><strong>Hình 18.12</strong> Hình từ Phụ lục: Những điều còn bỏ ngỏ — Đổi tên biến</figcaption>
</figure>

<h2><span class="hh-en">Consolidate a conditional expression</span> <span class="hh-vi">Gộp biểu thức điều kiện</span></h2>

<Parallel>
<template #en>

Here's a neat way to use the "Extract Method" feature. Open up any program, add a button, and add this code to its event handler:

</template>
<template #vi>

Mọi biểu thức điều kiện ra bool, IDE tạo phương thức trả bool thay phép kiểm:

</template>
</Parallel>

```
private void button1_Click(object sender, EventArgs e) { It's smart enough
```

```
int value = 5; string text = "Hi there"; if (value == 36 || text.Contains("there")) MessageBox.Show("Pow!"); }
```

<Parallel>
<template #en>

Select everything inside the if statement: value == 36 || text.Contains("there"). Then right-click on it and select "Refactor &gt;&gt; Extract Method…". Here's what pops up:

</template>
<template #vi>

tự nhận nên tạo static method vì không dùng

</template>
</Parallel>

<figure id="fig-18-013" data-figs="18.13">
  <img src="/figs-vi/ch18/fig-18-013.jpg" alt="Fig. 18.13" />
  <figcaption><strong>Fig. 18.13</strong> Figure from Appendix: Leftovers — Consolidate a conditional expression<br><strong>Hình 18.13</strong> Hình từ Phụ lục: Những điều còn bỏ ngỏ — Gộp biểu thức điều kiện</figcaption>
</figure>

<Parallel>
<template #en>

Every conditional expression evaluates to a bool, so the IDE will create a method that returns a bool and replace the conditional test with a call to that method.

</template>
<template #vi>

C# cho tạo kiểu, phương thức không tên gọi là ẩn danh. Rất mạnh — LINQ không có chúng thì không được. Nhưng dễ làm chủ sau khi nắm chắc ngôn ngữ, nên sách chỉ lướt qua kiểu ẩn danh, không kịp phương thức ẩn danh/lambda. Giới thiệu nhanh:

</template>
</Parallel>

```
The expression uses two variables called value and text, so the IDE added parameters to the method using those names. Not only will this make the code easier to read, but now you've got a new method that you can reuse elsewhere! any fields.
```

<Parallel>
<template #en>

to figure out that it should create a static method, since it doesn't use

</template>
<template #vi>

}

</template>
</Parallel>

<h2><span class="hh-en">#9. Anonymous types, anonymous methods, and lambda expressions</span> <span class="hh-vi">#9. Kiểu ẩn danh, phương thức ẩn danh và biểu thức lambda</span></h2>

<Parallel>
<template #en>

C# lets you create types and methods without using explicitly named declarations. A type or method that's declared without a name is called anonymous. These are very powerful tools-for example, LINQ wouldn't be possible without them. But it's a lot easier to master anonymous types, anonymous methods, and lambda expressions once you have a firm grasp on the language. So we only briefly covered anonymous types, and anonymous methods or lambda expressions didn't make the cut at all. Here's a quick introduction, so you can get started learning about them.

</template>
<template #vi>

Xuyên sách gặp XML dạng tệp biểu diễn dữ liệu phức tạp bằng chữ. .NET có công cụ tạo, tải, lưu XML, rồi dùng LINQ truy vấn. Thêm "using System.Xml.Linq;" đầu tệp, phương thức tạo XML dữ liệu thẻ thành viên Starbuzz Coffee:

</template>
</Parallel>

```
class Program { delegate void MyIntAndString(int i, string s); delegate int CombineTwoInts(int x, int y); static void Main(string[] args) { /* * In Chapter 14, you saw how the var keyword let the IDE determine the * type of an object at compile time. * * You can also create objects with anonymous types using var and new. * * You can learn more about anonymous types here: * http://msdn.microsoft.com/en-us/library/bb397696.aspx */ // Create an anonymous type that looks a lot like a guy: var anonymousGuy = new { Name = "Bob", Age = 43, Cash = 137 }; // When you type this in, the IDE's IntelliSense automatically picks up // the members -- Name, Age and Cash show up in the IntelliSense window. Console.WriteLine("{0} is {1} years old and has {2} bucks", anonymousGuy.Name, anonymousGuy.Age, anonymousGuy.Cash); // Output: Bob is 43 years old and has 137 bucks // An instance of an anonymous type has a sensible ToString() method. Console.WriteLine(anonymousGuy.ToString()); // Output: { Name = Bob, Age = 43, Cash = 137 }
```

```
/* * In Chapter 15, you learned about how you can use a delegate to reference * a method. In all of the examples of delegates that you've seen so far, * you assigned an existing method to a delegate. * * Anonymous methods are methods that you declare in a statement -- you * declare them using curly brackets { }, just like with anonymous types. * * You can learn more about anonymous methods here: * http://msdn.microsoft.com/en-us/library/0yw3tz5k.aspx */
```

<Parallel>
<template #en>

}

</template>
<template #vi>

} Microsoft có nhiều tài liệu LINQ to XML: http://msdn.microsoft.com/en-us/library/bb387098.aspx

</template>
</Parallel>

```
you are here 4 871 // Here's an anonymous method that writes an int and a string to the console. // Its declaration matches our MyIntAndString delegate (defined above), so // we can assign it to a variable of type MyIntAndString. MyIntAndString printThem = delegate(int i, string s) { Console.WriteLine("{0} - {1}", i, s); }; printThem(123, "four five six"); // Output: 123 - four five six // Here's another anonymous method with the same signature (int, string). // This one checks if the string contains the int. MyIntAndString contains = delegate(int i, string s) { Console.WriteLine(s.Contains(i.ToString())); }; contains(123, "four five six"); // Output: False contains(123, "four 123 five six"); // Output: True // You can dynamically invoke a method using Delegate.DynamicInvoke(), // passing the parameters to the method as an array of objects. Delegate d = contains; d.DynamicInvoke(new object[] { 123, "four 123 five six" }); // Output: True /* * A lambda expression is a special kind of anonymous method that uses * the => operator. It's called the lambda operator, but when you're * talking about lambda expressions you usually say "goes to" when * you read it. Here's a simple lambda expression: * * (a, b) => { return a + b; } * * You could read that as "a and b goes to a plus b" -- it's an anonymous * method for adding two values. You can think of lambda expressions as * anonymous methods that take parameters and can return values. * * You can learn more about lambda expressions here: * http://msdn.microsoft.com/en-us/library/bb397687.aspx */ // Here's that lambda expression for adding two numbers. Its signature // matches our CombineTwoInts delegate, so we can assign it to a delegate // variable of type CombineTwoInts. Notice how CombineTwoInts's return // type is int -- that means the lambda expression needs to return an int. CombineTwoInts adder = (a, b) => { return a + b; }; Console.WriteLine(adder(3, 5)); // Output: 8 // Here's another lambda expression -- this one multiplies two numbers. CombineTwoInts multiplier = (int a, int b) => { return a * b; }; Console.WriteLine(multiplier(3, 5)); // Output: 15 // You can do some seriously powerful stuff when you combine lambda // expressions with LINQ. Here's a really simple example: var greaterThan3 = new List<int> { 1, 2, 3, 4, 5, 6 }.Where(x => x > 3); foreach (int i in greaterThan3) Console.Write("{0} ", i); // Output: 4 5 6 Console.ReadKey(); }
```

<h2><span class="hh-en">#10. LINQ to XML</span> <span class="hh-vi">#10. LINQ to XML</span></h2>

<Parallel>
<template #en>

You've seen XML throughout the book as a format for files that represents complex data as text. The .NET Framework gives you some really powerful tools for creating, loading, and saving XML files. And once you've got your hands on XML data, you can use LINQ to query it. Add "using System.Xml.Linq;" to the top of a file and enter this method that generates an XML document with some Starbuzz Coffee customer loyalty data.

</template>
<template #vi>

Ghi XDocument ra console hay lưu tệp, tải XML vào:

</template>
</Parallel>

```
private static XDocument GetStarbuzzData() { XDocument doc = new XDocument( new XDeclaration("1.0", "utf-8", "yes"), new XComment("Starbuzz Customer Loyalty Data"), new XElement("starbuzzData", new XAttribute("storeName", "Park Slope"), new XAttribute("location", "Brooklyn, NY"), new XElement("person", new XElement("personalInfo", new XElement("name", "Janet Venutian"), new XElement("zip", 11215)), new XElement("favoriteDrink", "Choco Macchiato"), new XElement("moneySpent", 255), new XElement("visits", 50)), new XElement("person", new XElement("personalInfo", new XElement("name", "Liz Nelson"), new XElement("zip", 11238)), new XElement("favoriteDrink", "Double Cappuccino"), new XElement("moneySpent", 150), new XElement("visits", 35)), new XElement("person", new XElement("personalInfo", new XElement("name", "Matt Franks"), new XElement("zip", 11217)), new XElement("favoriteDrink", "Zesty Lemon Chai"), new XElement("moneySpent", 75), new XElement("visits", 15)), new XElement("person", new XElement("personalInfo", new XElement("name", "Joe Ng"), new XElement("zip", 11217)), new XElement("favoriteDrink", "Banana Split in a Cup"), new XElement("moneySpent", 60), new XElement("visits", 10)), new XElement("person", new XElement("personalInfo", new XElement("name", "Sarah Kalter"), new XElement("zip", 11215)), new XElement("favoriteDrink", "Boring Coffee"), new XElement("moneySpent", 110), new XElement("visits", 15)))); return doc; You can use an XDocument to create an XML file, and that includes XML files you can read and write using DataContractSerializer. An XMLDocument object represents an XML document. It's part of the System.Xml.Linq namespace. Use XElement objects to create elements under the XML tree.
```

<Parallel>
<template #en>

} Microsoft has a lot of great documentation about LINQ and LINQ to XML online. You can read more about LINQ to XML and classes in the System.Xml.Linq namespace here: http://msdn.microsoft.com/en-us/library/bb387098.aspx

</template>
<template #vi>

Truy vấn LINQ đơn giản trên Starbuzz:

</template>
</Parallel>

<h2><span class="hh-en">Save and load XML files</span> <span class="hh-vi">Lưu và tải tệp XML</span></h2>

<Parallel>
<template #en>

You can write an XDocument object to the console or save it to a file, and you can load an XML file into it:

</template>
<template #vi>

LINQ to XML mạnh: ví dụ đọc bài từ blog:

</template>
</Parallel>

```
XDocument doc = GetStarbuzzData(); Console.WriteLine(doc.ToString()); doc.Save("starbuzzData.xml"); XDocument anotherDoc = XDocument.Load("starbuzzData.xml"); The XDocument object's Load() and Save() methods read and write XML files. And its ToString() method renders everything inside it as one big XML document.
```

<h2><span class="hh-en">Query your data</span> <span class="hh-vi">Truy vấn dữ liệu</span></h2>

<Parallel>
<template #en>

Here's a simple LINQ query that queries the Starbuzz data using its XDocument:

</template>
<template #vi>

đã có "using System.Xml.Linq;" và xem output:

</template>
</Parallel>

```
group item.Element("favoriteDrink").Value by item.Element("personalInfo").Element("zip").Value into zipcodeGroup select zipcodeGroup; foreach (var group in zipcodeGroups) Console.WriteLine("{0} favorite drinks in {1}", group.Distinct().Count(), group.Key);
```

```
var data = from item in doc.Descendants("person") select new { drink = item.Element("favoriteDrink").Value, moneySpent = item.Element("moneySpent").Value, zipCode = item.Element("personalInfo").Element("zip").Value }; foreach (var p in data) Console.WriteLine(p.ToString()); And you can do more complex queries too: var zipcodeGroups = from item in doc.Descendants("person") The Descendants() method returns a reference to an object that you can plug right into LINQ. You already know that LINQ lets you call methods and use them as part of the query, and that works really well with the Element() method. Element() returns an XElement object, and you can use its properties to check specific values in your XML document.
```

<h2><span class="hh-en">Read data from an RSS feed</span> <span class="hh-vi">Đọc dữ liệu từ RSS feed</span></h2>

<Parallel>
<template #en>

You can do some pretty powerful things with LINQ to XML. Here's a simple query to read articles from our blog:

</template>
<template #vi>

Sách xây dự án bằng ba công nghệ: Windows Store C#/XAML (nền tảng mới nhất cho app trực quan), WinForms, console; thêm Windows Phone C#/XAML. / Còn một công nghệ desktop nữa VS2012 Desktop hỗ trợ: Windows Presentation Foundation (WPF). Như Windows Store, dựa trên XAML, dùng nhiều cấu trúc, cú pháp giống: Grid, StackPanel, TextBlock, static resource, data binding...

Muốn đưa WPF vào sách lắm nhưng không đủ chỗ. May có tài liệu khác: http://www.headfirstlabs.com/hfcsharp tải WPF Learner's Guide to Head First C#, PDF hướng dẫn xây bản WPF nhiều dự án trong sách, bắt đầu Save the Humans.

</template>
</Parallel>

```
XDocument ourBlog = XDocument.Load("http://www.stellman-greene.com/feed"); Console.WriteLine(ourBlog.Element("rss").Element("channel").Element("title").Value); var posts = from post in ourBlog.Descendants("item") select new { Title = post.Element("title").Value, Date = post.Element("pubDate").Value}; foreach (var post in posts) Console.WriteLine(post.ToString()); The XDocument.Load() method has several overloaded constructors. This one pulls XML data from a URL. We used the URL of our blog, Building Better Software. http://www.stellman-greene.com/ Create a new console application, make sure top, type this query into the Main() method,
```

<Parallel>
<template #en>

you've got "using System.Xml.Linq;" at the and check out what it prints to the console.

</template>
<template #vi>

Thì tải PDF đó, dùng làm lộ trình cho chương 1, 2, 10–16, rồi quay lại xây Windows Store sau nâng cấp. Dù có Windows 8, xây lại bản WPF vẫn đáng.

</template>
</Parallel>

<h2><span class="hh-en">#11. Windows Presentation Foundation</span> <span class="hh-vi">#11. Windows Presentation Foundation</span></h2>

<Parallel>
<template #en>

Throughout the book you've built projects using three different technologies: Windows Store apps in C# and XAML, Microsoft's latest-generation platform for building visual applications; and two different kinds of desktop applications, Windows Forms apps and console apps. And you saw a fourth technology, Windows Phone apps in C# and XAML.

There's another technology for building desktop apps that's supported by Visual Studio 2012 for Windows Desktop. It's called Windows Presentation Foundation (WPF). Like Windows Store apps, it's based on XAML, and it uses many of the same constructions and syntax: Grids, StackPanels, TextBlocks, static resources, data binding, and more.

We would have loved to include WPF apps in this book, but we just didn't have room. Luckily, we have other options for helping you learn. You can go to http://www.headfirstlabs.com/hfcsharp and download the WPF Learner's Guide to Head First C#, a PDF guide that will walk you through building WPF versions of many of the Windows Store apps in this book, starting with Save the Humans from the first chapter.

</template>
<template #vi>

Sách xây dự án bằng ba công nghệ: Windows Store C#/XAML (nền tảng mới nhất cho app trực quan), WinForms, console; thêm Windows Phone C#/XAML. / Còn công nghệ desktop nữa VS2012 hỗ trợ: Windows Presentation Foundation (WPF). Như Windows Store, dựa trên XAML, dùng cấu trúc, cú pháp giống: Grid, StackPanel, TextBlock, static resource, data binding...

Muốn đưa WPF vào lắm nhưng không đủ chỗ. Tại http://www.headfirstlabs.com/hfcsharp tải WPF Learner's Guide to Head First C#, PDF hướng dẫn xây bản WPF nhiều dự án, bắt đầu Save the Humans.

</template>
</Parallel>

<h2><span class="hh-en">Don't have Windows 8? Don't worry! You can still do most of the projects in WPF.</span> <span class="hh-vi">Không có Windows 8? Đừng lo! Vẫn làm được hầu hết dự án bằng WPF.</span></h2>

<Parallel>
<template #en>

Then you definitely want to download that PDF, because you'll be able to use it as an alternate learning path for chapters 1, 2, and 10 through 16, and return to rebuild the projects as Windows Store apps once you've upgraded. And even if you do have Windows 8, it's still a good idea to go back and rebuild the projects as WPF desktop applications.

</template>
<template #vi>

Thì tải PDF đó, dùng làm lộ trình cho chương 1, 2, 10–16, rồi quay lại xây Windows Store sau nâng cấp. Dù có Windows 8, xây lại bản WPF vẫn đáng.

</template>
</Parallel>

<figure id="fig-18-014" data-figs="18.14">
  <img src="/figs-vi/ch18/fig-18-014.jpg" alt="Fig. 18.14" />
  <figcaption><strong>Fig. 18.14</strong> Figure from Appendix: Leftovers — Don't have Windows 8? Don't worry! You can still do most of the projects in WPF.<br><strong>Hình 18.14</strong> Hình từ Phụ lục: Những điều còn bỏ ngỏ — Không có Windows 8? Đừng lo! Vẫn làm được hầu hết dự án bằng WPF.</figcaption>
</figure>

<h2><span class="hh-en">Did you know that C# and the .NET Framework can…</span> <span class="hh-vi">Bạn có biết C# và .NET Framework có thể…</span></h2>

<Parallel>
<template #en>

- ≥ ≥ Give you much more power over your data with advanced LINQ queries?
- ≥ ≥ Access websites and other network resources using built-in classes?
- ≥ ≥ Let you add advanced encryption and security to your programs?
- ≥ ≥ Create complex multithreaded applications?
- ≥ ≥ Let you deploy your classes so that other people can use them?
- ≥ ≥ Use regular expressions to do advanced text searching?
- ≥ ≥ And a whole lot more! You'll be amazed at how powerful C# can be.

</template>
<template #vi>

- ≥ ≥ Cho sức mạnh hơn với LINQ nâng cao? / - ≥ ≥ Truy cập web, tài nguyên mạng bằng lớp dựng sẵn? / - ≥ ≥ Thêm mã hóa, bảo mật nâng cao? / - ≥ ≥ Tạo ứng dụng đa luồng phức tạp? / - ≥ ≥ Deploy lớp cho người khác dùng? / - ≥ ≥ Dùng regex tìm kiếm văn bản nâng cao? / - ≥ ≥ Và còn nhiều nữa! Bạn sẽ ngạc nhiên vì C# mạnh thế nào.

</template>
</Parallel>

<figure id="fig-18-015" data-figs="18.15">
  <img src="/figs-vi/ch18/fig-18-015.jpg" alt="Fig. 18.15" />
  <figcaption><strong>Fig. 18.15</strong> Figure from Appendix: Leftovers — Did you know that C# and the .NET Framework can…<br><strong>Hình 18.15</strong> Hình từ Phụ lục: Những điều còn bỏ ngỏ — Bạn có biết C# và .NET Framework có thể…</figcaption>
</figure>

<figure id="fig-18-016" data-figs="18.16">
  <img src="/figs-vi/ch18/fig-18-016.jpg" alt="Fig. 18.16" />
  <figcaption><strong>Fig. 18.16</strong> Figure from Appendix: Leftovers — Did you know that C# and the .NET Framework can…<br><strong>Hình 18.16</strong> Hình từ Phụ lục: Những điều còn bỏ ngỏ — Bạn có biết C# và .NET Framework có thể…</figcaption>
</figure>

<h2><span class="hh-en">There's a great book that explains it all!</span> <span class="hh-vi">Có một cuốn sách tuyệt giải thích tất cả!</span></h2>

<Parallel>
<template #en>

It's called C# 5.0 in a Nutshell by Joseph Albahari and Ben Albahari, and it's a thorough guide to everything that C# has to offer. You'll learn about advanced C# language features, you'll see all of the essential .NET Framework classes and tools, and you'll learn more about what's really going on under the hood of C#.

Check it out at: http://www.oreilly.com/.

</template>
<template #vi>

Cuốn C# 5.0 in a Nutshell của Joseph Albahari, Ben Albahari, hướng dẫn toàn diện mọi C#: tính năng ngôn ngữ nâng cao, lớp, công cụ .NET, bên trong C#. / Xem tại http://www.oreilly.com/.

</template>
</Parallel>
