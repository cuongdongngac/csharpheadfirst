---
title: "Chapter 14: Querying data and building apps with LINQ"
description: "Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ"
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 13: Captain Amazing: Sự sụp đổ của đối tượng</span><span class=\"nav-en\">Chapter 13: Captain Amazing: The Death of the Object</span></span>"
  link: "/ch13/captain-amazing"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 15: Sự kiện và Ủy quyền</span><span class=\"nav-en\">Chapter 15: Events and delegates</span></span>"
  link: "/ch15/events-and-delegates"
---

<h1><span class="hh-en">Chapter 14: Querying data and building apps with LINQ</span> <span class="hh-vi">Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ</span></h1>

<h2><span class="hh-en">querying data and building apps with LINQ 14</span> <span class="hh-vi">querying data and building apps with LINQ 14</span></h2>

<h2><span class="hh-en">Get control of your data</span> <span class="hh-vi">Kiểm soát dữ liệu của bạn</span></h2>

<Parallel>
<template #en>

So if you take the first word from this article, and the second word in that list, and add it to the fifth word over here…you get secret messages from the government!

</template>
<template #vi>

Nên nếu lấy chữ đầu bài này, chữ thứ hai danh sách kia, cộng chữ thứ năm ở đây… bạn có mật thư chính phủ!

</template>
</Parallel>

<figure id="fig-14-001" data-figs="14.1">
  <img src="/figs-vi/ch14/fig-14-001.jpg" alt="Fig. 14.1" />
  <figcaption><strong>Fig. 14.1</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Get control of your data<br><strong>Hình 14.1</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Kiểm soát dữ liệu của bạn</figcaption>
</figure>

<h2><span class="hh-en">It's a data-driven world…it's good to know how to live in it.</span> <span class="hh-vi">Đây là thế giới dữ liệu… biết cách sống trong đó là lợi thế.</span></h2>

<Parallel>
<template #en>

Gone are the days when you could program for days, even weeks, without dealing with loads of data. Today, everything is about data. And that's where LINQ comes in. LINQ not only lets you query data in a simple, intuitive way, but it lets you group data and merge data from different data sources. And once you've wrangled your data into manageable chunks, your Windows Store apps have controls for navigating data that let your users navigate, explore, and even zoom into the details.

</template>
<template #vi>

Đã qua rồi thời bạn lập trình hàng ngày, hàng tuần mà không đụng đống dữ liệu. Ngày nay mọi thứ đều là dữ liệu. Đó là lúc LINQ vào cuộc. LINQ không chỉ truy vấn dữ liệu đơn giản, trực quan, mà còn nhóm và ghép dữ liệu từ nhiều nguồn. Dữ liệu gọn lại rồi, ứng dụng Windows Store có điều khiển duyệt dữ liệu cho người dùng đi, khám phá, thậm chí phóng to xem chi tiết.

</template>
</Parallel>

<h2><span class="hh-en">Jimmy's a Captain Amazing super-fan...</span> <span class="hh-vi">Jimmy là fan cuồng Captain Amazing...</span></h2>

<Parallel>
<template #en>

Meet Jimmy, one of the most prolific collectors of Captain Amazing comics, graphic novels, and paraphernalia. He knows all the Captain trivia, he's got props from all the movies, and he's got a comic collection that can only be described as, well, amazing.

</template>
<template #vi>

Gặp Jimmy, một trong những fan sưu tầm truyện, tiểu thuyết đồ họa và đồ lưu niệm Captain Amazing cuồng nhất. Anh thuộc mọi giai thoại Captain, có đạo cụ từ mọi phim, và bộ sưu tập chỉ có thể gọi là… amazing.

</template>
</Parallel>

<figure id="fig-14-002" data-figs="14.2">
  <img src="/figs-vi/ch14/fig-14-002.jpg" alt="Fig. 14.2" />
  <figcaption><strong>Fig. 14.2</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Jimmy's a Captain Amazing super-fan...<br><strong>Hình 14.2</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Jimmy là fan cuồng Captain Amazing...</figcaption>
</figure>

<h2><span class="hh-en">…but his collection's all over the place</span> <span class="hh-vi">…nhưng bộ sưu tập của anh thì rối tung</span></h2>

<figure id="fig-14-003" data-figs="14.3">
  <img src="/figs-vi/ch14/fig-14-003.jpg" alt="Fig. 14.3" />
  <figcaption><strong>Fig. 14.3</strong> Figure from Chapter 14: Querying data and building apps with LINQ — …but his collection's all over the place<br><strong>Hình 14.3</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — …nhưng bộ sưu tập của anh thì rối tung</figcaption>
</figure>

<h2><span class="hh-en">LINQ can pull data from multiple sources</span> <span class="hh-vi">LINQ lấy dữ liệu từ nhiều nguồn</span></h2>

<Parallel>
<template #en>

LINQ to the rescue! LINQ (or Language Integrated Query) is a flexible feature of C# that lets you write queries to pull data out of a collection. But LINQ also lets you work with more than just collections-in fact, you can use it to query any object that implements the IEnumerable&lt;T&gt; interface.

So let's use LINQ to help Jimmy get a handle on his comic book collection.

</template>
<template #vi>

LINQ cứu cánh! LINQ (Language Integrated Query — Truy vấn Tích hợp Ngôn ngữ) là tính năng linh hoạt của C# cho viết truy vấn lấy dữ liệu từ tập hợp. Không chỉ tập hợp: dùng được với mọi đối tượng triển khai IEnumerable&lt;T&gt;.

Vậy dùng LINQ giúp Jimmy quản lý bộ truyện.

</template>
</Parallel>

<figure id="fig-14-004" data-figs="14.4">
  <img src="/figs-vi/ch14/fig-14-004.jpg" alt="Fig. 14.4" />
  <figcaption><strong>Fig. 14.4</strong> Figure from Chapter 14: Querying data and building apps with LINQ — LINQ can pull data from multiple sources<br><strong>Hình 14.4</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — LINQ lấy dữ liệu từ nhiều nguồn</figcaption>
</figure>

<Parallel>
<template #en>

LINQ works with pretty much every kind of data source you could use in .NET. Your code needs a using System.Linq; line at the top of your file, but that's it. Even better, the IDE automatically puts a reference to LINQ in the header of the class files it creates.

</template>
<template #vi>

LINQ làm việc với hầu hết mọi nguồn dữ liệu trong .NET. Code cần using System.Linq; đầu tệp, thế thôi. Hay hơn, IDE tự thêm tham chiếu LINQ vào đầu tệp lớp nó tạo.

</template>
</Parallel>

<h2><span class="hh-en">.NET collections are already set up for LINQ</span> <span class="hh-vi">Tập hợp .NET đã sẵn sàng cho LINQ</span></h2>

<Parallel>
<template #en>

All of the collection types in .NET implement the IEnumerable&lt;T&gt; interface, which you learned about in Chapter 8. But take a minute to get a refresher: type System.Collections.Generic.IEnumerable&lt;int&gt; into your IDE window, right-click on the line, and select Go To Definition (or press F12). You'll see that the IEnumerable interface defines a GetEnumerator() method:

Notice how IEnumerable&lt;T&gt; extends an interface called IEnumerable? Use Go To Definition to explore it, too.

</template>
<template #vi>

Mọi tập hợp .NET triển khai IEnumerable&lt;T&gt; (học Chương 8). Ôn lại: gõ System.Collections.Generic.IEnumerable&lt;int&gt; vào IDE, chuột phải Go To Definition (F12), thấy giao diện định nghĩa GetEnumerator():

Chú ý IEnumerable&lt;T&gt; mở rộng IEnumerable — dùng Go To Definition khám phá luôn.

</template>
</Parallel>

```
namespace System.Collections.Generic { interface IEnumerable<T> : IEnumerable { // Summary: // Returns an enumerator that iterates through the collection. // // Returns: // A System.Collections.Generic.IEnumerator<T> that can be // used to iterate through the collection. IEnumerator<T> GetEnumerator(); } }
```

<Parallel>
<template #en>

This method requires your object to define a way to move through the elements in it, one element at a time. That's all LINQ requires as a prerequisite. If you can move through a list of data, item by item, then you can implement IEnumerable&lt;T&gt;, and LINQ can query the collection.

This is the only method in the interface. Each collection implements this method. You could create your own kind of object that implemented IEnumerable&lt;T&gt; too…and if you did, you could use LINQ with your object.

</template>
<template #vi>

Phương thức này bắt đối tượng định nghĩa cách duyệt từng phần tử. Đó là điều kiện duy nhất LINQ cần. Duyệt được từng mục thì triển khai IEnumerable&lt;T&gt;, LINQ truy vấn được.

Đó là phương thức duy nhất trong giao diện. Mỗi tập hợp tự triển khai. Bạn cũng tự tạo lớp triển khai IEnumerable&lt;T&gt; dùng LINQ được.

</template>
</Parallel>

<figure id="fig-14-005" data-figs="14.5">
  <img src="/figs-vi/ch14/fig-14-005.jpg" alt="Fig. 14.5" />
  <figcaption><strong>Fig. 14.5</strong> Figure from Chapter 14: Querying data and building apps with LINQ — .NET collections are already set up for LINQ<br><strong>Hình 14.5</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Tập hợp .NET đã sẵn sàng cho LINQ</figcaption>
</figure>

<Parallel>
<template #en>

Behind the Scenes LINQ uses extension methods to let you query, sort, and update data. Check it out for yourself. Create an int array called linqtest, put some numbers in the array, and then type this line of code (don't worry, you'll learn what it does in a minute):

</template>
<template #vi>

Phía sau LINQ dùng extension methods truy vấn, sắp xếp, cập nhật dữ liệu. Tự kiểm: tạo mảng int linqtest, nhập số, gõ dòng (đừng lo, sẽ giải thích sau):

</template>
</Parallel>

```
IEnumerable<int> result = from i in linqtest where i < 3 select i;
```

<Parallel>
<template #en>

Now comment out the using System.Linq; line up in the header of the file you've created. When you try to rebuild the solution, you'll see that this line doesn't compile anymore. The methods you're calling when you use LINQ are just extension methods that are being used to extend the array.

Now you can see why extension methods were so important in Chapter 13…they let .NET (and you) add all kinds of cool behavior to existing types.

</template>
<template #vi>

Giờ comment dòng using System.Linq; ở đầu tệp. Rebuild không biên dịch được nữa. Phương thức gọi khi dùng LINQ chính là extension mở rộng mảng.

Hiểu vì sao extension quan trọng ở Chương 13… chúng cho .NET (và bạn) thêm hành vi vào kiểu có sẵn.

</template>
</Parallel>

<h2><span class="hh-en">LINQ makes queries easy</span> <span class="hh-vi">LINQ làm truy vấn dễ dàng</span></h2>

<Parallel>
<template #en>

Here's a simple example of LINQ syntax. It selects all the numbers in an int array that are under 37 and puts those numbers in ascending order. It does that using four clauses that tell it what object to query, what criteria to use to determine which of its members to select, how to sort the results, and how the results should be returned.

</template>
<template #vi>

Ví dụ cú pháp LINQ: chọn mọi số trong mảng int nhỏ hơn 37, xếp tăng dần. Dùng bốn mệnh đề: nguồn, tiêu chí chọn, cách sắp, cách trả kết quả.

</template>
</Parallel>

<figure id="fig-14-006" data-figs="14.6">
  <img src="/figs-vi/ch14/fig-14-006.jpg" alt="Fig. 14.6" />
  <figcaption><strong>Fig. 14.6</strong> Figure from Chapter 14: Querying data and building apps with LINQ — LINQ makes queries easy<br><strong>Hình 14.6</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — LINQ làm truy vấn dễ dàng</figcaption>
</figure>

<Parallel>
<template #en>

var is a keyword that tells the compiler to figure out the type of a variable at compilation time. .NET detects the type from the type of the local variable that you're using LINQ to query. When you build your solution, the compiler will replace var with the right type for the data you're working with.

</template>
<template #vi>

var báo trình biên dịch tự suy kiểu biến lúc biên dịch. .NET suy từ kiểu nguồn đang truy vấn. Build xong trình biên dịch thay var bằng kiểu đúng.

</template>
</Parallel>

<h2><span class="hh-en">var</span> <span class="hh-vi">var</span></h2>

<Parallel>
<template #en>

In the example above, when this line is compiled:

The compiler replaces "var" with this: var result = from v in values IEnumerable&lt;int&gt;

And while we're on the subject of interfaces for collections, remember how we talked about how IEnumerable&lt;T&gt; is the interface that supports iteration? A lot of these great LINQ queries are implemented via extension methods that extend IEnumerable&lt;T&gt;, so you'll see that interface a lot.

</template>
<template #vi>

Ví dụ trên, dòng này khi biên dịch: / Trình biên dịch thay "var" bằng: var result = from v in values IEnumerable&lt;int&gt;

Nhân tiện nhớ IEnumerable&lt;T&gt; hỗ trợ duyệt? Nhiều truy vấn LINQ là extension mở rộng IEnumerable&lt;T&gt;, nên gặp giao diện này hoài.

</template>
</Parallel>

<h2><span class="hh-en">LINQ is simple, but your queries don't have to be</span> <span class="hh-vi">LINQ thì đơn giản, nhưng truy vấn của bạn không nhất thiết phải vậy</span></h2>

<Parallel>
<template #en>

Jimmy just sold his start-up that sells apps in the Windows Store to a big investor, and wants to take some of his profits and buy the most rare and expensive issues of Captain Amazing that he can find. How can LINQ help him scour his data and figure out which comics are the most expensive?

</template>
<template #vi>

Jimmy vừa bán startup bán ứng dụng Windows Store cho nhà đầu tư lớn, muốn lợi nhuận mua số Captain Amazing hiếm, đắt nhất. LINQ giúp lục dữ liệu tìm truyện đắt nhất thế nào?

</template>
</Parallel>

<Parallel>
<template #en>

Jimmy downloaded a list of Captain Amazing issues from a Captain Amazing fan page. He put them in a List&lt;T&gt; of Comic objects that have two fields, Name and Issue. class Comic { public string Name { get; set; } public int Issue { get; set; } } Jimmy used object initializers and a collection initializer to build his catalog: private static IEnumerable&lt;Comic&gt; BuildCatalog() { return new List&lt;Comic&gt; { new Comic { Name = "Johnny America vs. the Pinko", Issue = 6 }, new Comic { Name = "Rock and Roll (limited edition)", Issue = 19 }, new Comic { Name = "Woman's Work", Issue = 36 }, new Comic { Name = "Hippie Madness (misprinted)", Issue = 57 }, new Comic { Name = "Revenge of the New Wave Freak (damaged)", Issue = 68 }, new Comic { Name = "Black Monday", Issue = 74 }, new Comic { Name = "Tribal Tattoo Madness", Issue = 83 }, new Comic { Name = "The Death of an Object", Issue = 97 }, }; } 1 Issue #74 of Captain Amazing is called "Black Monday." There's no special reason this method is static, other than to make it easy to call from a console application's entry point method. Take a minute and flip to leftover #7 in the appendix to learn We left the () parentheses off of the collection and object initializers after &lt;Comic&gt;, because you don't need 'em. about a really useful bit of syntax that could come in handy here. This is a great opportunity to experiment!

</template>
<template #vi>

Jimmy tải danh sách số Captain Amazing từ fan page vào List&lt;T&gt; Comic gồm Name, Issue.

class Comic { public string Name { get; set; } public int Issue { get; set; } } Jimmy dùng object initializer, collection initializer:

private static IEnumerable&lt;Comic&gt; BuildCatalog() { return new List&lt;Comic&gt; { new Comic { Name = "Johnny America vs. the Pinko", Issue = 6 }, new Comic { Name = "Rock and Roll (limited edition)", Issue = 19 }, new Comic { Name = "Woman's Work", Issue = 36 }, new Comic { Name = "Hippie Madness (misprinted)", Issue = 57 }, new Comic { Name = "Revenge of the New Wave Freak (damaged)", Issue = 68 }, new Comic { Name = "Black Monday", Issue = 74 }, new Comic { Name = "Tribal Tattoo Madness", Issue = 83 }, new Comic { Name = "The Death of an Object", Issue = 97 }, }; } 1 Số 74 tên "Black Monday". Static chỉ để dễ gọi từ Main console. Lật leftover #7 xem cú pháp hữu ích. Bỏ () sau &lt;Comic&gt; được. Thử nghiệm thoải mái!

</template>
</Parallel>

<figure id="fig-14-007" data-figs="14.7">
  <img src="/figs-vi/ch14/fig-14-007.jpg" alt="Fig. 14.7" />
  <figcaption><strong>Fig. 14.7</strong> Figure from Chapter 14: Querying data and building apps with LINQ — LINQ is simple, but your queries don't have to be<br><strong>Hình 14.7</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — LINQ thì đơn giản, nhưng truy vấn của bạn không nhất thiết phải vậy</figcaption>
</figure>

```
you are here 4 655 Luckily, there's a thriving marketplace for Captain Amazing comics on Greg's List, a website where people sell used comics. Jimmy knows that issue #57, "Hippie Madness," was misprinted and that almost all of the run was destroyed by the publisher, and he found that a rare copy recently sold on Greg's List for $13,525. After a few hours of searching, Jimmy was able to build a Dictionary<> that mapped issue numbers to values. private static Dictionary<int, decimal> GetPrices() { return new Dictionary<int, decimal> { { 6, 3600M }, { 19, 500M }, { 36, 650M }, { 57, 13525M }, { 68, 250M }, { 74, 75M }, { 83, 25.75M }, { 97, 35.25M }, }; } 2 Look closely at the LINQ query on page 654, then look at Jimmy's methods on this page. What do you think he would put into a query to find the most expensive issues? Issue #57 is worth $13,525. Remember this syntax for collection initializers for dictionaries from Chapter 8?
```

<figure id="fig-14-008" data-figs="14.8">
  <img src="/figs-vi/ch14/fig-14-008.jpg" alt="Fig. 14.8" />
  <figcaption><strong>Fig. 14.8</strong> Figure from Chapter 14: Querying data and building apps with LINQ — LINQ is simple, but your queries don't have to be<br><strong>Hình 14.8</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — LINQ thì đơn giản, nhưng truy vấn của bạn không nhất thiết phải vậy</figcaption>
</figure>

<h2><span class="hh-en">Anatomy of a query</span> <span class="hh-vi">Giải phẫu một truy vấn</span></h2>

<Parallel>
<template #en>

Jimmy could analyze his comic book data with one LINQ query. The where clause tells LINQ which items from the collection should be included in the results. But that clause doesn't have to be just a simple comparison. It can include any valid C# expression-like using the values dictionary to tell it to return only comics worth more than $500. And the orderby clause works the same way-we can tell LINQ to order the comics by their value.

IEnumerable&lt;Comic&gt; comics = BuildCatalog();

Dictionary&lt;int, decimal&gt; values = GetPrices(); var mostExpensive = You can choose any name you want when you use a from clause. We chose "comic."

The LINQ query pulls Comic objects out of the comics list, using the data in the values dictionary to decide which comics to select.

</template>
<template #vi>

Một truy vấn LINQ phân tích xong dữ liệu. where chọn mục đưa vào kết quả, không chỉ so sánh đơn giản mà dùng cả từ điển values chỉ lấy truyện > 500 đô. orderby cũng vậy, xếp theo giá.

IEnumerable&lt;Comic&gt; comics = BuildCatalog();

Dictionary&lt;int, decimal&gt; values = GetPrices(); var mostExpensive = Chọn tên gì trong from cũng được, ở đây "comic". / Truy vấn lấy Comic từ comics, dùng values quyết định chọn.

</template>
</Parallel>

<Parallel>
<template #en>

The first clause in the query is the from clause. This one tells LINQ to query the comics collection, and that the name comic will be used in the query to specify how to treat each individual piece of data in the collection. from comic in comics where values[comic.Issue] &gt; 500 orderby values[comic.Issue] descending select comic;

The name comic was defined in the from clause specifically so it could be used in the where and orderby clauses. foreach (Comic comic in mostExpensive)

Console.WriteLine("{0} is worth {1:c}", The where and orderby clauses can include ANY C# statement, so we can use the values dictionary to select only those comics worth more than $500, and we can sort the results so the most expensive ones come first.

</template>
<template #vi>

Mệnh đề đầu là from: bảo LINQ truy vấn comics, tên comic đại diện từng mục.

from comic in comics where values[comic.Issue] > 500 orderby values[comic.Issue] descending select comic;

comic định nghĩa ở from để dùng trong where, orderby.

foreach (Comic comic in mostExpensive) / where, orderby dùng được MỌI biểu thức C#, chọn >500 đô, xếp đắt nhất trước.

</template>
</Parallel>

<Parallel>
<template #en>

When you add "{1:c}" to the WriteLine output, that tells it to print the second parameter in the local currency format. comic.Name, values[comic.Issue]);

The query returned its results into an IEnumerable&lt;T&gt; called mostExpensive. The select clause determines what goes into the results-since it selected comic, the query returned Comic objects.

</template>
<template #vi>

Thêm "{1:c}" vào WriteLine in tham số hai dạng tiền tệ địa phương.

comic.Name, values[comic.Issue]);

Kết quả vào IEnumerable&lt;Comic&gt; mostExpensive; select comic nên trả đối tượng Comic.

</template>
</Parallel>

<h2><span class="hh-en">Output:</span> <span class="hh-vi">Kết quả:</span></h2>

<Parallel>
<template #en>

Hippie Madness (misprinted) is worth $13,525.00 Johnny America vs. the Pinko is worth $3,600.00 Woman's Work is worth $650.00 We're showing you each LINQ query in this chapter twice: first in a console app to help you see how it works, then in a larger Windows Store app so you can see how a LINQ query works in context-because your brain keeps track of things things better in context!

</template>
<template #vi>

Hippie Madness (misprinted) trị $13.525,00 Johnny America vs. the Pinko $3.600,00 Woman's Work $650,00 Mỗi truy vấn trình bày hai lần: console để hiểu cơ chế, rồi ứng dụng Windows Store để thấy ngữ cảnh — não nhớ tốt hơn trong ngữ cảnh!

</template>
</Parallel>

<figure id="fig-14-009" data-figs="14.9">
  <img src="/figs-vi/ch14/fig-14-009.jpg" alt="Fig. 14.9" />
  <figcaption><strong>Fig. 14.9</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Output:<br><strong>Hình 14.9</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Kết quả:</figcaption>
</figure>

<Parallel>
<template #en>

There are a lot of other differences between LINQ and SQL too, but you don't need to delve into them just yet in order to start working with LINQ right now! Just approach it with an open mind, and don't expect it to work the way SQL works.

I don't buy this. I know SQL already! isn't writing a LINQ query just like writing SQL?

Don't worry if you've never used SQL-you don't need to know anything about it to work with LINQ. But if you're curious, check out "Head First SQL."

</template>
<template #vi>

Nhiều khác biệt LINQ vs. SQL nữa, nhưng chưa cần đào sâu để bắt đầu. Cứ mở lòng, đừng mong LINQ chạy như SQL.

Tôi không mua. Tôi biết SQL rồi! Viết LINQ chẳng phải viết SQL à? / Đừng lo nếu chưa dùng SQL — không cần biết gì về SQL để dùng LINQ. Nếu tò mò, xem Head First SQL.

</template>
</Parallel>

<h2><span class="hh-en">LINQ may look like SQL, but it doesn't work like SQL.</span> <span class="hh-vi">LINQ có thể giống SQL, nhưng không chạy như SQL.</span></h2>

<Parallel>
<template #en>

If you've done a lot of work with SQL, it may be tempting to dismiss all this LINQ stuff as intuitive and obvious-and you wouldn't be alone, because a lot of developers make that mistake. It's true that LINQ uses the select, from, where, descending, and join keywords, which are borrowed from SQL. But LINQ is very different from SQL, and if you try to think about LINQ the way you think about SQL, you'll end up with code that doesn't do what you expect.

One big difference between the two is that SQL operates on tables, which are very different from enumerable objects. One really important difference is that SQL tables don't have an order, but enumerable objects do. When you execute a SQL select against a table, you can be sure that the table is not going to be updated. SQL has all sorts of built-in data security that you can trust.

</template>
<template #vi>

Nếu làm SQL nhiều, dễ coi LINQ là hiển nhiên — nhiều dev mắc lỗi đó. LINQ dùng select, from, where, descending, join mượn từ SQL, nhưng khác rất nhiều; nghĩ LINQ như SQL sẽ ra code sai.

Khác lớn: SQL thao tác bảng, rất khác đối tượng liệt kê được. Bảng SQL không có thứ tự, đối tượng liệt kê có. Chạy select trên bảng, chắc chắn bảng không bị cập nhật. SQL có bảo mật dữ liệu sẵn.

</template>
</Parallel>

<Parallel>
<template #en>

If you want to get to the nuts and bolts: SQL queries are set operations, which means they don't examine the rows in the table in any predictable order. A collection, on the other hand, can store anything-values, structs, objects, etc.-and enumerable objects, or sequences, have a specific order. (A table's rows aren't in any particular order until you make a SQL query that orders them; items inside a list, on the other hand, are in order.) And LINQ lets you perform any operation that's supported by whatever happens to be in the sequence-it can even call methods on the objects in the sequence. And LINQ loops through the sequence, which means that it does its operations in a specific order. That may not seem all that important, but if you're used to dealing with SQL, it means your LINQ queries will surprise you if you expect them to act like SQL.

</template>
<template #vi>

Kỹ hơn: truy vấn SQL là phép tập hợp, không duyệt hàng theo thứ tự đoán trước. Tập hợp lưu mọi thứ (giá trị, struct, object), dãy liệt kê có thứ tự (hàng bảng vô thứ tự tới khi ORDER BY; mục list có thứ tự). LINQ thực hiện mọi thao tác phần tử hỗ trợ, kể cả gọi phương thức trên đối tượng, và duyệt theo thứ tự. Nghe không quan trọng, nhưng với người quen SQL, LINQ sẽ gây bất ngờ.

</template>
</Parallel>

<h2><span class="hh-en">Jimmy could use some help</span> <span class="hh-vi">Jimmy cần giúp đỡ</span></h2>

<Parallel>
<template #en>

Let's help Jimmy out by building him a Windows Store app to help him manage his comic collection-and to show him just how useful LINQ can be when it comes to data.

</template>
<template #vi>

Giúp Jimmy xây ứng dụng Windows Store quản lý bộ truyện — cho anh thấy LINQ hữu ích với dữ liệu thế nào.

</template>
</Parallel>

<figure id="fig-14-010" data-figs="14.10">
  <img src="/figs-vi/ch14/fig-14-010.jpg" alt="Fig. 14.10" />
  <figcaption><strong>Fig. 14.10</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Jimmy could use some help<br><strong>Hình 14.10</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Jimmy cần giúp đỡ</figcaption>
</figure>

<h2><span class="hh-en">Windows Store apps use page-based navigation</span> <span class="hh-vi">Ứng dụng Windows Store điều hướng theo trang</span></h2>

<Parallel>
<template #en>

Open up the toolbox and find a XAML equivalent of the WinForms TabControl. Can't find it? That's not an accident. Tabs are a staple of desktop applications, but when you're not using them they can clutter up the screen. Windows store apps use a navigation system that's based on pages, which can reduce that clutter and provide a more intuitive interface for your program.

</template>
<template #vi>

Mở toolbox tìm TabControl phiên bản XAML. Không có? Không phải lỗi. Tab là chủ lực desktop, nhưng lắm lúc rối màn. Ứng dụng Windows Store điều hướng theo trang, giảm rối, giao diện trực quan hơn.

</template>
</Parallel>

<figure id="fig-14-011" data-figs="14.11">
  <img src="/figs-vi/ch14/fig-14-011.jpg" alt="Fig. 14.11" />
  <figcaption><strong>Fig. 14.11</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Windows Store apps use page-based navigation<br><strong>Hình 14.11</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Ứng dụng Windows Store điều hướng theo trang</figcaption>
</figure>

<Parallel>
<template #en>

When your app navigates to another page, the back button becomes visible, and Jimmy can use it to navigate back to the previous page.

Read more about navigation design for Windows Store apps here: http://msdn.microsoft.com/en-us/library/windows/apps/hh761500.aspx

</template>
<template #vi>

Khi app chuyển trang, nút Back hiện, Jimmy bấm về trang trước.

Đọc thêm thiết kế điều hướng: http://msdn.microsoft.com/en-us/library/windows/apps/hh761500.aspx

</template>
</Parallel>

<h2><span class="hh-en">Use the IDE to explore app page navigation</span> <span class="hh-vi">Dùng IDE khám phá điều hướng trang</span></h2>

<Parallel>
<template #en>

Here's another chance to use the IDE as a learning tool. Go to any Windows Store app that you've built and open up App.xaml.cs. That's your main application file, and every Windows Store app has one. It's a subclass of a class called Application in the Windows.UI.Xaml namespace, and it's always in a file named App.xaml. Your app's Application object initializes the app, and manages app lifetime: launching, suspending, and resuming. And it does another really useful thing: it creates a Frame object (from Windows.UI.Xaml.Controls), which is what your app uses to support navigation in your XAML pages.

Find the OnLaunched() method in your App class. It's run every time your app is launched, and it sets up the frame:

</template>
<template #vi>

Lại dùng IDE làm công cụ học. Mở ứng dụng Windows Store đã xây, mở App.xaml.cs — tệp ứng dụng chính, mọi app đều có. Kế thừa Application trong Windows.UI.Xaml, luôn nằm trong App.xaml. Đối tượng Application khởi tạo app, quản lý vòng đời: khởi chạy, tạm ngưng, tiếp tục. Nó tạo Frame (Windows.UI.Xaml.Controls) để điều hướng trang XAML.

Tìm OnLaunched(), chạy mỗi lần khởi động, thiết lập frame:

</template>
</Parallel>

```
When you delete MainPage.xaml and replace it with a Basic Page with the same name, you're adding a new MainPage class to replace the one you removed, so the Navigate() method can create an instance of your newly added page instead of the default one. Use the "Go To Definition" menu option to explore the Window and Frame classes that represent the main window of the current application and the navigation frame. This is where the app creates a new navigation frame that will contain all of your app's pages. This is how the app brings up your main page. The Frame.Navigate() method creates a new instance of a page and then displays its contents. The typeof keyword returns the type of a class, so that's how it knows what page type to instantiate.
```

<Parallel>
<template #en>

Your apps can use the same Frame.Navigate() method to navigate between pages, too. Every XAML page has a property called Frame. If you were to add a page called AnotherPage to your app, here's how you'd navigate to it. Notice the argument query passed to Navigate(). That's a parameter being passed to the newly created page.

Flip to leftover #5 in the appendix to learn more about the typeof keyword.

</template>
<template #vi>

App dùng Frame.Navigate() để chuyển trang. Mỗi trang XAML có thuộc tính Frame. Thêm AnotherPage, chuyển thế này. Chú ý tham số query truyền vào Navigate(), là đối số cho trang mới.

Lật leftover #5 xem thêm typeof.

</template>
</Parallel>

```
if (this.Frame != null) this.Frame.Navigate(typeof(AnotherPage), query);
```

<Parallel>
<template #en>

If you add a page called AnotherPage, the IDE adds the AnotherPage class to your project, and this code will navigate to a new instance of AnotherPage, passing it "query" as an argument.

</template>
<template #vi>

Thêm AnotherPage, IDE thêm lớp vào dự án, code chuyển tới instance mới truyền "query".

</template>
</Parallel>

<h2><span class="hh-en">Start building Jimmy an app</span> <span class="hh-vi">Bắt đầu xây ứng dụng cho Jimmy</span></h2>

<Parallel>
<template #en>

You'll build an app that uses page navigation to execute different LINQ queries, starting with the two queries that you've seen so far.

</template>
<template #vi>

Bạn xây app điều hướng trang để chạy các truy vấn LINQ khác nhau, bắt đầu từ hai truy vấn đã thấy.

</template>
</Parallel>

<h2><span class="hh-en">Create a new Windows Store app project. 1</span> <span class="hh-vi">Tạo dự án Windows Store mới. 1</span></h2>

<Parallel>
<template #en>

Use the Blank App template, delete the MainPage.xaml file, and add a new Basic Page called MainPage.xaml. Then add another Basic Page called QueryDetail.xaml. Don't forget to choose Rebuild Solution from the Build menu before you go on to step #2.

</template>
<template #vi>

Dùng Blank App, xóa MainPage.xaml thêm Basic Page MainPage.xaml. Thêm Basic Page QueryDetail.xaml. Nhớ Rebuild Solution trước bước #2.

</template>
</Parallel>

<h2><span class="hh-en">Add the Comic class. 2</span> <span class="hh-vi">Thêm lớp Comic. 2</span></h2>

<Parallel>
<template #en>

You already saw the Comic class from a few pages ago, so go ahead and add that class to your project.

</template>
<template #vi>

Nhớ lớp Comic vài trang trước? Thêm vào dự án.

</template>
</Parallel>

```
class Comic { public string Name { get; set; } public int Issue { get; set; } }
```

<h2><span class="hh-en">Add the ComicQuery class. 3</span> <span class="hh-vi">Thêm lớp ComicQuery. 3</span></h2>

<Parallel>
<template #en>

You'll need this class to represent a query, and when this app is done you'll have one instance of ComicQuery for each LINQ query in the chapter. Have a look at the screenshot two pages ago. Each of the queries has an icon, so you'll need a way to represent that in your class. You'll do that using a BitmapImage object. BitmapImage is in the Windows.UI.Xaml.Media.Imaging namespace, so you'll need a using statement at the top of your class.

</template>
<template #vi>

Cần lớp đại diện truy vấn; xong app sẽ có một ComicQuery cho mỗi LINQ trong chương. Nhìn ảnh hai trang trước: mỗi truy vấn có biểu tượng, dùng BitmapImage trong Windows.UI.Xaml.Media.Imaging, cần using.

</template>
</Parallel>

<figure id="fig-14-012" data-figs="14.12">
  <img src="/figs-vi/ch14/fig-14-012.jpg" alt="Fig. 14.12" />
  <figcaption><strong>Fig. 14.12</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Add the ComicQuery class. 3<br><strong>Hình 14.12</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Thêm lớp ComicQuery. 3</figcaption>
</figure>

<figure id="fig-14-013" data-figs="14.13">
  <img src="/figs-vi/ch14/fig-14-013.jpg" alt="Fig. 14.13" />
  <figcaption><strong>Fig. 14.13</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Add the ComicQuery class. 3<br><strong>Hình 14.13</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Thêm lớp ComicQuery. 3</figcaption>
</figure>

```
using Windows.UI.Xaml.Media.Imaging; class ComicQuery { public string Title { get; private set; } public string Subtitle { get; private set; } public string Description { get; private set; } public BitmapImage Image { get; private set; } public ComicQuery(string title, string subtitle, string description, BitmapImage image) { Title = title; Subtitle = subtitle; Description = description; Image = image; } } You can put the using statement inside of the namespace declaration in your .cs file if you want.
```

<figure id="fig-14-014" data-figs="14.14">
  <img src="/figs-vi/ch14/fig-14-014.jpg" alt="Fig. 14.14" />
  <figcaption><strong>Fig. 14.14</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Add the ComicQuery class. 3<br><strong>Hình 14.14</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Thêm lớp ComicQuery. 3</figcaption>
</figure>

<figure id="fig-14-015" data-figs="14.15">
  <img src="/figs-vi/ch14/fig-14-015.jpg" alt="Fig. 14.15" />
  <figcaption><strong>Fig. 14.15</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Add the ComicQuery class. 3<br><strong>Hình 14.15</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Thêm lớp ComicQuery. 3</figcaption>
</figure>

```
}
```

<figure id="fig-14-016" data-figs="14.16">
  <img src="/figs-vi/ch14/fig-14-016.jpg" alt="Fig. 14.16" />
  <figcaption><strong>Fig. 14.16</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Add the ComicQuery class. 3<br><strong>Hình 14.16</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Thêm lớp ComicQuery. 3</figcaption>
</figure>

```
using System.Collections.ObjectModel; using Windows.UI.Xaml.Media.Imaging; class ComicQueryManager { public ObservableCollection<ComicQuery> AvailableQueries { get; private set; } public ObservableCollection<object> CurrentQueryResults { get; private set; } public string Title { get; set; } public ComicQueryManager() { UpdateAvailableQueries(); CurrentQueryResults = new ObservableCollection<object>(); } private void UpdateAvailableQueries() { AvailableQueries = new ObservableCollection<ComicQuery> { new ComicQuery("LINQ makes queries easy", "A sample query", "Let's show Jimmy how flexible LINQ is", CreateImageFromAssets("purple_250x250.jpg")), new ComicQuery("Expensive comics", "Comics over $500", "Comics whose value is over 500 bucks." + " Jimmy can use this to figure out which comics are most coveted.", CreateImageFromAssets("captain_amazing_250x250.jpg")), }; } private static BitmapImage CreateImageFromAssets(string imageFilename) { return new BitmapImage(new Uri("ms-appx:///Assets/" + imageFilename)); } public void UpdateQueryResults(ComicQuery query) { Title = query.Title; switch (query.Title) { case "LINQ makes queries easy": LinqMakesQueriesEasy(); break; case "Expensive comics": ExpensiveComics(); break; } ComicQueryManager AvailableQueries CurrentQueryResults Title UpdateAvailableQueries() UpdateQueryResults() static BuildCatalog() static GetPrices() private LinqMakesQueriesEasy() private ExpensiveComics() private CreateImageFromAssets() Add a query manager class so your controls have something to bind to. Jimmy's app will follow the same pattern that you used with the last two apps. The ComicQueryManager class will do all of the work of running the queries and exposing properties that contain the results. Each XAML page will have a static resource that contains an instance of ComicQueryManager, calling its methods to run the queries and data binding the results to controls. 4 The CurrentQueryResults and Title properties are used to display the query results on the QueryDetail page. The ListView of queries on the main page is bound to the AvailableQueries property. This collection initializer creates the ComicQuery objects to display in the main page. Have a close look at the CreateImageFromAssets() method. Can you figure out what's going on here? The QueryDetail page uses this method to run a LINQ query.
```

<Parallel>
<template #en>

Before you flip the page to see the rest of the class, can you figure out what the LinqMakesQueriesEasy() and ExpensiveComics() methods will look like? The app will call those methods to run LINQ queries.

</template>
<template #vi>

Trước khi lật xem nốt lớp, đoán LinqMakesQueriesEasy() và ExpensiveComics() thế nào? App gọi để chạy LINQ.

</template>
</Parallel>

<figure id="fig-14-017" data-figs="14.17">
  <img src="/figs-vi/ch14/fig-14-017.jpg" alt="Fig. 14.17" />
  <figcaption><strong>Fig. 14.17</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Add the ComicQuery class. 3<br><strong>Hình 14.17</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Thêm lớp ComicQuery. 3</figcaption>
</figure>

<figure id="fig-14-018" data-figs="14.18">
  <img src="/figs-vi/ch14/fig-14-018.jpg" alt="Fig. 14.18" />
  <figcaption><strong>Fig. 14.18</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Add the ComicQuery class. 3<br><strong>Hình 14.18</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Thêm lớp ComicQuery. 3</figcaption>
</figure>

<Parallel>
<template #en>

}

</template>
<template #vi>

}

</template>
</Parallel>

<figure id="fig-14-019" data-figs="14.19">
  <img src="/figs-vi/ch14/fig-14-019.jpg" alt="Fig. 14.19" />
  <figcaption><strong>Fig. 14.19</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Add the ComicQuery class. 3<br><strong>Hình 14.19</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Thêm lớp ComicQuery. 3</figcaption>
</figure>

```
public static IEnumerable<Comic> BuildCatalog() { return new List<Comic> { new Comic { Name = "Johnny America vs. the Pinko", Issue = 6 }, new Comic { Name = "Rock and Roll (limited edition)", Issue = 19 }, new Comic { Name = "Woman's Work", Issue = 36 }, new Comic { Name = "Hippie Madness (misprinted)", Issue = 57 }, new Comic { Name = "Revenge of the New Wave Freak (damaged)", Issue = 68 }, new Comic { Name = "Black Monday", Issue = 74 }, new Comic { Name = "Tribal Tattoo Madness", Issue = 83 }, new Comic { Name = "The Death of an Object", Issue = 97 }, }; } private static Dictionary<int, decimal> GetPrices() { return new Dictionary<int, decimal> { { 6, 3600M }, { 19, 500M }, { 36, 650M }, { 57, 13525M }, { 68, 250M }, { 74, 75M }, { 83, 25.75M }, { 97, 35.25M }, }; } private void LinqMakesQueriesEasy() { int[] values = new int[] { 0, 12, 44, 36, 92, 54, 13, 8 }; var result = from v in values where v < 37 orderby v select v; CurrentQueryResults.Clear(); foreach (int i in result) CurrentQueryResults.Add( new { Title = i.ToString(), Image = CreateImageFromAssets("purple_250x250.jpg"), } ); } private void ExpensiveComics() { IEnumerable<Comic> comics = BuildCatalog(); Dictionary<int, decimal> values = GetPrices(); var mostExpensive = from comic in comics where values[comic.Issue] > 500 orderby values[comic.Issue] descending select comic; CurrentQueryResults.Clear(); foreach (Comic comic in mostExpensive) CurrentQueryResults.Add( new { Title = String.Format("{0} is worth {1:c}", comic.Name, values[comic.Issue]), Image = CreateImageFromAssets("captain_amazing_250x250.jpg"), } ); } These are the same BuildCatalog() and GetPrices() methods from a few pages ago. We still don't quite know how the CreateImageFromAssets() method works, but I bet we'll find out on the next page. Each of these methods executes one of the LINQ queries from earlier in the chapter. Instead of writing each result to the console, it adds each result to the CurrentQueryResults property, an ObservableCollection<object> collection. But take a close look at the new { } statement. Somehow you're using the new keyword with an object initializer. Usually there's a type after the new keyword, but these statements leave it out so they can create instances of anonymous types.
```

<h2><span class="hh-en">Use the new keyword to create anonymous types</span> <span class="hh-vi">Dùng new tạo kiểu ẩn danh</span></h2>

<Parallel>
<template #en>

You've been using the new keyword since Chapter 3 to create instances of objects. Every time you use it, you include a type (so the statement new Guy() creates an instance of the type Guy). But you can also use the new keyword without a type to create an anonymous type. That's a perfectly valid type that has read-only properties, but doesn't have a name. You can add properties to your anonymous type by using an object initializer.

Here's the statement from the ExpensiveComics query on the facing page that creates an instance of an anonymous type to add to the collection in the CurrentQueryResults property:

</template>
<template #vi>

Từ Chương 3 dùng new tạo instance, kèm kiểu (new Guy() tạo Guy). Dùng new không kèm kiểu tạo kiểu ẩn danh: hợp lệ, có thuộc tính chỉ đọc, không tên. Thêm thuộc tính bằng object initializer.

Câu trong ExpensiveComics tạo instance ẩn danh thêm vào CurrentQueryResults:

</template>
</Parallel>

```
new { Title = String.Format("{0} is worth {1:c}", comic.Name, values[comic.Issue]), Image = CreateImageFromAssets("captain_amazing_250x250.jpg"), }
```

<Parallel>
<template #en>

When you run the program, you can see the objects that it creates just like any other objects. Here's what an instance of that anonymous type looks like in the Watch window:

</template>
<template #vi>

Chạy xem đối tượng tạo như mọi đối tượng. Dạng trong Watch:

</template>
</Parallel>

<figure id="fig-14-020" data-figs="14.20">
  <img src="/figs-vi/ch14/fig-14-020.jpg" alt="Fig. 14.20" />
  <figcaption><strong>Fig. 14.20</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Use the new keyword to create anonymous types<br><strong>Hình 14.20</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Dùng new tạo kiểu ẩn danh</figcaption>
</figure>

<Parallel>
<template #en>

This works just like any other object initializer. You can call methods like CreateImageFromAssets() and String.Format() in the object initializer to populate the object's properties. (Of course, you can also set them to values if you need to, too.)

The one thing you can't do is refer to the name of the type, because the type doesn't have a name! That's where the var keyword comes in very handy, because you can use it to hold a reference to an anonymous type-like this:

</template>
<template #vi>

Như object initializer khác: gọi CreateImageFromAssets(), String.Format() điền thuộc tính (cũng gán giá trị trực tiếp được).

Không được nhắc tên kiểu vì nó không có tên! var rất tiện giữ tham chiếu kiểu ẩn danh:

</template>
</Parallel>

```
var myAnonymousObject = new { Name = "Bob", Cash = 186.3M, Age = 37, }; Console.WriteLine(myAnonymousObject.Name); Flip to leftover #9 in the appendix to learn more about anonymous types.
```

<Parallel>
<template #en>

not identified by name. Secret Agent Dash Martin uses his alias to become anonymous to keep the KGB agents from recognizing him.

That code creates an instance of an anonymous type, saves a reference to that new object in the myAnonymousObject variable, and uses it to write the Name property to the output.

Flip the page to finish the app

</template>
<template #vi>

not identified by name. Đặc vụ Dash Martin dùng bí danh để KGB không nhận ra. / Code tạo instance ẩn danh, lưu tham chiếu vào myAnonymousObject, in Name.

Lật trang hoàn thiện app

</template>
</Parallel>

<h2><span class="hh-en">a-non-y-mous, adjective.</span> <span class="hh-vi">a-non-y-mous, tính từ.</span></h2>

<h2><span class="hh-en">Add image files to the Assets folder in your project. 5</span> <span class="hh-vi">Thêm tệp ảnh vào thư mục Assets. 5</span></h2>

<Parallel>
<template #en>

Find the image files purple\_250x250.jpg and captain\_amazing\_250x250.jpg for this project (you can download them from http://www.headfirstlabs.com/hfcsharp) and save them in a folder. Then go to the Solution Explorer, right-click on the folder, choose Add→Existing Item from the menu, and add the files. Now have a close look at the CreateImageFromAssets method:

</template>
<template #vi>

Tải purple_250x250.jpg, captain_amazing_250x250.jpg (http://www.headfirstlabs.com/hfcsharp) lưu vào thư mục. Vào Solution Explorer, chuột phải thư mục Add→Existing Item. Nhìn kỹ CreateImageFromAssets:

</template>
</Parallel>

```
private static BitmapImage CreateImageFromAssets(string imageFilename) { return new BitmapImage(new Uri("ms-appx:///Assets/" + imageFilename)); }
```

<Parallel>
<template #en>

Every file in your project has a unique name in the ms-appx namespace. The file purple\_250x250.jpg in the Assets folder has the unique identifier ms-appx:///Assets/purple\_250x250.jpg. You can use that identifier to load the file into a BitmapImage object, and in a minute you'll see how that object can be bound to an &lt;Image&gt; control in your XAML.

The ListView control automatically adds vertical scrollbars if the list items scroll off the bottom. Try adding Height="*" to the second RowDefinition in the Grid's row definitions. The scrollbars disappear! That's because the row expands to

</template>
<template #vi>

Mỗi tệp dự án có tên duy nhất trong ms-appx: purple_250x250.jpg trong Assets là ms-appx:///Assets/purple_250x250.jpg. Dùng định danh nạp vào BitmapImage, rồi liên kết vào &lt;Image&gt; XAML.

ListView tự thêm thanh cuộn dọc khi tràn. Thử Height="*" vào RowDefinition thứ hai: thanh cuộn mất! Vì hàng giãn để

</template>
</Parallel>

<h2><span class="hh-en">Finish the XAML and code-behind for the main page. 6</span> <span class="hh-vi">Hoàn thiện XAML và code-behind trang chính. 6</span></h2>

```
<Grid Grid.Row="1" Margin="120,0" DataContext="{StaticResource ResourceKey=comicQueryManager}"> <Grid.RowDefinitions> <RowDefinition Height="Auto"/> <RowDefinition/> </Grid.RowDefinitions> <TextBlock Style="{StaticResource SubheaderTextStyle}" Text="Choose a query to run" Margin="10,0,0,20"/> <ListView Grid.Row="1" Margin="0,-10,0,0" ItemsSource="{Binding AvailableQueries}" ItemTemplate="{StaticResource Standard130ItemTemplate}" SelectionMode="None" IsItemClickEnabled="True" ItemClick="ListView_ItemClick"/> </Grid> <Page.Resources> <local:ComicQueryManager x:Name="comicQueryManager"/> <x:String x:Key="AppName">Jimmy's Comics</x:String> </Page.Resources> Open MainPage.xaml. Here are the resources for the page: Use a StackPanel to lay out the content: The IsItemClickEnabled property causes the ListView to fire the ItemClick event when an item is clicked. Setting the SelectionMode property to None disables the list selection functionality. fit all of the ListView's items.
```

<Parallel>
<template #en>

And add this event handler to the code-behind. The SelectionChanged event handler for a ListView can access the items that were selected using the e.AddedItems. The ListView is bound to an ObservableCollection of ComicQuery objects, so e.AddedItems[0] will always contain the ComicQuery that the user clicked on. You'll pass that as a parameter to the new page using Frame.Navigate().

</template>
<template #vi>

Thêm handler vào code-behind. SelectionChanged truy cập mục chọn qua e.AddedItems. ListView liên kết ObservableCollection&lt;ComicQuery&gt;, e.AddedItems[0] là ComicQuery người dùng nhấn. Truyền vào trang mới qua Frame.Navigate().

</template>
</Parallel>

```
private void ListView_ItemClick(object sender, ItemClickEventArgs e) { ComicQuery query = e.ClickedItem as ComicQuery; if (query != null) this.Frame.Navigate(typeof(QueryDetail), query); }
```

<Parallel>
<template #en>

You can add an argument to the Frame.Navigate() method to pass an object as a parameter to the page you're navigating to.

</template>
<template #vi>

Thêm đối số vào Frame.Navigate() truyền đối tượng cho trang đích.

</template>
</Parallel>

<figure id="fig-14-021" data-figs="14.21">
  <img src="/figs-vi/ch14/fig-14-021.jpg" alt="Fig. 14.21" />
  <figcaption><strong>Fig. 14.21</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Finish the XAML and code-behind for the main page. 6<br><strong>Hình 14.21</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Hoàn thiện XAML và code-behind trang chính. 6</figcaption>
</figure>

<figure id="fig-14-022" data-figs="14.22">
  <img src="/figs-vi/ch14/fig-14-022.jpg" alt="Fig. 14.22" />
  <figcaption><strong>Fig. 14.22</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Finish the XAML and code-behind for the main page. 6<br><strong>Hình 14.22</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Hoàn thiện XAML và code-behind trang chính. 6</figcaption>
</figure>

<h2><span class="hh-en">8</span> <span class="hh-vi">8</span></h2>

<h2><span class="hh-en">Finish the XAML and code-behind for the query detail page.</span> <span class="hh-vi">Hoàn thiện XAML và code-behind trang chi tiết truy vấn.</span></h2>

```
<Page.Resources> <local:ComicQueryManager x:Name="comicQueryManager"/> <x:String x:Key="AppName">Query Detail</x:String> </Page.Resources> <Grid Grid.Row="1" Margin="120,0" DataContext="{StaticResource ResourceKey=comicQueryManager}"> <Grid.RowDefinitions> <RowDefinition Height="Auto"/> <RowDefinition/> </Grid.RowDefinitions> <TextBlock Style="{StaticResource SubheaderTextStyle}" Text="Query results" Margin="10,0,0,20"/> <ListView Grid.Row="1" Margin="0,-10,0,0" ItemsSource="{Binding CurrentQueryResults}" ItemTemplate="{StaticResource Standard130ItemTemplate}" SelectionMode="None"/> </Grid> protected override void OnNavigatedTo(NavigationEventArgs e) { ComicQuery comicQuery = e.Parameter as ComicQuery; if (comicQuery != null) { comicQueryManager.UpdateQueryResults(comicQuery); pageTitle.Text = comicQueryManager.Title; } base.OnNavigatedTo(e); } Open QueryDetail.xaml. Here are the resources for the page: Use another Grid to lay out the content: When the main page calls Frame.Navigate() to navigate to the query detail page, it passes a ComicQuery as a parameter. You can access that parameter by overriding the OnNavigatedTo() method in the code-behind and using e.Parameter to access the navigation parameter: The properties on the ComicQuery object and the anonymous types created by your LINQ queries match the bindings in You can put multiple <RowDefinition> tags on the same line.
```

```
Run your program! And then use the IDE to explore it and understand how it works. the DataTemplate, so they show up in the ListView.
```

<Parallel>
<template #en>

So how does your program display the images in each ListView? It's not a mystery. The ListView controls use the ItemTemplate Standard130ItemTemplate. Use the IDE to search for that template in the project. You'll find it in StandardStyles.xaml. It's a datatemplate, just like the one you used in Chapter 10:

</template>
<template #vi>

Vậy hiển thị ảnh trong ListView thế nào? ListView dùng ItemTemplate Standard130ItemTemplate. Tìm trong StandardStyles.xaml, là data template như Chương 10:

</template>
</Parallel>

<figure id="fig-14-023" data-figs="14.23">
  <img src="/figs-vi/ch14/fig-14-023.jpg" alt="Fig. 14.23" />
  <figcaption><strong>Fig. 14.23</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Finish the XAML and code-behind for the query detail page.<br><strong>Hình 14.23</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Hoàn thiện XAML và code-behind trang chi tiết truy vấn.</figcaption>
</figure>

<figure id="fig-14-024" data-figs="14.24">
  <img src="/figs-vi/ch14/fig-14-024.jpg" alt="Fig. 14.24" />
  <figcaption><strong>Fig. 14.24</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Finish the XAML and code-behind for the query detail page.<br><strong>Hình 14.24</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Hoàn thiện XAML và code-behind trang chi tiết truy vấn.</figcaption>
</figure>

<figure id="fig-14-025" data-figs="14.25">
  <img src="/figs-vi/ch14/fig-14-025.jpg" alt="Fig. 14.25" />
  <figcaption><strong>Fig. 14.25</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Finish the XAML and code-behind for the query detail page.<br><strong>Hình 14.25</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Hoàn thiện XAML và code-behind trang chi tiết truy vấn.</figcaption>
</figure>

<figure id="fig-14-026" data-figs="14.26">
  <img src="/figs-vi/ch14/fig-14-026.jpg" alt="Fig. 14.26" />
  <figcaption><strong>Fig. 14.26</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Finish the XAML and code-behind for the query detail page.<br><strong>Hình 14.26</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Hoàn thiện XAML và code-behind trang chi tiết truy vấn.</figcaption>
</figure>

<h2><span class="hh-en">LINQ is versatile</span> <span class="hh-vi">LINQ linh hoạt</span></h2>

<Parallel>
<template #en>

You can do a lot more than just pull a few items out of a collection. You can modify the items before you return them. And once you've generated a set of result sequences, LINQ gives you a bunch of methods that work with them. Top to bottom, LINQ gives you the tools you need to manage your data.

</template>
<template #vi>

Không chỉ lấy vài mục: sửa mục trước khi trả, và LINQ có nhiều phương thức xử lý dãy kết quả. Từ trên xuống, LINQ đủ công cụ quản lý dữ liệu.

</template>
</Parallel>

<h2><span class="hh-en">Modify every item returned from the query.</span> <span class="hh-vi">Sửa từng mục truy vấn trả về.</span></h2>

<Parallel>
<template #en>

All collections are enumerable-they implement IEnumerable&lt;T&gt;-but not everything that's enumerable is technically a collection unless it implements the ICollection&lt;T&gt; interface, which means implementing Add(), Clear(), Contains(), CopyTo(), and Remove()… and, of course, ICollection&lt;T&gt; extends IEnumerable&lt;T&gt;. LINQ deals with sequences of values or objects, not collections, and all you need for a sequence is an object that implements IEnumerable&lt;T&gt;.

This code will add a string onto the end of each string in an array. It doesn't change the array itself-it creates a new sequence of modified strings.

</template>
<template #vi>

Mọi tập hợp đều liệt kê được (IEnumerable&lt;T&gt;), nhưng không phải cái gì liệt kê được cũng là tập hợp trừ khi triển khai ICollection&lt;T&gt; (Add, Clear, Contains, CopyTo, Remove… và ICollection&lt;T&gt; mở rộng IEnumerable&lt;T&gt;). LINQ làm việc với dãy, chỉ cần IEnumerable&lt;T&gt;.

Code nối chuỗi vào cuối mỗi chuỗi mảng, không đổi mảng mà tạo dãy mới:

</template>
</Parallel>

```
string[] sandwiches = { "ham and cheese", "salami with mayo", "turkey and swiss", "chicken cutlet" }; var sandwichesOnRye = from sandwich in sandwiches select sandwich + " on rye"; This adds the string " on rye" to every
```

<Parallel>
<template #en>

item in the results from the query. foreach (var sandwich in sandwichesOnRye) Console.WriteLine(sandwich);

Notice that all the items returned have " on rye" added to the end.

</template>
<template #vi>

item in the results from the query. foreach (var sandwich in sandwichesOnRye) Console.WriteLine(sandwich); / Mọi mục đều có " on rye" ở cuối.

</template>
</Parallel>

<h2><span class="hh-en">Perform calculations on collections. ≥</span> <span class="hh-vi">Tính toán trên tập hợp. ≥</span></h2>

<Parallel>
<template #en>

Remember, we said LINQ provides extension methods for your collections (and anything else that implements IEnumerable&lt;T&gt;). And some of those are pretty handy on their own, without actually requiring a query:

</template>
<template #vi>

Nhớ LINQ cung cấp extension cho tập hợp (và mọi IEnumerable&lt;T&gt;), vài cái dùng được ngay không cần truy vấn:

</template>
</Parallel>

```
Random random = new Random(); int length = random.Next(50, 150); for (int i = 0; i < length; i++)
```

```
List<int> listOfNumbers = new List<int>(); listOfNumbers.Add(random.Next(100)); Console.WriteLine("There are {0} numbers", listOfNumbers.Count()); Console.WriteLine("The smallest is {0}", listOfNumbers.Min()); Console.WriteLine("The biggest is {0}", listOfNumbers.Max()); Console.WriteLine("The sum is {0}", listOfNumbers.Sum()); Console.WriteLine("The average is {0:F2}", listOfNumbers.Average());
```

<h2><span class="hh-en">Output:</span> <span class="hh-vi">Kết quả:</span></h2>

<Parallel>
<template #en>

ham and cheese on rye salami with mayo on rye turkey and swiss on rye chicken cutlet on rye This change is made to the items in the results of your query…but not to the items in the original collection or database.

None of these methods are part of the .NET collections classes…they're all defined by LINQ.

These are all extension methods for IEnumerable&lt;T&gt; in the System.Linq namespace using a static class called Enumerable. But don't take our word for it! Click on any of them and use Go To Definition to see for yourself.

</template>
<template #vi>

ham and cheese on rye salami with mayo on rye turkey and swiss on rye chicken cutlet on rye Thay đổi trên kết quả truy vấn… không trên tập hợp hay cơ sở dữ liệu gốc. / Mấy phương thức này không thuộc lớp tập hợp .NET… đều do LINQ định nghĩa. / Là extension IEnumerable&lt;T&gt; trong System.Linq, lớp static Enumerable. Tự Go To Definition kiểm chứng.

</template>
</Parallel>

<Parallel>
<template #en>

A sequence is an ordered set of objects or values, which is what LINQ returns in an IEnumerable&lt;T&gt;.

Store all or part of your results in a new sequence. Sometimes you'll want to keep your results from a LINQ query around. You can use the ToList() command to do just that: var under50sorted = from number in listOfNumbers where number &lt; 50 orderby number descending This time, we're sorting a list of numbers in descending order, from highest to lowest. select number;

List&lt;int&gt; newList = under50sorted.ToList();

You can even take just a subset of the results, using the Take() method: var firstFive = under50sorted.Take(5);

List&lt;int&gt; shortList = firstFive.ToList(); foreach (int n in shortList) Console.WriteLine(n);

</template>
<template #vi>

Dãy là tập có thứ tự, LINQ trả trong IEnumerable&lt;T&gt;. / Lưu toàn bộ hay một phần kết quả vào dãy mới. Dùng ToList(): var under50sorted = from number in listOfNumbers where number < 50 orderby number descending Lần này xếp giảm dần, cao tới thấp. select number; / List&lt;int&gt; newList = under50sorted.ToList(); / Lấy vài mục bằng Take(): var firstFive = under50sorted.Take(5); / List&lt;int&gt; shortList = firstFive.ToList(); foreach (int n in shortList) Console.WriteLine(n);

</template>
</Parallel>

<h2><span class="hh-en">Check out Microsoft's official 101 LINQ Samples page. ≥</span> <span class="hh-vi">Xem trang 101 LINQ Samples chính thức của Microsoft. ≥</span></h2>

<Parallel>
<template #en>

querying data and building apps with LINQ

LINQ queries aren't run until you access their results!

It's called "deferred evaluation"-the LINQ query doesn't actually do any looping until a statement is executed that uses the results of the query. That's why ToList() is important: it tells LINQ to evaluate the query immediately.

ToList() converts a LINQ var into a List&lt;T&gt; object, so you can keep results of a query around. There's also ToArray() and ToDictionary() methods, which do just what you'd expect.

Take() pulls out the supplied number of items from the first set of the results from a LINQ query. You can put these into another var, and then convert that into a list.

There's way more that LINQ can do. Luckily, Microsoft gives you a great little reference to help you along.

</template>
<template #vi>

querying data and building apps with LINQ / Truy vấn LINQ chỉ chạy khi bạn truy cập kết quả! / Gọi là "đánh giá trì hoãn": LINQ không lặp cho tới khi có lệnh dùng kết quả. ToList() bảo LINQ tính ngay.

ToList() đổi var sang List&lt;T&gt; giữ kết quả. Còn ToArray(), ToDictionary().

Take() lấy số mục đầu kết quả, gán var rồi đổi list.

LINQ còn làm nhiều hơn. Microsoft có tài liệu tham khảo nhỏ:

</template>
</Parallel>

<figure id="fig-14-027" data-figs="14.27">
  <img src="/figs-vi/ch14/fig-14-027.jpg" alt="Fig. 14.27" />
  <figcaption><strong>Fig. 14.27</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Check out Microsoft's official 101 LINQ Samples page. ≥<br><strong>Hình 14.27</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Xem trang 101 LINQ Samples chính thức của Microsoft. ≥</figcaption>
</figure>

<Parallel>
<template #en>

http://code.msdn.microsoft.com/101-LINQ-Samples-3fb9811b Q: That's a lot of new keywords-from, where, orderby, select…it's like a whole different language. Why does it look so different from the rest of C#?

A: Because it serves a different purpose. Most of the C# syntax was built to do one small operation or calculation at a time. You can start a loop, or set a variable, or do a mathematical operation, or call a method… those are all single operations.

LINQ queries look different because a single LINQ query usually does a whole bunch of things at once. Let's take a closer look at a straightforward query: var under10 = from number in numberArray where number &lt; 10 select number;

It looks really simple-not a lot of stuff there, right? But this is actually a pretty complex piece of code. Think about what's got to happen for the program to actually select all the numbers from numberArray that are less than 10. First, you need to loop through the entire array. Then, each number is compared to 10. Then those results need to be gathered together so your code can use them.

</template>
<template #vi>

http://code.msdn.microsoft.com/101-LINQ-Samples-3fb9811b Hỏi: Nhiều từ khóa quá — from, where, orderby, select… như ngôn ngữ khác. Sao khác C# thế?

Đ: Vì mục đích khác. Cú pháp C# thường làm một thao tác nhỏ: vòng lặp, gán biến, tính toán, gọi phương thức… đều đơn lẻ.

LINQ trông khác vì một truy vấn làm cả loạt việc: var under10 = from number in numberArray where number < 10 select number;

Trông đơn giản, nhưng thực ra phức tạp: duyệt mảng, so từng số với 10, thu thập kết quả.

</template>
</Parallel>

<Parallel>
<template #en>

And that's why LINQ looks a little odd: because C# has to cram a whole lot of behavior into a very small space.

LINQ lets you write queries that do very complex things using very little code.

</template>
<template #vi>

Đó là lý do LINQ hơi lạ: C# phải nhét nhiều hành vi vào chỗ rất nhỏ.

LINQ cho viết truy vấn làm việc phức tạp bằng rất ít code.

</template>
</Parallel>

<h2><span class="hh-en">Add the new queries to Jimmy's app</span> <span class="hh-vi">Thêm truy vấn mới vào ứng dụng của Jimmy</span></h2>

<Parallel>
<template #en>

This is an example of separation of concerns. You can add queries by modifying ComicQueryManager without changing any XAML or code-behind because you encapsulated all of the query code in that class.

Jimmy's curious about how LINQ can help manage his data. Add the three queries from the previous pages to the app to show him what LINQ can do. All you need to do is update the ComicQueryManager class (and add another image to the Assets folder). Start by adding

</template>
<template #vi>

Đây là tách biệt trách nhiệm: thêm truy vấn bằng sửa ComicQueryManager không đụng XAML hay code-behind vì gói hết code truy vấn ở đó.

Jimmy tò mò LINQ quản lý dữ liệu sao. Thêm ba truy vấn trước vào app cho anh xem. Chỉ sửa ComicQueryManager (thêm ảnh Assets). Bắt đầu thêm

</template>
</Parallel>

<figure id="fig-14-028" data-figs="14.28">
  <img src="/figs-vi/ch14/fig-14-028.jpg" alt="Fig. 14.28" />
  <figcaption><strong>Fig. 14.28</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Add the new queries to Jimmy's app<br><strong>Hình 14.28</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Thêm truy vấn mới vào ứng dụng của Jimmy</figcaption>
</figure>

```
three ComicQuery objects to the object initializer for the AvailableQueries property: private void UpdateAvailableQueries() { AvailableQueries = new ObservableCollection<ComicQuery> { new ComicQuery("LINQ makes queries easy", "A sample query", "Let's show Jimmy how flexible LINQ is", CreateImageFromAssets("purple_250x250.jpg")), new ComicQuery("Expensive comics", "Comics over $500", "Comics whose value is over 500 bucks." + " Jimmy can use this to figure out which comics are most coveted.", CreateImageFromAssets("captain_amazing_250x250.jpg")), new ComicQuery("LINQ is versatile 1", "Modify every item returned from the query", "This code will add a string onto the end of each string in an array.", CreateImageFromAssets("bluegray_250x250.jpg")), new ComicQuery("LINQ is versatile 2", "Perform calculations on collections", "LINQ provides extension methods for your collections (and anything else" + " that implements IEnumerable<T>).", CreateImageFromAssets("purple_250x250.jpg")), new ComicQuery("LINQ is versatile 3", "Store all or part of your results in a new sequence", "Sometimes you'll want to keep your results from a LINQ query around.", CreateImageFromAssets("bluegray_250x250.jpg")), }; } public void UpdateQueryResults(ComicQuery query) { Title = query.Title; switch (query.Title) { case "LINQ makes queries easy": LinqMakesQueriesEasy(); break; case "Expensive comics": ExpensiveComics(); break; case "LINQ is versatile 1": LinqIsVersatile1(); break; case "LINQ is versatile 2": LinqIsVersatile2(); break; case "LINQ is versatile 3": LinqIsVersatile3(); break; } } Add these three queries so they show up on the main page. Next, you'll need to update the switch statement to run the queries when they're selected in the ListView: Add these three cases to the switch statement. They'll get executed by the query detail page when it's navigated to. Do this
```

<Parallel>
<template #en>

You'll need to add these three methods. Compare them with the LINQ queries on the previous two pages:

</template>
<template #vi>

Cần ba phương thức, đối chiếu với truy vấn hai trang trước:

</template>
</Parallel>

```
private void LinqIsVersatile1() { string[] sandwiches = { "ham and cheese", "salami with mayo", "turkey and swiss", "chicken cutlet" }; var sandwichesOnRye = from sandwich in sandwiches select sandwich + " on rye"; CurrentQueryResults.Clear(); foreach (var sandwich in sandwichesOnRye) CurrentQueryResults.Add(CreateAnonymousListViewItem(sandwich, "bluegray_250x250.jpg")); } private void LinqIsVersatile2() { Random random = new Random(); List<int> listOfNumbers = new List<int>(); int length = random.Next(50, 150); for (int i = 0; i < length; i++) listOfNumbers.Add(random.Next(100)); CurrentQueryResults.Clear(); CurrentQueryResults.Add(CreateAnonymousListViewItem( String.Format("There are {0} numbers", listOfNumbers.Count()))); CurrentQueryResults.Add( CreateAnonymousListViewItem(String.Format("The smallest is {0}", listOfNumbers.Min()))); CurrentQueryResults.Add( CreateAnonymousListViewItem(String.Format("The biggest is {0}", listOfNumbers.Max()))); CurrentQueryResults.Add( CreateAnonymousListViewItem(String.Format("The sum is {0}", listOfNumbers.Sum()))); CurrentQueryResults.Add(CreateAnonymousListViewItem( String.Format("The average is {0:F2}", listOfNumbers.Average()))); } private void LinqIsVersatile3() { List<int> listOfNumbers = new List<int>(); for (int i = 1; i <= 10000; i++) listOfNumbers.Add(i); var under50sorted = from number in listOfNumbers where number < 50 orderby number descending select number; var firstFive = under50sorted.Take(6); List<int> shortList = firstFive.ToList(); foreach (int n in shortList) CurrentQueryResults.Add(CreateAnonymousListViewItem(n.ToString(), "bluegray_250x250.jpg")); } You'll need to download the bluegray_250x250.jpg file from the Head First Labs website and add it to your Assets folder. You need to add one more method to make this code work. Each of these three LinqIsVersatile methods calls another method called CreateAnonymousListViewItem(). Its first parameter is the title, and it should be used as the Title property in a new anonymous object. The second is an optional parameter. It's the name of the image file to load into the Image property of the anonymous object, and it should default to purple_250x250.jpg if it's not included. Can you come up with this method? The answer is on the next page. Micro Do this
```

<figure id="fig-14-029" data-figs="14.29">
  <img src="/figs-vi/ch14/fig-14-029.jpg" alt="Fig. 14.29" />
  <figcaption><strong>Fig. 14.29</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Add the new queries to Jimmy's app<br><strong>Hình 14.29</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Thêm truy vấn mới vào ứng dụng của Jimmy</figcaption>
</figure>

<Parallel>
<template #en>

- ¢ ¢ from is how you specify the IEnumerable&lt;T&gt; that you're querying. It's always followed by the name of a variable, followed by in and the name of the input (from value in values).
- ¢ ¢ where generally follows the from clause. That's where you use normal C# conditions to tell LINQ which items to pull (where value &lt; 10).
- ¢ ¢ orderby lets you order the results. It's followed by the criteria that you're using to sort them, and optionally descending to tell it to reverse the sort (orderby value descending).
- ¢ ¢ select is how you specify what goes into the results (select value).
- ¢ ¢ Take lets you pull the first items out of the results of a LINQ query (results.Take(10)). LINQ gives you other methods for each sequence: Min(), Max(), Sum(), and Average().

</template>
<template #vi>

- ¢ ¢ from chỉ IEnumerable&lt;T&gt; cần truy vấn, sau là tên biến, in, nguồn (from value in values).
- ¢ ¢ where theo from, dùng điều kiện C# chọn mục (where value < 10).
- ¢ ¢ orderby sắp xếp, kèm tiêu chí, có descending đảo chiều (orderby value descending).
- ¢ ¢ select chỉ gì vào kết quả (select value).
- ¢ ¢ Take lấy mục đầu (results.Take(10)). Còn Min(), Max(), Sum(), Average().

</template>
</Parallel>

<Parallel>
<template #en>

- ¢ ¢ You can select anything-you're not limited to selecting the name that you created in the from clause. Here's an example: if your LINQ query pulls a set of prices out of an array of int values and names them value in the from clause, you can return a sequence of price strings like this: select String.Format("{0:c}", value).

This is just like the {0:x} you used in Chapter 9 when you built the hex dumper. There's also {0:d} and {0:D} for short and long dates, and {0:P} or {0:Pn} to print a percent (with n decimal places).

</template>
<template #vi>

- ¢ ¢ Chọn bất cứ gì, không giới hạn tên từ from. Ví dụ lấy giá từ mảng int đặt tên value, trả dãy chuỗi: select String.Format("{0:c}", value).

Giống {0:x} Chương 9 làm hex dumper. Còn {0:d}, {0:D} ngày ngắn/dài, {0:P}, {0:Pn} phần trăm.

</template>
</Parallel>

```
private object CreateAnonymousListViewItem(string title, string imageFilename = "purple_250x250.jpg") { return new { Title = title, Image = CreateImageFromAssets(imageFilename), }; } Here's the optional parameter. If it's left out, the purple box is used. Micro solution
```

<h2><span class="hh-en">Q: How does the from clause work?</span> <span class="hh-vi">Hỏi: Mệnh đề from hoạt động thế nào?</span></h2>

<Parallel>
<template #en>

A: It's a lot like the first line of a foreach loop. One thing that makes thinking about LINQ queries a little tricky is that you're not just doing one operation.

A LINQ query does the same thing over and over again for each item in a collection. The from clause does two things: it tells LINQ which collection to use for the query, and it assigns a name to use for each member of the collection that's being queried.

The way the from clause creates a new name for each item in the collection is really similar to how a foreach loop does it. Here's the first line of a foreach loop: foreach (int i in values)

That foreach loop temporarily creates a variable called i, which it assigns sequentially to each item in the values collection. Now look at a from clause in a LINQ query on the same collection:

</template>
<template #vi>

Đ: Giống dòng đầu foreach. Khó ở chỗ không chỉ làm một thao tác.

Truy vấn lặp cùng việc cho từng mục. from làm hai việc: chỉ tập hợp và đặt tên từng mục. Giống foreach: foreach (int i in values) tạo i gán lần lượt từng mục. Giờ from trên cùng tập hợp:

</template>
</Parallel>

<Parallel>
<template #en>

from i in values That clause does pretty much the same thing. It creates a temporary variable called i and assigns it sequentially to each item in the values collection. The foreach loop runs the same block of code for each item in the collection, while the LINQ query applies the same criteria in the where clause to each item in the collection to determine whether or not to include it in the results. But one thing to keep in mind here is that LINQ queries are just extension methods. They call methods that do all the real work. You could call those same methods without LINQ.

</template>
<template #vi>

from i in values Cũng vậy: biến tạm i gán lần lượt. Foreach chạy cùng khối cho mỗi mục, LINQ áp điều kiện where cho mỗi mục quyết định giữ hay không. Nhớ LINQ chỉ là extension methods gọi phương thức làm việc thật — gọi trực tiếp không cần LINQ cũng được.

</template>
</Parallel>

<h2><span class="hh-en">Q: How does LINQ decide what goes into the results?</span> <span class="hh-vi">Hỏi: LINQ quyết định gì nằm trong kết quả ra sao?</span></h2>

<Parallel>
<template #en>

A: That's what the select clause is for. Every LINQ query returns a sequence, and every item in that sequence is of the same type. It tells LINQ exactly what that sequence should contain. When you're querying an array or list of a single type-like an array of ints or a List&lt;string&gt;-it's obvious what goes into the select clause. But what if you're selecting from a list of Comic objects? You could do what Jimmy did and select the whole class. But you could also change the last line of the query to select comic.Name to tell it to return a sequence of strings. Or you could do select comic.Issue and have it return a sequence of ints.

</template>
<template #vi>

Đ: Đó là việc của select. Mỗi truy vấn trả dãy, mọi mục cùng kiểu. Với mảng int hay List&lt;string&gt; thì rõ. Nhưng List&lt;Comic&gt; thì chọn cả lớp như Jimmy, hoặc đổi thành select comic.Name trả dãy chuỗi, select comic.Issue trả dãy int.

</template>
</Parallel>

<figure id="fig-14-030" data-figs="14.30">
  <img src="/figs-vi/ch14/fig-14-030.jpg" alt="Fig. 14.30" />
  <figcaption><strong>Fig. 14.30</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Q: How does LINQ decide what goes into the results?<br><strong>Hình 14.30</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Hỏi: LINQ quyết định gì nằm trong kết quả ra sao?</figcaption>
</figure>

<figure id="fig-14-031" data-figs="14.31">
  <img src="/figs-vi/ch14/fig-14-031.jpg" alt="Fig. 14.31" />
  <figcaption><strong>Fig. 14.31</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Q: How does LINQ decide what goes into the results?<br><strong>Hình 14.31</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Hỏi: LINQ quyết định gì nằm trong kết quả ra sao?</figcaption>
</figure>

<figure id="fig-14-032" data-figs="14.32">
  <img src="/figs-vi/ch14/fig-14-032.jpg" alt="Fig. 14.32" />
  <figcaption><strong>Fig. 14.32</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Q: How does LINQ decide what goes into the results?<br><strong>Hình 14.32</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Hỏi: LINQ quyết định gì nằm trong kết quả ra sao?</figcaption>
</figure>

<h2><span class="hh-en">Combine Jimmy's values into groups</span> <span class="hh-vi">Gom giá trị của Jimmy thành nhóm</span></h2>

<Parallel>
<template #en>

Jimmy buys a lot of cheap comic books, some midrange comic books, and a few expensive ones, and he wants to know what his options are before he decides what comics to buy. He's taken those prices he got from recent sales on Greg's List and put them into a Dictionary&lt;int, decimal&gt; using his GetPrices() method. Let's now use LINQ to group them into three groups: one for cheap comics that cost under $100, one for midrange comics that cost between $100 and $1,000, and one for expensive comics that cost over $1,000. We'll create a PriceRange enum that we'll use as the key for the groups, and a method called EvaluatePrice() that'll evaluate a price and return a PriceRange.

</template>
<template #vi>

Jimmy mua nhiều truyện rẻ, vài trung, ít đắt, muốn biết phân bố trước khi mua thêm. Giá từ Greg's List trong Dictionary&lt;int, decimal&gt; qua GetPrices(). Dùng LINQ chia ba nhóm: &lt;100 đô, 100–1.000 đô, &gt;1.000 đô. Tạo enum PriceRange làm khóa và EvaluatePrice() xếp loại:

</template>
</Parallel>

```
enum PriceRange { Cheap, Midrange, Expensive } static PriceRange EvaluatePrice(decimal price) { if (price < 100M) return PriceRange.Cheap; else if (price < 1000M) return PriceRange.Midrange; else return PriceRange.Expensive; }
```

<h2><span class="hh-en">Now we can group the comics by their price categories.</span> <span class="hh-vi">Giờ ta nhóm truyện theo bảng giá.</span></h2>

<Parallel>
<template #en>

The LINQ query returns a sequence of sequences. Each of the sequences inside the results has a Key property, which matches the PriceRange that was returned by EvaluatePrice(). Look closely at the group by clause-we're pulling pairs out of the dictionary, and using the name pair for each of them: pair.Key is the issue number, and pair.Value is the price from Greg's List. Adding group pair.Key tells LINQ to create groups of issue numbers, and then bundles all of those groups up based on the price category that's returned by EvaluatePrice():

</template>
<template #vi>

Truy vấn trả dãy của dãy. Mỗi dãy con có Key khớp PriceRange từ EvaluatePrice(). Nhìn group by: lấy cặp từ từ điển, tên pair: pair.Key là số số, pair.Value là giá. group pair.Key nhóm số số, rồi gom theo loại giá:

</template>
</Parallel>

```
Dictionary<int, decimal> values = GetPrices(); var priceGroups = from pair in values group pair.Key by EvaluatePrice(pair.Value) into priceGroup orderby priceGroup.Key descending select priceGroup; foreach (var group in priceGroups) { Console.Write("I found {0} {1} comics: issues ", group.Count(), group.Key); foreach (var issueNumber in group) Console.Write(issueNumber.ToString() + " "); Console.WriteLine(); } The query figures out which group a particular comic belongs to by sending its price to EvaluatePrice(). That returns a PriceRange enum, which it uses as the group's key. Each of the groups is a sequence, so we added an inner foreach loop to pull each of the issue numbers out of the group. Output: I found 2 Expensive comics: issues 6 57 I found 3 Midrange comics: issues 19 36 68 I found 3 Cheap comics: issues 74 83 97
```

<h2><span class="hh-en">Every group needs a key-we'll use an enum for that.</span> <span class="hh-vi">Mỗi nhóm cần khóa — dùng enum.</span></h2>

<Parallel>
<template #en>

The group's key is the thing that all of its members have in common. The key can be anything: a string, a number, even an object reference. We'll be looking at the prices that Jimmy got from Greg's List. Each group that the query returns will be a sequence of issue numbers, and the group's key will be a PriceRange enum. The EvaluatePrice() method takes a price as a parameter and returns a PriceRange:

Try adding the code on this page to a new Console app-see if you can get it to work! You'll add the query to Jimmy's Windows Store app at the end of the chapter.

</template>
<template #vi>

Khóa nhóm là thứ thành viên chung: chuỗi, số, tham chiếu đối tượng đều được. Ta dùng giá Greg's List, mỗi nhóm là dãy số số, khóa PriceRange. EvaluatePrice() nhận giá trả PriceRange:

Thử thêm code vào Console app xem chạy! Cuối chương thêm vào app Jimmy.

</template>
</Parallel>

<h2><span class="hh-en">Pool Puzzle</span> <span class="hh-vi">Câu đố hồ bơi (Pool Puzzle)</span></h2>

<Parallel>
<template #en>

Your job is to take snippets from the pool and place them into the blank lines in the program. You can use the same snippet more than once, and you won't need to use all the snippets. Your goal is to make the code produce this output:

Horses enjoy eating carrots, but they love eating apples.

</template>
<template #vi>

Lấy mảnh từ "hồ" điền dòng trống. Dùng mảnh nhiều lần, không cần hết. Mục tiêu output:

Horses enjoy eating carrots, but they love eating apples.

</template>
</Parallel>

<figure id="fig-14-033" data-figs="14.33">
  <img src="/figs-vi/ch14/fig-14-033.jpg" alt="Fig. 14.33" />
  <figcaption><strong>Fig. 14.33</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Pool Puzzle<br><strong>Hình 14.33</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Câu đố hồ bơi (Pool Puzzle)</figcaption>
</figure>

```
class Line { public string[] Words; public int Value; public Line(string[] Words, int Value) { this.Words = Words; this.Value = Value; } } Line[] lines = { new Line( new string[] { "eating", "carrots,", "but", "enjoy", "Horses" } , 1), new Line( new string[] { "zebras?", "hay", "Cows", "bridge.", "bolted" } , 2), new Line( new string[] { "fork", "dogs!", "Engine", "and" }, 3 ) , new Line( new string[] { "love", "they", "apples.", "eating" }, 2 ) , new Line( new string[] { "whistled.", "Bump" }, 1 ) }; Hint: LINQ sorts strings in alphabetical order.
```

<Parallel>
<template #en>

var \_\_\_\_\_\_ = from \_\_\_\_\_\_ in \_\_\_\_\_\_ \_\_\_\_\_\_ line by line.\_\_\_\_\_\_ into wordGroups orderby \_\_\_\_\_\_\_\_.\_\_\_\_\_\_ select \_\_\_\_\_\_\_\_;

\_\_\_\_ \_\_\_\_\_\_\_\_\_ = words.\_\_\_\_\_\_(2); foreach (var group in twoGroups)

{ int i = 0; foreach (\_\_\_\_\_\_ inner in \_\_\_\_\_\_) { i++; if (i == \_\_\_\_\_\_.Key) { var poem = \_\_\_\_\_\_ word in \_\_\_\_\_\_.\_\_\_\_\_\_ \_\_\_\_\_\_\_\_ word descending \_\_\_\_\_\_ word + \_\_\_\_; foreach (var word in \_\_\_\_\_\_)

Console.Write(word);

} }

</template>
<template #vi>

var ______ = from ______ in ______ ______ line by line.______ into wordGroups orderby ______.______ select ______; / ____ __________ = words.______(2); foreach (var group in twoGroups) / { int i = 0; foreach (______ inner in ______) { i++; if (i == ______.Key) { var poem = ______ word in ______.______ ______ word descending ______ word + ____; foreach (var word in ______) / Console.Write(word); / } }

</template>
</Parallel>

<figure id="fig-14-034" data-figs="14.34">
  <img src="/figs-vi/ch14/fig-14-034.jpg" alt="Fig. 14.34" />
  <figcaption><strong>Fig. 14.34</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Pool Puzzle<br><strong>Hình 14.34</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Câu đố hồ bơi (Pool Puzzle)</figcaption>
</figure>

<figure id="fig-14-035" data-figs="14.35">
  <img src="/figs-vi/ch14/fig-14-035.jpg" alt="Fig. 14.35" />
  <figcaption><strong>Fig. 14.35</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Pool Puzzle<br><strong>Hình 14.35</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Câu đố hồ bơi (Pool Puzzle)</figcaption>
</figure>

```
class Line { public string[] Words; public int Value; public Line(string[] Words, int Value) { this.Words = Words; this.Value = Value; } } Line[] lines = { new Line( new string[] { "eating", "carrots,", "but", "enjoy", "Horses" } , 1), new Line( new string[] { "zebras?", "hay", "Cows", "bridge.", "bolted" } , 2), new Line( new string[] { "fork", "dogs!", "Engine", "and" }, 3 ) , new Line( new string[] { "love", "they", "apples.", "eating" }, 2 ) , new Line( new string[] { "whistled.", "Bump" }, 1 ) }; var words = from line in lines group line by line.Value into wordGroups orderby wordGroups.Key select wordGroups; var twoGroups = words.Take(2); foreach (var group in twoGroups) { int i = 0; foreach (var inner in group) { i++; if (i == group.Key) { var poem = from word in inner.Words orderby word descending select word + " "; foreach (var word in poem) Console.Write(word); } } } This first LINQ query divides the Line objects in the lines[] array into groups, grouped by their Value, in ascending order of the Value key. The first two groups are the lines with Values 1 and 2. Did you figure out that the two phrases "Horses enjoy eating carrots, but" and "they love eating apples" are in descending alphabetical order? This loop does a LINQ query on the first Line object in the first group and the second Line object in the second group. Pool Puzzle Solution
```

<Parallel>
<template #en>

Output: Horses enjoy eating carrots, but they love eating apples.

</template>
<template #vi>

Output: Horses enjoy eating carrots, but they love eating apples.

</template>
</Parallel>

<h2><span class="hh-en">Use join to combine two collections into one sequence</span> <span class="hh-vi">Dùng join ghép hai tập hợp thành một dãy</span></h2>

<Parallel>
<template #en>

Jimmy's got a whole collection of comics he's purchased, and he wants to compare them with the prices he found from sales on Greg's List to see if the prices he's been paying are better or worse. He's been tracking his purchases using a Purchase class with two automatic properties, Issue and Price. And he's got a List&lt;Purchase&gt; called purchases that's got all the comics he's bought. But now he needs to match up the purchases he's made with the prices he found on Greg's List. How's he going to do it?

LINQ to the rescue! Its join keyword lets you combine data from two sources using a single query. It does it by comparing items in one sequence with their matching items in a second sequence. (LINQ is smart enough to do this efficiently-it doesn't actually compare every pair of items unless it has to.) The final result combines every pair that matches.

</template>
<template #vi>

Jimmy mua nhiều truyện, muốn so giá đã trả với giá Greg's List xem hời hay lỗ. Dùng Purchase có Issue, Price; List&lt;Purchase&gt; purchases. Ghép purchases với giá thế nào?

LINQ cứu cánh! join ghép dữ liệu hai nguồn bằng cách so mục dãy này với mục khớp dãy kia (LINQ tối ưu, không so mọi cặp nếu không cần). Kết quả gồm các cặp khớp.

</template>
</Parallel>

<figure id="fig-14-036" data-figs="14.36">
  <img src="/figs-vi/ch14/fig-14-036.jpg" alt="Fig. 14.36" />
  <figcaption><strong>Fig. 14.36</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Use join to combine two collections into one sequence<br><strong>Hình 14.36</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Dùng join ghép hai tập hợp thành một dãy</figcaption>
</figure>

<h2><span class="hh-en">Jimmy saved a bunch of dough</span> <span class="hh-vi">Jimmy tiết kiệm được kha khá</span></h2>

<Parallel>
<template #en>

It looks like Jimmy drives a hard bargain. This query creates a list of Purchase classes that contain his purchases, and compares them with the prices he found from recent sales on Greg's List.

</template>
<template #vi>

Jimmy tiết kiệm được kha khá. Truy vấn tạo danh sách Purchase, so với giá Greg's List.

</template>
</Parallel>

<h2><span class="hh-en">First Jimmy created his collection to join.</span> <span class="hh-vi">Trước hết Jimmy tạo tập hợp để join.</span></h2>

<Parallel>
<template #en>

Jimmy already had his first collection-he just used his BuildCatalog() method from before. So all he had to do was write a FindPurchases() method to build his list of Purchase classes.

</template>
<template #vi>

Bộ sưu tập đầu có sẵn từ BuildCatalog(), nên chỉ viết FindPurchases() tạo List&lt;Purchase&gt;.

</template>
</Parallel>

```
public static IEnumerable<Purchase> FindPurchases() { List<Purchase> purchases = new List<Purchase>() { new Purchase() { Issue = 68, Price = 225M }, new Purchase() { Issue = 19, Price = 375M }, new Purchase() { Issue = 6, Price = 3600M }, new Purchase() { Issue = 57, Price = 13215M }, new Purchase() { Issue = 36, Price = 660M }, }; return purchases; } Jimmy paid $13,215 for issue #57. This is a static method in the Purchase class.
```

<h2><span class="hh-en">Now he can do the join! 2</span> <span class="hh-vi">Giờ anh join được rồi! 2</span></h2>

<Parallel>
<template #en>

You've seen all the parts of this query already…now here they are, put together in one piece.

</template>
<template #vi>

Các phần đã thấy… giờ ghép lại thành một:

</template>
</Parallel>

```
IEnumerable<Comic> comics = BuildCatalog(); Dictionary<int, decimal> values = GetPrices(); IEnumerable<Purchase> purchases = Purchase.FindPurchases(); var results = from comic in comics join purchase in purchases on comic.Issue equals purchase.Issue orderby comic.Issue ascending select new { comic.Name, comic.Issue, purchase.Price }; decimal gregsListValue = 0; decimal totalSpent = 0; foreach (var result in results) { gregsListValue += values[result.Issue]; totalSpent += result.Price; Console.WriteLine("Issue #{0} ({1}) bought for {2:c}", result.Issue, result.Name, result.Price); } Console.WriteLine("I spent {0:c} on comics worth {1:c}", totalSpent, gregsListValue); When Jimmy used a join clause, LINQ compared every item in the comics collection with each item in purchases to see which ones have comic.Issue equal to purchase.Issue. The select clause creates a result set with Name and Issue from the comic member, and Price from the purchase member.
```

<Parallel>
<template #en>

Jimmy's real happy because it let him that he knows LINQ, see just how hard a bargain he can drive!

</template>
<template #vi>

Jimmy rất vui vì biết LINQ, thấy mình mặc cả giỏi cỡ nào!

</template>
</Parallel>

```
Output: Issue #6 (Johnny America vs. the Pinko) bought for $3,600.00 Issue #19 (Rock and Roll (limited edition)) bought for $375.00 Issue #36 (Woman's Work) bought for $660.00 Issue #57 (Hippie Madness (misprinted)) bought for $13,215.00 Issue #68 (Revenge of the New Wave Freak (damaged)) bought for $225.00 I spent $18,075.00 on comics worth $18,525.00
```

<figure id="fig-14-037" data-figs="14.37">
  <img src="/figs-vi/ch14/fig-14-037.jpg" alt="Fig. 14.37" />
  <figcaption><strong>Fig. 14.37</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Now he can do the join! 2<br><strong>Hình 14.37</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Giờ anh join được rồi! 2</figcaption>
</figure>

<Parallel>
<template #en>

- ¢ ¢ The group clause tells LINQ to group the results together-when you use it, LINQ creates a sequence of group sequences.
- ¢ ¢ Every group contains members that have one member in common, called the group's key. Use the by keyword to specify the key for the group. Each group sequence has a Key member that contains the group's key.
- ¢ ¢ join queries use an on…equals clause to tell LINQ how to match the pairs of items.
- ¢ ¢ Use a join clause to tell LINQ to combine two collections into a single query. When you do, LINQ

compares every member of the first collection with every member of the second collection, including the matching pairs in the results.

- ¢ ¢ When you're doing a join query, you usually want a set of results that includes some members from the first collection and other members from the second collection. The select clause lets you build custom results from both of them. - ¢ ¢ You can use select new to construct custom LINQ query results that include only the items that you want in your result sequence.

</template>
<template #vi>

- ¢ ¢ group nhóm kết quả, tạo dãy nhóm. Dùng by chỉ khóa; mỗi nhóm có Key.
- ¢ ¢ join dùng on…equals để ghép cặp.
- ¢ ¢ join ghép hai tập hợp vào một truy vấn, so từng mục tập một với tập hai, gồm cặp khớp.
- ¢ ¢ Thường muốn kết quả lấy mỗi phần từ hai tập, select tạo kết quả tùy biến. select new tạo kết quả chỉ gồm mục bạn muốn.

</template>
</Parallel>

<figure id="fig-14-038" data-figs="14.38">
  <img src="/figs-vi/ch14/fig-14-038.jpg" alt="Fig. 14.38" />
  <figcaption><strong>Fig. 14.38</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Now he can do the join! 2<br><strong>Hình 14.38</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Giờ anh join được rồi! 2</figcaption>
</figure>

<h2><span class="hh-en">Q: I don't quite get how join works.</span> <span class="hh-vi">Hỏi: Mình chưa rõ join hoạt động sao.</span></h2>

<Parallel>
<template #en>

A: join works with any two sequences. Let's say you've got a collection of football players called players-its items are objects that have a Name property, a Position property, and a Number property. So we could pull out the players whose jerseys have a number bigger than 10 with this query:

</template>
<template #vi>

Đ: join làm việc với mọi hai dãy. Có players (Name, Position, Number), lấy cầu thủ áo >10:

</template>
</Parallel>

```
var results = from player in players where player.Number > 10 select player;
```

<Parallel>
<template #en>

Let's say we wanted to figure out each player's shirt size, and we've got a jerseys collection whose items have a Number property and a Size property. A join would work really well for that:

</template>
<template #vi>

Muốn biết size áo từng người, có jerseys (Number, Size). Join hợp:

</template>
</Parallel>

```
var results = from player in players where player.Number > 10 join shirt in jerseys on player.Number equals shirt.Number select shirt;
```

<Parallel>
<template #en>

Q: Hold on, that query will just give me a bunch of shirts. What if I want to connect each player to his shirt size, and I don't care about his number at all?

A: That's what anonymous types are for-you can construct an anonymous type that only has the data you want in it. And it lets you pick and choose from the various collections that you're joining together, too.

So you can select the player's name and the shirt's size, and nothing else:

</template>
<template #vi>

Hỏi: Khoan, truy vấn chỉ trả áo. Muốn gắn tên cầu thủ với size áo, chẳng cần số áo thì sao?

Đ: Đó là kiểu ẩn danh — tạo kiểu chỉ chứa dữ liệu muốn, chọn từ cả hai tập. Chọn Name và Size, không gì khác:

</template>
</Parallel>

```
var results = from player in players where player.Number > 10 join shirt in jerseys on player.Number equals shirt.Number select new { player.Name, shirt.Size };
```

<Parallel>
<template #en>

The IDE is smart enough to figure out exactly what results you'll be creating with your query. If you create a loop to enumerate through the results, as soon as you type the variable name the IDE will pop up an IntelliSense list. foreach (var r in results)

</template>
<template #vi>

IDE đủ thông minh biết kết quả. Gõ foreach (var r in results), IntelliSense hiện:

</template>
</Parallel>

<figure id="fig-14-039" data-figs="14.39">
  <img src="/figs-vi/ch14/fig-14-039.jpg" alt="Fig. 14.39" />
  <figcaption><strong>Fig. 14.39</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Q: I don't quite get how join works.<br><strong>Hình 14.39</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Hỏi: Mình chưa rõ join hoạt động sao.</figcaption>
</figure>

<Parallel>
<template #en>

Notice how the list has Name and Size in it. If you added more items to the select clause, they'd show up in the list too. That's because the query would create a different anonymous type with different members.

</template>
<template #vi>

Thấy Name, Size? Thêm mục vào select thì hiện thêm, vì tạo kiểu ẩn danh khác.

</template>
</Parallel>

<h2><span class="hh-en">Q: Can you rewind a minute and explain what var is again?</span> <span class="hh-vi">Hỏi: Nhắc lại var là gì được không?</span></h2>

<Parallel>
<template #en>

A: Yes, definitely. The var keyword solves a tricky problem that LINQ brings with it. Normally, when you call a method or execute a statement, it's absolutely clear what types you're working with. If you've got a method that returns a string, for instance, then you can only store its results in a string variable or field.

But LINQ isn't quite so simple. When you build a LINQ statement, it might return an anonymous type that isn't defined anywhere in your program. Yes, you know that it's going to be a sequence of some sort. But what kind of sequence will it be? You don't knowbecause the objects that are contained in the sequence depend entirely on what you put in your LINQ query. Take this query, for example, from Jimmy's program:

</template>
<template #vi>

Đ: Chắc chắn. var giải quyết vấn đề LINQ mang lại. Thường gọi phương thức thì kiểu rõ: trả string thì lưu string. / LINQ phức tạp hơn: trả kiểu ẩn danh không định nghĩa chỗ nào. Biết là dãy, nhưng dãy gì? Tùy vào select. Như truy vấn của Jimmy:

</template>
</Parallel>

```
var mostExpensive = from comic in comics where values[comic.Issue] > 500 orderby values[comic.Issue] descending select comic;
```

<Parallel>
<template #en>

What if you changed the last line to this:

</template>
<template #vi>

Nếu đổi dòng cuối thành:

</template>
</Parallel>

```
select new { Name = comic.Name, IssueNumber = "#" + comic.Issue };
```

<Parallel>
<template #en>

That returns a perfectly valid type: an anonymous type with two members, a string called Name and a string called IssueNumber. But we don't have a class definition for that type anywhere in our program! Sure, you don't actually need to run the program to see exactly how that type is defined. But the mostExpensive variable still needs to be declared with some type.

And that's why C# gives us the var keyword, which tells the compiler, "OK, we know that this is a valid type, but we can't exactly tell you what it is right now. So why don't you just figure that out yourself and not bother us with it? Thanks so much."

</template>
<template #vi>

Trả kiểu hợp lệ: ẩn danh có Name (string), IssueNumber (string). Nhưng chẳng có định nghĩa lớp nào! Biến mostExpensive vẫn phải khai báo kiểu gì đó.

Đó là lý do có var, báo trình biên dịch: "OK, hợp lệ nhưng chưa nói được là gì, tự suy giúp nhé."

</template>
</Parallel>

<figure id="fig-14-040" data-figs="14.40">
  <img src="/figs-vi/ch14/fig-14-040.jpg" alt="Fig. 14.40" />
  <figcaption><strong>Fig. 14.40</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Q: Can you rewind a minute and explain what var is again?<br><strong>Hình 14.40</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Hỏi: Nhắc lại var là gì được không?</figcaption>
</figure>

```
private void UpdateAvailableQueries() { AvailableQueries = new ObservableCollection<ComicQuery> { new ComicQuery("LINQ makes queries easy", "A sample query", "Let's show Jimmy how flexible LINQ is", CreateImageFromAssets("purple_250x250.jpg")), new ComicQuery("Expensive comics", "Comics over $500", "Comics whose value is over 500 bucks." + " Jimmy can use this to figure out which comics are most coveted.", CreateImageFromAssets("captain_amazing_250x250.jpg")), new ComicQuery("LINQ is versatile 1", "Modify every item returned from the query", "This code will add a string onto the end of each string in an array.", CreateImageFromAssets("bluegray_250x250.jpg")), new ComicQuery("LINQ is versatile 2", "Perform calculations on collections", "LINQ provides extension methods for your collections (and anything else" + " that implements IEnumerable<T>).", CreateImageFromAssets("purple_250x250.jpg")), new ComicQuery("LINQ is versatile 3", "Store all or part of your results in a new sequence", "Sometimes you'll want to keep your results from a LINQ query around.", CreateImageFromAssets("bluegray_250x250.jpg")), new ComicQuery("Group comics by price range", "Combine Jimmy's values into groups", "Jimmy buys a lot of cheap comic books, some midrange comic books, and" + " a few expensive ones, and he wants to know what his options are" + " before he decides what comics to buy.", CreateImageFromAssets("captain_amazing_250x250.jpg")), new ComicQuery("Join purchases with prices", "Let's see if Jimmy drives a hard bargain", "This query creates a list of Purchase classes that contain Jimmy's purchases" + " and compares them with the prices he found on Greg's List.", CreateImageFromAssets("captain_amazing_250x250.jpg")), }; } Adding these two ComicQuery objects to the AvailableQueries object initializer causes them to show up on the main page. Here's the code you need to add to Jimmy's app to make the last two LINQ queries show up.
```

<figure id="fig-14-041" data-figs="14.41">
  <img src="/figs-vi/ch14/fig-14-041.jpg" alt="Fig. 14.41" />
  <figcaption><strong>Fig. 14.41</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Q: Can you rewind a minute and explain what var is again?<br><strong>Hình 14.41</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Hỏi: Nhắc lại var là gì được không?</figcaption>
</figure>

```
public void UpdateQueryResults(ComicQuery query) { Title = query.Title; switch (query.Title) { case "LINQ makes queries easy": LinqMakesQueriesEasy(); break; case "Expensive comics": ExpensiveComics(); break; case "LINQ is versatile 1": LinqIsVersatile1(); break; case "LINQ is versatile 2": LinqIsVersatile2(); break; case "LINQ is versatile 3": LinqIsVersatile3(); break; case "Group comics by price range": CombineJimmysValuesIntoGroups(); break; case "Join purchases with prices": JoinPurchasesWithPrices(); break; } } class Purchase { public int Issue { get; set; } public decimal Price { get; set; } public static IEnumerable<Purchase> FindPurchases() { List<Purchase> purchases = new List<Purchase>() { new Purchase() { Issue = 68, Price = 225M }, new Purchase() { Issue = 19, Price = 375M }, new Purchase() { Issue = 6, Price = 3600M }, new Purchase() { Issue = 57, Price = 13215M }, new Purchase() { Issue = 36, Price = 660M }, }; return purchases; } public static PriceRange EvaluatePrice(decimal price) { if (price < 100M) return PriceRange.Cheap; else if (price < 1000M) return PriceRange.Midrange; else return PriceRange.Expensive; } } enum PriceRange { Cheap, Midrange, Expensive } Here are the new cases for the switch statement that call the query methods. Here's the Purchase class. EvaluatePrice() is now a static method in the class. Don't forget the PriceRange enum.
```

```
private void JoinPurchasesWithPrices() { IEnumerable<Comic> comics = BuildCatalog(); Dictionary<int, decimal> values = GetPrices(); IEnumerable<Purchase> purchases = Purchase.FindPurchases(); var results = from comic in comics join purchase in purchases on comic.Issue equals purchase.Issue orderby comic.Issue ascending select new { Comic = comic, Price = purchase.Price, Title = comic.Name, Subtitle = "Issue #" + comic.Issue, Description = String.Format("Bought for {0:c}", purchase.Price), Image = CreateImageFromAssets("captain_amazing_250x250.jpg"), }; decimal gregsListValue = 0; decimal totalSpent = 0; foreach (var result in results) { gregsListValue += values[result.Comic.Issue]; totalSpent += result.Price; CurrentQueryResults.Add(result); } Title = String.Format("I spent {0:c} on comics worth {1:c}", totalSpent, gregsListValue); } private void CombineJimmysValuesIntoGroups() { Dictionary<int, decimal> values = GetPrices(); var priceGroups = from pair in values group pair.Key by Purchase.EvaluatePrice(pair.Value) into priceGroup orderby priceGroup.Key descending select priceGroup; foreach (var group in priceGroups) { string message = String.Format("I found {0} {1} comics: issues ", group.Count(), group.Key); foreach (var price in group) message += price.ToString() + " "; CurrentQueryResults.Add( CreateAnonymousListViewItem(message, "captain_amazing_250x250.jpg")); } } The page title is bound to the Title property in the ComicQueryManager object, so this line will change it to a message telling Jimmy how much he spent and how much the comics are worth. Here are the methods with the LINQ queries.
```

<h2><span class="hh-en">Use semantic zoom to navigate your data</span> <span class="hh-vi">Dùng semantic zoom duyệt dữ liệu</span></h2>

<Parallel>
<template #en>

It's great to give Jimmy an overview of his collection, but let's give him a way to really drill down into the details. There's a very useful control that will let you add an extra dimension to your app's navigation. The semantic zoom is a scrollable control that lets your user switch between two different views of a sequence of data: a "zoomed out" view that shows an overview of the data, and a "zoomed in" view that shows more detail for each item in the sequence.

</template>
<template #vi>

Tổng quan bộ sưu tập cho Jimmy rồi, giờ cho anh soi chi tiết. Có điều khiển thêm chiều điều hướng: semantic zoom — cuộn được, chuyển giữa hai chế độ xem cùng dãy: "phóng xa" tổng quan, "phóng gần" chi tiết từng mục.

</template>
</Parallel>

<figure id="fig-14-042" data-figs="14.42">
  <img src="/figs-vi/ch14/fig-14-042.jpg" alt="Fig. 14.42" />
  <figcaption><strong>Fig. 14.42</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Use semantic zoom to navigate your data<br><strong>Hình 14.42</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Dùng semantic zoom duyệt dữ liệu</figcaption>
</figure>

<Parallel>
<template #en>

Semantic zoom allows you to display two different views of the same sequence of data: a zoomedout view that shows many items, and a zoomed-in view that shows more detail.

Use the button in the simulator to put it into pinch/zoom mode. Hold down the mouse button and use the scroll wheel to simulate pinch/zoom.

You can use pinch to zoom in and out of the semantic zoom control, just like you pinch to zoom your photos on your phone or tablet. You can also use the scroll wheel or click on items.

</template>
<template #vi>

Semantic zoom hiện hai chế độ: xa nhiều mục, gần chi tiết hơn.

Dùng nút simulator bật chế độ chụm/phóng, giữ chuột cuộn để giả lập.

Chụm như phóng ảnh trên điện thoại, hoặc cuộn, nhấn mục.

</template>
</Parallel>

<figure id="fig-14-043" data-figs="14.43">
  <img src="/figs-vi/ch14/fig-14-043.jpg" alt="Fig. 14.43" />
  <figcaption><strong>Fig. 14.43</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Use semantic zoom to navigate your data<br><strong>Hình 14.43</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Dùng semantic zoom duyệt dữ liệu</figcaption>
</figure>

<Parallel>
<template #en>

You can learn more about how semantic zoom fits into your apps here: http://msdn.microsoft.com/en-us/library/windows/apps/hh465319.aspx Here's the basic XAML pattern for the semantic zoom control. It uses a ListView or GridView control for the zoomed-out view, and another one for the zoomed-in view:

</template>
<template #vi>

Đọc thêm: http://msdn.microsoft.com/en-us/library/windows/apps/hh465319.aspx Mẫu XAML cơ bản: ListView/GridView cho xa, cái khác cho gần:

</template>
</Parallel>

<h2><span class="hh-en">&lt;SemanticZoom IsZoomedInViewActive="False" &gt; &lt;SemanticZoom.ZoomedOutView&gt;</span> <span class="hh-vi">&lt;SemanticZoom IsZoomedInViewActive="False" &gt; &lt;SemanticZoom.ZoomedOutView&gt;</span></h2>

<h2><span class="hh-en">&lt;ListView&gt;</span> <span class="hh-vi">&lt;ListView&gt;</span></h2>

<Parallel>
<template #en>

&lt;!-- This section contains a ListView or GridView to show the zoomed out overview view --&gt;

&lt;/ListView&gt; &lt;/SemanticZoom.ZoomedOutView&gt; &lt;SemanticZoom.ZoomedInView&gt; &lt;GridView&gt;

The GridView control is a lot like ListView. The main difference is that the ListView control scrolls its items vertically, while the GridView scrolls its items horizontally.

&lt;!-- This ListView or GridView shows the zoomed zoomed in detail view --&gt;

</template>
<template #vi>

&lt;!-- Chỗ này chứa ListView/GridView hiện tổng quan phóng xa --&gt; / &lt;/ListView&gt; &lt;/SemanticZoom.ZoomedOutView&gt; &lt;SemanticZoom.ZoomedInView&gt; &lt;GridView&gt; / GridView giống ListView, khác chính: ListView cuộn dọc, GridView cuộn ngang.

&lt;!-- ListView/GridView này hiện chi tiết phóng gần --&gt;

</template>
</Parallel>

<h2><span class="hh-en">&lt;GridView.ItemTemplate&gt;</span> <span class="hh-vi">&lt;GridView.ItemTemplate&gt;</span></h2>

<Parallel>
<template #en>

Both the zoomed-in and zoomed-out views contain a ListView or GridView control with a data template that contains controls to make the view work.

&lt;/GridView.ItemTemplate&gt;

&lt;/GridView&gt;

&lt;/SemanticZoom.ZoomedInView&gt;

&lt;/SemanticZoom&gt;

</template>
<template #vi>

Cả hai chế độ chứa ListView/GridView với data template:

&lt;/GridView.ItemTemplate&gt; / &lt;/GridView&gt; / &lt;/SemanticZoom.ZoomedInView&gt; / &lt;/SemanticZoom&gt;

</template>
</Parallel>

<h2><span class="hh-en">ListView and GridView implement ISemanticZoomInformation</span> <span class="hh-vi">ListView, GridView triển khai ISemanticZoomInformation</span></h2>

<Parallel>
<template #en>

The SemanticZoom control can only contain controls that implement the ISemanticZoomInformation interface, which has methods that let the SemanticZoom control initiate and complete the view change. Luckily, you don't need to implement this interface yourself. In the example on this page, we used a ListView to show the zoomed-out items, and a GridView to show the zoomed-in items.

</template>
<template #vi>

SemanticZoom chỉ chứa điều khiển triển khai ISemanticZoomInformation (phương thức bắt đầu, kết thúc đổi view). May không tự triển khai: dùng ListView cho xa, GridView cho gần.

</template>
</Parallel>

<h2><span class="hh-en">&lt;DataTemplate&gt;</span> <span class="hh-vi">&lt;DataTemplate&gt;</span></h2>

<Parallel>
<template #en>

&lt;!-- This ListView or GridView in this section shows the zoomed in detail view --&gt;

&lt;/DataTemplate&gt;

We happened to use a ListView for the zoomed-out view and a GridView for the zoomed-in view, but you can use either one for either of the views.

</template>
<template #vi>

&lt;!-- ListView/GridView ở đây hiện chi tiết phóng gần --&gt; / &lt;/DataTemplate&gt; / Ta dùng ListView xa, GridView gần, nhưng đổi qua lại đều được.

</template>
</Parallel>

<h2><span class="hh-en">Add semantic zoom to Jimmy's app</span> <span class="hh-vi">Thêm semantic zoom vào ứng dụng Jimmy</span></h2>

<Parallel>
<template #en>

Jimmy would love to be able to see all of the comics in his collection, and zoom in on individual comics to see details.

</template>
<template #vi>

Jimmy muốn xem hết truyện rồi phóng vào từng bộ xem chi tiết.

</template>
</Parallel>

<h2><span class="hh-en">Add a new item to the main page.</span> <span class="hh-vi">Thêm mục mới vào trang chính.</span></h2>

<Parallel>
<template #en>

Jimmy needs something to click on, so the first thing you'll do is add a new item to return all of the comics in the collection. First, add a method to ComicQueryManager to show all of the comics:

</template>
<template #vi>

Jimmy cần cái bấm, nên thêm mục trả tất cả truyện. Trước thêm phương thức vào ComicQueryManager:

</template>
</Parallel>

```
private void AllComics() { foreach (Comic comic in BuildCatalog()) { var result = new { Title = comic.Name, Subtitle = "Issue #" + comic.Issue, Description = "The Captain versus " + comic.MainVillain, Comic = comic, }; CurrentQueryResults.Add(result); } }
```

```
new ComicQuery("All comics in the collection", "Get all of the comics in the collection", "This query returns all of the comics", CreateImageFromAssets("captain_amazing_zoom_250x250.jpg")),
```

```
Image = CreateImageFromAssets("captain_amazing_zoom_250x250.jpg"), case "All comics in the collection": AllComics(); break; Next, add a new case to the switch statement in UpdateQueryResults(): And finish it off by adding a new ComicQuery object to the collection initializer in UpdateAvailableQueries(). You'll also need to add the captain_amazing_zoom_250x250.jpg image to the Assets/ folder. Download
```

<Parallel>
<template #en>

this image Head First

</template>
<template #vi>

this image Head First

</template>
</Parallel>

```
using Windows.UI.Xaml.Media.Imaging; class Comic { public string Name { get; set; } public int Issue { get; set; } public int Year { get; set; } public string CoverPrice { get; set; } public string Synopsis { get; set; } public string MainVillain { get; set; } public BitmapImage Cover { get; set; } } Add more properties to the Comic class. Semantic zoom only makes sense if you have details to zoom in on. It'll still be displaying Comic objects from the ComicQueryManager.CurrentQueryResults collection, so we just need to add those details to the Comic class and make sure to bind to those new properties in the zoomed-in view. file from the C# website.
```

<figure id="fig-14-044" data-figs="14.44">
  <img src="/figs-vi/ch14/fig-14-044.jpg" alt="Fig. 14.44" />
  <figcaption><strong>Fig. 14.44</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Add a new item to the main page.<br><strong>Hình 14.44</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Thêm mục mới vào trang chính.</figcaption>
</figure>

<h2><span class="hh-en">Add the detailed comic data.</span> <span class="hh-vi">Thêm dữ liệu chi tiết truyện.</span></h2>

<Parallel>
<template #en>

Modify the BuildCatalog() method to add more details about each comic. You'll also need to add images of the covers to your project's Assets. Download them from http://www.headfirstlabs.com/hfcsharp.

</template>
<template #vi>

Sửa BuildCatalog() thêm chi tiết từng truyện, thêm ảnh bìa vào Assets từ http://www.headfirstlabs.com/hfcsharp.

</template>
</Parallel>

```
public static IEnumerable<Comic> BuildCatalog() { return new List<Comic> { new Comic { Name = "Johnny America vs. the Pinko", Issue = 6, Year = 1949, CoverPrice = "10 cents", MainVillain = "The Pinko", Cover = CreateImageFromAssets("Captain Amazing Issue 6 cover.png"), Synopsis = "Captain Amazing must save America from Communists as The Pinko and his" + " communist henchmen threaten to take over Fort Knox and steal all of the nation's gold." }, new Comic { Name = "Rock and Roll (limited edition)", Issue = 19, Year = 1957, CoverPrice = "10 cents", MainVillain = "Doctor Vortran", Cover = CreateImageFromAssets("Captain Amazing Issue 19 cover.png"), Synopsis = "Doctor Vortran wreaks havoc with the nation's youth with his radio wave device that" + " uses the latest dance craze to send rock and roll fans into a mind-control trance." }, new Comic { Name = "Woman's Work", Issue = 36, Year = 1968, CoverPrice = "12 cents", MainVillain = "Hysterianna", Cover = CreateImageFromAssets("Captain Amazing Issue 36 cover.png"), Synopsis = "The Captain faces his first female foe, Hysterianna, whose incredible telepathic" + " and telekinetic abilities have allowed her to raise an all-girl army that" + " even the Captain has trouble resisting." }, new Comic { Name = "Hippie Madness (misprinted)", Issue = 57, Year = 1973, CoverPrice = "20 cents", MainVillain = "The Mayor", Cover = CreateImageFromAssets("Captain Amazing Issue 57 cover.png"), Synopsis = "A zombie apocalypse threatens Objectville when The Mayor rigs the election by" + " introducing his zombification agent into the city's cigarette supply." }, new Comic { Name = "Revenge of the New Wave Freak (damaged)", Issue = 68, Year = 1984, CoverPrice = "75 cents", MainVillain = "The Swindler", Cover = CreateImageFromAssets("Captain Amazing Issue 68 cover.png"), Synopsis = "A tainted batch of eye makeup turns Dr. Alvin Mudd into the Captain's new nemesis," + " in The Swindler's first appearance in a Captain Amazing comic." }, new Comic { Name = "Black Monday", Issue = 74, Year = 1986, CoverPrice = "75 cents", MainVillain = "The Mayor", Cover = CreateImageFromAssets("Captain Amazing Issue 74 cover.png"), Synopsis = "The Mayor returns to throw Objectville into a financial crisis by directing his" + " zombie creation powers to the floor of the Objectville Stock Exchange." }, new Comic { Name = "Tribal Tattoo Madness", Issue = 83, Year = 1996, CoverPrice = "Two bucks", MainVillain = "Mokey Man", Cover = CreateImageFromAssets("Captain Amazing Issue 83 cover.png"), Synopsis = "Monkey Man escapes from his island prison and wreaks havoc with his circus sideshow" + " of tattooed henchmen that and their deadly grunge ray." }, new Comic { Name = "The Death of an Object", Issue = 97, Year = 2013, CoverPrice = "Four bucks", MainVillain = "The Swindler", Cover = CreateImageFromAssets("Captain Amazing Issue 97 cover.png"), Synopsis = "The Swindler's clone army attacks Objectville in a ruse to trap and kill the " + " Captain. Can the scientists of Objectville find a way to bring him back?" }, }; }
```

<h2><span class="hh-en">Add a new Basic Page to hold the semantic zoom control. 4</span> <span class="hh-vi">Thêm Basic Page chứa semantic zoom. 4</span></h2>

<Parallel>
<template #en>

Jimmy's happy with the rest of the app, so instead of modifying the existing page, we'll add a whole new page. Add a new Basic Page called QueryDetailZoom.xaml.

Once it's added, go back to MainPage.xaml and modify its ItemClick event handler in the code-behind to navigate to a QueryDetailZoom page if the user clicks on the newly added query:

</template>
<template #vi>

Jimmy hài lòng phần còn lại, nên thêm trang mới thay sửa cũ. Thêm Basic Page QueryDetailZoom.xaml. Rồi về MainPage.xaml sửa ItemClick điều hướng tới QueryDetailZoom khi nhấn mục mới:

</template>
</Parallel>

```
private void ListView_ItemClick(object sender, ItemClickEventArgs e) { ComicQuery query = e.ClickedItem as ComicQuery; if (query != null) { if (query.Title == "All comics in the collection") this.Frame.Navigate(typeof(QueryDetailZoom), query); else this.Frame.Navigate(typeof(QueryDetail), query); } } Here's the new ItemClick event handler for MainPage.xaml. It checks the title of the query to see if it should navigate to a QueryDetail or QueryDetailZoom page.
```

<h2><span class="hh-en">Add a static ComicQueryManager resource to the new page. 5</span> <span class="hh-vi">Thêm tài nguyên tĩnh ComicQueryManager. 5</span></h2>

<Parallel>
<template #en>

The new QueryDetailZoom page works exactly like the existing QueryDetail page. You'll need to add a ComicQueryManager to the &lt;Page.Resources&gt; section of QueryDetailZoom.xaml. You don't need to update the AppName resource because the page will set that using C# code:

</template>
<template #vi>

QueryDetailZoom làm y hệt QueryDetail. Thêm ComicQueryManager vào &lt;Page.Resources&gt;. Không cần đổi AppName vì trang tự đặt bằng C#:

</template>
</Parallel>

```
<Page.Resources> <local:ComicQueryManager x:Name="comicQueryManager"/> <!-- TODO: Delete this line if the key AppName is declared in App.xaml --> <x:String x:Key="AppName">My Application</x:String> </Page.Resources>
```

<h2><span class="hh-en">Add the code-behind for the new detail page. 6</span> <span class="hh-vi">Thêm code-behind trang chi tiết mới. 6</span></h2>

<Parallel>
<template #en>

And you'll need to add exactly the same OnNavigatedTo() method to QueryDetailZoom.xaml.cs:

</template>
<template #vi>

Thêm y hệt OnNavigatedTo() vào QueryDetailZoom.xaml.cs:

</template>
</Parallel>

```
protected override void OnNavigatedTo(NavigationEventArgs e) { ComicQuery comicQuery = e.Parameter as ComicQuery; if (comicQuery != null) { comicQueryManager.UpdateQueryResults(comicQuery); pageTitle.Text = comicQueryManager.Title; } base.OnNavigatedTo(e); }
```

<h2><span class="hh-en">Create the XAML for the new detail page.</span> <span class="hh-vi">Tạo XAML trang chi tiết mới.</span></h2>

<Parallel>
<template #en>

There's just one more thing you need to do: build out the XAML for the QueryDetailZoom.xaml page so created so far, so we've spread the code across two pages to make it easier for you to understand what's going on.

Flip the page for the rest of the comic detail XAML.

</template>
<template #vi>

Còn xây XAML QueryDetailZoom.xaml — code dài nên chia hai trang cho dễ hiểu. / Lật trang xem nốt XAML chi tiết.

</template>
</Parallel>

```
<Grid Grid.Row="1" Margin="120,0" DataContext="{StaticResource ResourceKey=comicQueryManager}"> <Grid.RowDefinitions> <RowDefinition Height="Auto"/> <RowDefinition/> </Grid.RowDefinitions> <TextBlock Style="{StaticResource SubheaderTextStyle}" Margin="0,0,0,20" Text="Pinch to zoom in or out" /> <SemanticZoom IsZoomedInViewActive="False" Grid.Row="1"> <SemanticZoom.ZoomedOutView> <ListView ItemsSource="{Binding CurrentQueryResults}" Margin="0,0,20,0" ItemTemplate="{StaticResource Standard500x130ItemTemplate}" SelectionMode="None" /> </SemanticZoom.ZoomedOutView> <SemanticZoom.ZoomedInView> <GridView ItemsSource="{Binding CurrentQueryResults}" Margin="0,0,20,0" SelectionMode="None" x:Name="detailGridView"> <GridView.ItemTemplate> <DataTemplate> <Grid Height="780" Width="600" Margin="10"> <Grid.ColumnDefinitions> <ColumnDefinition Width="Auto"/> <ColumnDefinition/> </Grid.ColumnDefinitions> <Image Source="{Binding Comic.Cover}" Margin="0,0,20,0" Stretch="UniformToFill" Width="326" Height="500" VerticalAlignment="Top"/> that it contains a semantic zoom control that displays the comic book details. It's the biggest page you've We're putting the SemanticZoom in a grid row to make sure that its ListView and GridView controls can scroll. The zoomed-out view is a ListView that's exactly like the one on the QueryDetail page. The zoomed-in view is based on a GridView. Its data template is a grid that contains an Image control for the cover and a StackPanel of TextBlock controls for the other properties. The GridView's data template works just like ListView. Flip back to Chapter 10 to remind yourself how data templates work.
```

```
Edit queries with LINQPad There's a great learning tool for exploring and using LINQ. It's called LINQPad, and it's available for free from Joe Albahari (one of our superstar "Head First C#" technical reviewers who kept a lot of bugs out of this book). You can download it here: http://www.linqpad.net/ Here's the rest of the GridView's item template for the zoomed-in view. It displays the rest of the details in a set of TextBlock controls that are bound to properties on the Comic object. <StackPanel Grid.Column="1"> <TextBlock Text="Name" Style="{StaticResource CaptionTextStyle}" /> <TextBlock Text="{Binding Comic.Name}" Style="{StaticResource ItemTextStyle}" /> <TextBlock Text="Issue" Style="{StaticResource CaptionTextStyle}" Margin="0,10,0,0" /> <TextBlock Text="{Binding Comic.Issue}" Style="{StaticResource ItemTextStyle}" /> <TextBlock Text="Year" Style="{StaticResource CaptionTextStyle}" Margin="0,10,0,0" /> <TextBlock Text="{Binding Comic.Year}" Style="{StaticResource ItemTextStyle}" /> <TextBlock Text="Cover Price" Style="{StaticResource CaptionTextStyle}" Margin="0,10,0,0" /> <TextBlock Text="{Binding Comic.CoverPrice}" Style="{StaticResource ItemTextStyle}" /> <TextBlock Text="Main Villain" Style="{StaticResource CaptionTextStyle}" Margin="0,10,0,0" /> <TextBlock Text="{Binding Comic.MainVillain}" Style="{StaticResource ItemTextStyle}" /> <TextBlock Text="Synopsis" Style="{StaticResource CaptionTextStyle}" Margin="0,10,0,0" /> <TextBlock Text="{Binding Comic.Synopsis}" Style="{StaticResource ItemTextStyle}" /> </StackPanel> </Grid> </DataTemplate> </GridView.ItemTemplate> </GridView> </SemanticZoom.ZoomedInView> </SemanticZoom> </Grid>
```

<h2><span class="hh-en">You made Jimmy's day</span> <span class="hh-vi">Bạn làm Jimmy vui cả ngày</span></h2>

<Parallel>
<template #en>

Thanks to the new app you built, Jimmy has his collection totally organized. Nice work!

</template>
<template #vi>

Nhờ app bạn xây, Jimmy sắp xếp bộ sưu tập gọn gàng. Làm tốt!

</template>
</Parallel>

<figure id="fig-14-045" data-figs="14.45">
  <img src="/figs-vi/ch14/fig-14-045.jpg" alt="Fig. 14.45" />
  <figcaption><strong>Fig. 14.45</strong> Figure from Chapter 14: Querying data and building apps with LINQ — You made Jimmy's day<br><strong>Hình 14.45</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Bạn làm Jimmy vui cả ngày</figcaption>
</figure>

<figure id="fig-14-046" data-figs="14.46">
  <img src="/figs-vi/ch14/fig-14-046.jpg" alt="Fig. 14.46" />
  <figcaption><strong>Fig. 14.46</strong> Figure from Chapter 14: Querying data and building apps with LINQ — You made Jimmy's day<br><strong>Hình 14.46</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Bạn làm Jimmy vui cả ngày</figcaption>
</figure>

<h2><span class="hh-en">The IDE's Split App template helps you build apps for navigating data</span> <span class="hh-vi">Mẫu Split App giúp xây ứng dụng duyệt dữ liệu</span></h2>

<Parallel>
<template #en>

There's an easier way to build two-page apps that navigate between overview and detail pages to display grouped items. When you create a new project using the Split App template, the IDE automatically creates a project that lets the user navigate between an overview items page and a split page with the details. We can explore the Split App template by adapting the app that you built for Jimmy to use it.

</template>
<template #vi>

Có cách dễ xây app hai trang tổng quan–chi tiết cho mục nhóm: mẫu Split App tạo sẵn điều hướng trang danh sách và trang tách Chi tiết. Thử áp vào app Jimmy.

</template>
</Parallel>

<h2><span class="hh-en">Create a new Split App project and run it.</span> <span class="hh-vi">Tạo dự án Split App mới chạy thử.</span></h2>

<Parallel>
<template #en>

The Split App project template contains a class that generates sample data, which means that you can actually run it as soon as it's created.

Create a new Split App (XAML) project and name it JimmysComicsSplitApp so the namespaces match the code on the next few pages.

</template>
<template #vi>

Split App có lớp sinh dữ liệu mẫu nên chạy được ngay. / Tạo Split App (XAML) tên JimmysComicsSplitApp để namespace khớp code.

</template>
</Parallel>

<figure id="fig-14-047" data-figs="14.47">
  <img src="/figs-vi/ch14/fig-14-047.jpg" alt="Fig. 14.47" />
  <figcaption><strong>Fig. 14.47</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Create a new Split App project and run it.<br><strong>Hình 14.47</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Tạo dự án Split App mới chạy thử.</figcaption>
</figure>

<Parallel>
<template #en>

Change the app name to "Jimmy's Comics" using the AppName resource. In projects created with the Split App project template, the AppName resource is in the App.xaml file:

&lt;x:String x:Key="AppName"&gt;Jimmy's Comics&lt;/x:String&gt;

</template>
<template #vi>

Đổi tên app "Jimmy's Comics" qua AppName trong App.xaml:

&lt;x:String x:Key="AppName"&gt;Jimmy's Comics&lt;/x:String&gt;

</template>
</Parallel>

<figure id="fig-14-048" data-figs="14.48">
  <img src="/figs-vi/ch14/fig-14-048.jpg" alt="Fig. 14.48" />
  <figcaption><strong>Fig. 14.48</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Create a new Split App project and run it.<br><strong>Hình 14.48</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Tạo dự án Split App mới chạy thử.</figcaption>
</figure>

<figure id="fig-14-049" data-figs="14.49">
  <img src="/figs-vi/ch14/fig-14-049.jpg" alt="Fig. 14.49" />
  <figcaption><strong>Fig. 14.49</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Create a new Split App project and run it.<br><strong>Hình 14.49</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Tạo dự án Split App mới chạy thử.</figcaption>
</figure>

<figure id="fig-14-050" data-figs="14.50">
  <img src="/figs-vi/ch14/fig-14-050.jpg" alt="Fig. 14.50" />
  <figcaption><strong>Fig. 14.50</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Create a new Split App project and run it.<br><strong>Hình 14.50</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Tạo dự án Split App mới chạy thử.</figcaption>
</figure>

<figure id="fig-14-051" data-figs="14.51">
  <img src="/figs-vi/ch14/fig-14-051.jpg" alt="Fig. 14.51" />
  <figcaption><strong>Fig. 14.51</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Create a new Split App project and run it.<br><strong>Hình 14.51</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Tạo dự án Split App mới chạy thử.</figcaption>
</figure>

<figure id="fig-14-052" data-figs="14.52">
  <img src="/figs-vi/ch14/fig-14-052.jpg" alt="Fig. 14.52" />
  <figcaption><strong>Fig. 14.52</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Create a new Split App project and run it.<br><strong>Hình 14.52</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Tạo dự án Split App mới chạy thử.</figcaption>
</figure>

<figure id="fig-14-053" data-figs="14.53">
  <img src="/figs-vi/ch14/fig-14-053.jpg" alt="Fig. 14.53" />
  <figcaption><strong>Fig. 14.53</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Create a new Split App project and run it.<br><strong>Hình 14.53</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Tạo dự án Split App mới chạy thử.</figcaption>
</figure>

<figure id="fig-14-054" data-figs="14.54">
  <img src="/figs-vi/ch14/fig-14-054.jpg" alt="Fig. 14.54" />
  <figcaption><strong>Fig. 14.54</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Create a new Split App project and run it.<br><strong>Hình 14.54</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Tạo dự án Split App mới chạy thử.</figcaption>
</figure>

<h2><span class="hh-en">Add data classes to the DataModel folder. 2</span> <span class="hh-vi">Thêm lớp dữ liệu vào DataModel. 2</span></h2>

<Parallel>
<template #en>

Right-click on the DataModel folder in the Solution Explorer and choose Add→Class... to add a new class to the folder.

Create the ComicQueryManager class. When you create a class inside a folder, the IDE automatically generates it using a namespace that includes the folder name:

</template>
<template #vi>

Chuột phải DataModel → Add→Class... Tạo ComicQueryManager; khi tạo trong thư mục IDE tự thêm tên thư mục vào namespace:

</template>
</Parallel>

<figure id="fig-14-055" data-figs="14.55">
  <img src="/figs-vi/ch14/fig-14-055.jpg" alt="Fig. 14.55" />
  <figcaption><strong>Fig. 14.55</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Add data classes to the DataModel folder. 2<br><strong>Hình 14.55</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Thêm lớp dữ liệu vào DataModel. 2</figcaption>
</figure>

```
namespace JimmysComicsSplitApp.DataModel { class ComicQueryManager { } }
```

<Parallel>
<template #en>

Copy the contents of the ComicQueryManager class from your working Jimmy's Comics app and paste them into the newly generated Comic.cs file in the DataModel folder. Make sure you keep the JimmysComicsSplitApp. DataModel namespace-and don't forget the using statement.

Next, repeat the same steps to create the Comic, ComicQuery, and Purchase classes, as well as the PriceRange enum. They should all be created inside the DataModel folder, which means they should all be in the same JimmysComicsSplitApp.DataModel namespace.

Here's what your Solution Explorer should look like after the files are all added:

</template>
<template #vi>

Chép nội dung ComicQueryManager từ app Jimmy dán vào Comic.cs trong DataModel. Giữ namespace JimmysComicsSplitApp.DataModel, nhớ using. Làm lại cho Comic, ComicQuery, Purchase, PriceRange đều trong DataModel:

Solution Explorer sau khi thêm:

</template>
</Parallel>

<figure id="fig-14-056" data-figs="14.56">
  <img src="/figs-vi/ch14/fig-14-056.jpg" alt="Fig. 14.56" />
  <figcaption><strong>Fig. 14.56</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Add data classes to the DataModel folder. 2<br><strong>Hình 14.56</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Thêm lớp dữ liệu vào DataModel. 2</figcaption>
</figure>

<figure id="fig-14-057" data-figs="14.57">
  <img src="/figs-vi/ch14/fig-14-057.jpg" alt="Fig. 14.57" />
  <figcaption><strong>Fig. 14.57</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Add data classes to the DataModel folder. 2<br><strong>Hình 14.57</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Thêm lớp dữ liệu vào DataModel. 2</figcaption>
</figure>

<figure id="fig-14-058" data-figs="14.58">
  <img src="/figs-vi/ch14/fig-14-058.jpg" alt="Fig. 14.58" />
  <figcaption><strong>Fig. 14.58</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Add data classes to the DataModel folder. 2<br><strong>Hình 14.58</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Thêm lớp dữ liệu vào DataModel. 2</figcaption>
</figure>

<Parallel>
<template #en>

There was already a file inside the DataModel folder called SampleDataSource.cs, which contains code to generate all of the sample data that you saw when you ran the app.

Open it up-it actually works a lot like the data classes app you built for Jimmy. The file contains several classes, including a SampleDataGroup class (which represents higher-level groups, similar to your ComicQuery class) and a SampleDataItem class (which represents individual items, like your Comic class). The actual sample data is created in the constructor of the SampleDataSource class at the very bottom of the file.

The code-behind for the items page creates a new instance of the SampleDataSource class, and uses it to populate a dictionary called DefaultViewModel.

You'll learn more about what a ViewModel is and how to build one in Chapter 16.

</template>
<template #vi>

DataModel đã có SampleDataSource.cs sinh dữ liệu mẫu. Mở ra: cũng giống lớp dữ liệu bạn xây, có SampleDataGroup (nhóm, như ComicQuery) và SampleDataItem (mục, như Comic), dữ liệu tạo trong hàm khởi tạo SampleDataSource cuối tệp. Code-behind items page tạo SampleDataSource điền DefaultViewModel.

Chương 16 học ViewModel.

</template>
</Parallel>

<figure id="fig-14-059" data-figs="14.59">
  <img src="/figs-vi/ch14/fig-14-059.jpg" alt="Fig. 14.59" />
  <figcaption><strong>Fig. 14.59</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Add data classes to the DataModel folder. 2<br><strong>Hình 14.59</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Thêm lớp dữ liệu vào DataModel. 2</figcaption>
</figure>

<figure id="fig-14-060" data-figs="14.60">
  <img src="/figs-vi/ch14/fig-14-060.jpg" alt="Fig. 14.60" />
  <figcaption><strong>Fig. 14.60</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Add data classes to the DataModel folder. 2<br><strong>Hình 14.60</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Thêm lớp dữ liệu vào DataModel. 2</figcaption>
</figure>

<h2><span class="hh-en">That's right. The Split App template is built to make it easy for you to add your data.</span> <span class="hh-vi">Đúng vậy. Mẫu Split App thiết kế để dễ thêm dữ liệu.</span></h2>

<Parallel>
<template #en>

All you need to do to get your data into the Split App is make a few tweaks to the code-behind in the items page and split page, so that's what we'll do next. We'll also modify the split page so that it uses the same XAML to display the comic book cover and information in the detail page.

</template>
<template #vi>

Chỉ cần chỉnh vài chỗ code-behind items page và split page đưa dữ liệu vào. Ta cũng sửa split page hiện bìa, thông tin truyện.

</template>
</Parallel>

<figure id="fig-14-061" data-figs="14.61">
  <img src="/figs-vi/ch14/fig-14-061.jpg" alt="Fig. 14.61" />
  <figcaption><strong>Fig. 14.61</strong> Figure from Chapter 14: Querying data and building apps with LINQ — That's right. The Split App template is built to make it easy for you to add your data.<br><strong>Hình 14.61</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Đúng vậy. Mẫu Split App thiết kế để dễ thêm dữ liệu.</figcaption>
</figure>

<Parallel>
<template #en>

Comment out these lines.

Add this line

</template>
<template #vi>

Comment mấy dòng này. / Thêm dòng này

</template>
</Parallel>

<h2><span class="hh-en">Modify the code-behind in ItemsPage.xaml.cs.</span> <span class="hh-vi">Sửa code-behind ItemsPage.xaml.cs.</span></h2>

<Parallel>
<template #en>

Open ItemsPanel.xaml.cs and use Edit→Find and Replace to search for "TODO:" in the code. Have a look at the comments-the template is letting you know that this is where you replace the sample data. Comment out the next two lines that set the Items value in the DefaultViewModel dictionary, and replace them with your own code that reads the AvailableQueries property from a new ComicQueryManager object:

</template>
<template #vi>

Mở ItemsPanel.xaml.cs, Edit→Find and Replace tìm "TODO:". Comment hai dòng đặt Items trong DefaultViewModel, thay bằng đọc AvailableQueries từ ComicQueryManager mới:

</template>
</Parallel>

```
// TODO: Create an appropriate data model for your problem domain to replace the sample data //var sampleDataGroups = SampleDataSource.GetGroups((String)navigationParameter); //this.DefaultViewModel["Items"] = sampleDataGroups; this.DefaultViewModel["Items"] = new DataModel.ComicQueryManager().AvailableQueries;
```

<Parallel>
<template #en>

You'll also need to comment out the code in the ItemView\_ItemClick() event handler method, which attempts to cast the item that was clicked on to the SampleDataGroup type (it's passed into the event arguments as e.ClickedItem). The AvailableQueries property returns a collection of ComicQuery objects, so here's the new ItemClick() event handler:

</template>
<template #vi>

Cũng comment ItemView_ItemClick() ép mục sang SampleDataGroup (e.ClickedItem). AvailableQueries trả ComicQuery, handler mới:

</template>
</Parallel>

```
void ItemView_ItemClick(object sender, ItemClickEventArgs e) { // Navigate to the appropriate destination page, configuring the new page // by passing required information as a navigation parameter //var groupId = ((SampleDataGroup)e.ClickedItem).UniqueId; //this.Frame.Navigate(typeof(SplitPage), groupId); DataModel.ComicQuery query = e.ClickedItem as DataModel.ComicQuery; if (query != null) this.Frame.Navigate(typeof(SplitPage), query); }
```

<h2><span class="hh-en">Modify the code-behind in SplitPage.xaml.cs. 4</span> <span class="hh-vi">Sửa code-behind SplitPage.xaml.cs. 4</span></h2>

<Parallel>
<template #en>

The split page also has a comment with "TODO:" in the code, right above statements that set the Group and Items values in the DefaultViewModel dictionary. Replace them with code to set the group and items for the page using your comic book data model:

You created ComicQuery and the other classes in the DataModel folder, so they live in the DataModel namespace.

</template>
<template #vi>

Split page cũng có "TODO:" trên dòng đặt Group, Items. Thay bằng dữ liệu truyện:

Bạn tạo ComicQuery và các lớp trong DataModel nên cùng namespace DataModel.

</template>
</Parallel>

```
// TODO: Create an appropriate data model for your problem domain to replace the sample data // var group = SampleDataSource.GetGroup((String)navigationParameter); // this.DefaultViewModel["Group"] = group; // this.DefaultViewModel["Items"] = group.Items; DataModel.ComicQueryManager comicQueryManager = new DataModel.ComicQueryManager(); DataModel.ComicQuery query = navigationParameter as DataModel.ComicQuery; comicQueryManager.UpdateQueryResults(query); this.DefaultViewModel["Group"] = query; this.DefaultViewModel["Items"] = comicQueryManager.CurrentQueryResults;
```

<Parallel>
<template #en>

There's one other thing you need to do. The split page overrides the SaveState method, which allows it to remember which item was clicked on. The code that's generated casts the selected item to SampleDataItem, so comment out all of the code in the method to avoid casting exceptions.

</template>
<template #vi>

Một việc nữa: split page ghi đè SaveState ép mục sang SampleDataItem — comment hết để tránh lỗi ép kiểu.

</template>
</Parallel>

```
protected override void SaveState(Dictionary<String, Object> pageState) { // Comment out all of the code in this method }
```

<figure id="fig-14-062" data-figs="14.62">
  <img src="/figs-vi/ch14/fig-14-062.jpg" alt="Fig. 14.62" />
  <figcaption><strong>Fig. 14.62</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Modify the code-behind in SplitPage.xaml.cs. 4<br><strong>Hình 14.62</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Sửa code-behind SplitPage.xaml.cs. 4</figcaption>
</figure>

<figure id="fig-14-063" data-figs="14.63">
  <img src="/figs-vi/ch14/fig-14-063.jpg" alt="Fig. 14.63" />
  <figcaption><strong>Fig. 14.63</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Modify the code-behind in SplitPage.xaml.cs. 4<br><strong>Hình 14.63</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Sửa code-behind SplitPage.xaml.cs. 4</figcaption>
</figure>

<figure id="fig-14-064" data-figs="14.64">
  <img src="/figs-vi/ch14/fig-14-064.jpg" alt="Fig. 14.64" />
  <figcaption><strong>Fig. 14.64</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Modify the code-behind in SplitPage.xaml.cs. 4<br><strong>Hình 14.64</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Sửa code-behind SplitPage.xaml.cs. 4</figcaption>
</figure>

<h2><span class="hh-en">Add the image files to the Assets folder.</span> <span class="hh-vi">Thêm ảnh vào thư mục Assets.</span></h2>

<Parallel>
<template #en>

You'll need all of the image files from the app you built for Jimmy. Right-click on the Assets folder and choose Add→Existing Item... to bring up the Add Existing Item window. Navigate to the folder that has the code for the app you created earlier in the chapter and use Control-click to multiselect all of the files except for Logo.png, SmallLogo.png, SplashScreen.png, and StoreLogo.png. Click Add to add all of the files to your project's Assets folder.

</template>
<template #vi>

Cần mọi ảnh từ app Jimmy. Chuột phải Assets Add→Existing Item..., tới thư mục code, Ctrl-chọn mọi tệp trừ Logo.png, SmallLogo.png, SplashScreen.png, StoreLogo.png. Add.

</template>
</Parallel>

<h2><span class="hh-en">Your app now runs! The items page displays the available queries from the ComicQueryManager object...</span> <span class="hh-vi">Ứng dụng chạy rồi! Trang items hiện các truy vấn từ ComicQueryManager...</span></h2>

<figure id="fig-14-065" data-figs="14.65">
  <img src="/figs-vi/ch14/fig-14-065.jpg" alt="Fig. 14.65" />
  <figcaption><strong>Fig. 14.65</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Your app now runs! The items page displays the available queries from the ComicQueryManager object...<br><strong>Hình 14.65</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Ứng dụng chạy rồi! Trang items hiện các truy vấn từ ComicQueryManager...</figcaption>
</figure>

<figure id="fig-14-066" data-figs="14.66">
  <img src="/figs-vi/ch14/fig-14-066.jpg" alt="Fig. 14.66" />
  <figcaption><strong>Fig. 14.66</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Your app now runs! The items page displays the available queries from the ComicQueryManager object...<br><strong>Hình 14.66</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Ứng dụng chạy rồi! Trang items hiện các truy vấn từ ComicQueryManager...</figcaption>
</figure>

<Parallel>
<template #en>

...and the split page shows you the query results and lets you drill down into the details of each item.

</template>
<template #vi>

…và split page hiện kết quả truy vấn, cho soi chi tiết từng mục.

</template>
</Parallel>

<figure id="fig-14-067" data-figs="14.67">
  <img src="/figs-vi/ch14/fig-14-067.jpg" alt="Fig. 14.67" />
  <figcaption><strong>Fig. 14.67</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Your app now runs! The items page displays the available queries from the ComicQueryManager object...<br><strong>Hình 14.67</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Ứng dụng chạy rồi! Trang items hiện các truy vấn từ ComicQueryManager...</figcaption>
</figure>

<figure id="fig-14-068" data-figs="14.68">
  <img src="/figs-vi/ch14/fig-14-068.jpg" alt="Fig. 14.68" />
  <figcaption><strong>Fig. 14.68</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Your app now runs! The items page displays the available queries from the ComicQueryManager object...<br><strong>Hình 14.68</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Ứng dụng chạy rồi! Trang items hiện các truy vấn từ ComicQueryManager...</figcaption>
</figure>

<figure id="fig-14-069" data-figs="14.69">
  <img src="/figs-vi/ch14/fig-14-069.jpg" alt="Fig. 14.69" />
  <figcaption><strong>Fig. 14.69</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Your app now runs! The items page displays the available queries from the ComicQueryManager object...<br><strong>Hình 14.69</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Ứng dụng chạy rồi! Trang items hiện các truy vấn từ ComicQueryManager...</figcaption>
</figure>

<h2><span class="hh-en">Modify SplitPage.xaml to show the comic book details.</span> <span class="hh-vi">Sửa SplitPage.xaml hiện chi tiết truyện.</span></h2>

<Parallel>
<template #en>

The XAML in SplitPage.xaml uses templates to display the items on the lefthand side of the split, but it just uses straightforward, out-of-the-box XAML with data binding to show the details for the selected item on the righthand side. It includes this TextBlock that's bound to a Content property:

</template>
<template #vi>

XAML SplitPage.xaml dùng template bên trái, bên phải dùng XAML + liên kết dữ liệu thẳng, gồm TextBlock liên kết Content:

</template>
</Parallel>

```
<TextBlock Grid.Row="2" Grid.ColumnSpan="2" Margin="0,20,0,0" Text="{Binding Content}" Style="{StaticResource BodyTextStyle}"/>
```

<Parallel>
<template #en>

The sample data in SampleDataSource.cs includes a Content property that contains a large block of text. But we want our app to display information about comics in Jimmy's collection. Luckily, we already have a block of XAML that displays information nicely when it's bound to a Comic object. Find the content TextBlock and replace it with the comic detail XAML. Make sure you add the Grid.Row, Grid.ColumnSpan, and Margin properties to the outer grid:

We'll reuse these properties so the comic information appears in the same place on the page.

</template>
<template #vi>

SampleDataSource.cs có Content chữ dài. Ta muốn hiện thông tin truyện Jimmy. Đã có sẵn XAML hiển thị Comic đẹp — tìm TextBlock Content thay bằng XAML chi tiết, thêm Grid.Row, Grid.ColumnSpan, Margin vào lưới ngoài để cùng vị trí:

</template>
</Parallel>

```
<Grid Height="780" Width="600" Grid.Row="2" Grid.ColumnSpan="2" Margin="0,20,0,0"> <Grid.ColumnDefinitions> <ColumnDefinition Width="Auto"/> <ColumnDefinition/> </Grid.ColumnDefinitions> <Image Source="{Binding Comic.Cover}" Margin="0,0,20,0" Stretch="UniformToFill" Width="326" Height="500" VerticalAlignment="Top"/> <StackPanel Grid.Column="1"> <TextBlock Text="Name" Style="{StaticResource CaptionTextStyle}" /> <TextBlock Text="{Binding Comic.Name}" Style="{StaticResource ItemTextStyle}" /> <TextBlock Text="Issue" Style="{StaticResource CaptionTextStyle}" Margin="0,10,0,0" /> <TextBlock Text="{Binding Comic.Issue, Target}" Style="{StaticResource ItemTextStyle}" /> <TextBlock Text="Year" Style="{StaticResource CaptionTextStyle}" Margin="0,10,0,0" /> <TextBlock Text="{Binding Comic.Year}" Style="{StaticResource ItemTextStyle}" /> <TextBlock Text="Cover Price" Style="{StaticResource CaptionTextStyle}" Margin="0,10,0,0" /> <TextBlock Text="{Binding Comic.CoverPrice}" Style="{StaticResource ItemTextStyle}" /> <TextBlock Text="Main Villain" Style="{StaticResource CaptionTextStyle}" Margin="0,10,0,0" /> <TextBlock Text="{Binding Comic.MainVillain}" Style="{StaticResource ItemTextStyle}" /> <TextBlock Text="Synopsis" Style="{StaticResource CaptionTextStyle}" Margin="0,10,0,0" /> <TextBlock Text="{Binding Comic.Synopsis}" Style="{StaticResource ItemTextStyle}" /> </StackPanel> </Grid>
```

<figure id="fig-14-070" data-figs="14.70">
  <img src="/figs-vi/ch14/fig-14-070.jpg" alt="Fig. 14.70" />
  <figcaption><strong>Fig. 14.70</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Modify SplitPage.xaml to show the comic book details.<br><strong>Hình 14.70</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Sửa SplitPage.xaml hiện chi tiết truyện.</figcaption>
</figure>

<Parallel>
<template #en>

Now your Split App lets you drill down into the results of any query that returns comics, displaying the details of the selected comic on the split page.

</template>
<template #vi>

Giờ Split App soi được kết quả mọi truy vấn trả truyện, hiện chi tiết trên split page.

</template>
</Parallel>

<figure id="fig-14-071" data-figs="14.71">
  <img src="/figs-vi/ch14/fig-14-071.jpg" alt="Fig. 14.71" />
  <figcaption><strong>Fig. 14.71</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Modify SplitPage.xaml to show the comic book details.<br><strong>Hình 14.71</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Sửa SplitPage.xaml hiện chi tiết truyện.</figcaption>
</figure>

<Parallel>
<template #en>

The Expensive Comics query returns a sequence of anonymous objects that just have Title and Image properties.

Some of the queires don't return a Comic, so any field bound to the field will be empty. In Chapter 16, you'll learn about value converters, which you can use to hide these fields or display a default value.

</template>
<template #vi>

Expensive Comics trả dãy đối tượng ẩn danh chỉ Title, Image.

Một số truy vấn không trả Comic nên trường liên kết trống. Chương 16 học value converter ẩn trường hay hiện giá trị mặc định.

</template>
</Parallel>

<figure id="fig-14-072" data-figs="14.72">
  <img src="/figs-vi/ch14/fig-14-072.jpg" alt="Fig. 14.72" />
  <figcaption><strong>Fig. 14.72</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Modify SplitPage.xaml to show the comic book details.<br><strong>Hình 14.72</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Sửa SplitPage.xaml hiện chi tiết truyện.</figcaption>
</figure>

<Parallel>
<template #en>

These controls are bound to properties that are not in the data context, so they show up as blank on the page. Later in the book, you'll learn about tools that you can use to hide the labels or display a default value.

You can also add pages to your project using Items Page and Split Page templates using the same Add New Item feature in the IDE that you use to add the Basic Page. And there's another valuable template called Grid App that has three levels of navigation. You can learn more about the Grid App and Split App templates here: http://msdn.microsoft.com/en-us/library/windows/apps/hh768232.aspx

</template>
<template #vi>

Điều khiển liên kết thuộc tính không có trong data context nên hiện trống. Sau sách học công cụ ẩn nhãn hay giá trị mặc định.

Cũng thêm trang Items Page, Split Page bằng Add New Item như Basic Page. Còn mẫu Grid App ba cấp điều hướng. Tìm hiểu: http://msdn.microsoft.com/en-us/library/windows/apps/hh768232.aspx

</template>
</Parallel>

<figure id="fig-14-073" data-figs="14.73">
  <img src="/figs-vi/ch14/fig-14-073.jpg" alt="Fig. 14.73" />
  <figcaption><strong>Fig. 14.73</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Modify SplitPage.xaml to show the comic book details.<br><strong>Hình 14.73</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Sửa SplitPage.xaml hiện chi tiết truyện.</figcaption>
</figure>

<figure id="fig-14-074" data-figs="14.74">
  <img src="/figs-vi/ch14/fig-14-074.jpg" alt="Fig. 14.74" />
  <figcaption><strong>Fig. 14.74</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Modify SplitPage.xaml to show the comic book details.<br><strong>Hình 14.74</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Sửa SplitPage.xaml hiện chi tiết truyện.</figcaption>
</figure>

<figure id="fig-14-075" data-figs="14.75">
  <img src="/figs-vi/ch14/fig-14-075.jpg" alt="Fig. 14.75" />
  <figcaption><strong>Fig. 14.75</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Modify SplitPage.xaml to show the comic book details.<br><strong>Hình 14.75</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Sửa SplitPage.xaml hiện chi tiết truyện.</figcaption>
</figure>

<figure id="fig-14-076" data-figs="14.76">
  <img src="/figs-vi/ch14/fig-14-076.jpg" alt="Fig. 14.76" />
  <figcaption><strong>Fig. 14.76</strong> Figure from Chapter 14: Querying data and building apps with LINQ — Modify SplitPage.xaml to show the comic book details.<br><strong>Hình 14.76</strong> Hình từ Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ — Sửa SplitPage.xaml hiện chi tiết truyện.</figcaption>
</figure>
