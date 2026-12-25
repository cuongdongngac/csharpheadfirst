---
title: "Chapter 7: Interfaces and abstract classes"
description: "Chương 7: Giao diện và Lớp trừu tượng"
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 6: Tính kế thừa</span><span class=\"nav-en\">Chapter 6: Inheritance</span></span>"
  link: "/ch06/inheritance"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 8: Kiểu liệt kê và Tập hợp</span><span class=\"nav-en\">Chapter 8: Enums and collections</span></span>"
  link: "/ch08/enums-and-collections"
---

<h1><span class="hh-en">Chapter 7: Interfaces and abstract classes</span> <span class="hh-vi">Chương 7: Giao diện và Lớp trừu tượng</span></h1>

<h2><span class="hh-en">Actions speak louder than words.</span> <span class="hh-vi">Hành động nói lên nhiều hơn lời.</span></h2>

<Parallel>
<template #en>

Sometimes you need to group your objects together based on the things they can do rather than the classes they inherit from. That's where interfaces come in-they let you work with any class that can do the job. But with great power comes great responsibility, and any class that implements an interface must promise to fulfill all of its obligations…or the compiler will break their kneecaps, see?

</template>
<template #vi>

Đôi khi bạn cần nhóm đối tượng dựa trên những gì chúng LÀM được chứ không phải lớp chúng kế thừa. Đó là lúc giao diện (interface) ra đời — nó cho phép bạn làm việc với bất kỳ lớp nào làm được việc đó. Nhưng quyền lực lớn đi kèm trách nhiệm lớn: lớp triển khai giao diện phải hứa hoàn thành mọi nghĩa vụ… nếu không trình biên dịch sẽ "bẻ gối" nó, hiểu chứ?

</template>
</Parallel>

<figure id="fig-07-001" data-figs="7.1">
  <img src="/figs-vi/ch07/fig-07-001.jpg" alt="Fig. 7.1" />
  <figcaption><strong>Fig. 7.1</strong> Figure from Chapter 7: Interfaces and abstract classes — Actions speak louder than words.<br><strong>Hình 7.1</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Hành động nói lên nhiều hơn lời.</figcaption>
</figure>

<h2><span class="hh-en">Lots of things are still the same</span> <span class="hh-vi">Nhiều thứ vẫn giữ nguyên</span></h2>

<Parallel>
<template #en>

The bees in the new Hive Simulator will still consume honey in the same way they did before. The queen still needs to be able to assign work to the workers and see the shift reports that tell who's doing what. The workers work shifts just like they did before, too; it's just that the jobs they are doing have been elaborated a little bit.

</template>
<template #vi>

Ong trong trình mô phỏng tổ ong mới vẫn tiêu thụ mật như trước. Ong chúa vẫn gán việc cho ong thợ và xem báo cáo ca biết ai làm gì. Ong thợ vẫn làm ca như trước; chỉ là công việc của chúng được mô tả kỹ hơn một chút.

</template>
</Parallel>

<h2><span class="hh-en">We can use inheritance to create classes for different types of bees</span> <span class="hh-vi">Ta dùng kế thừa để tạo lớp cho các loại ong khác nhau</span></h2>

<figure id="fig-07-002" data-figs="7.2">
  <img src="/figs-vi/ch07/fig-07-002.jpg" alt="Fig. 7.2" />
  <figcaption><strong>Fig. 7.2</strong> Figure from Chapter 7: Interfaces and abstract classes — We can use inheritance to create classes for different types of bees<br><strong>Hình 7.2</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Ta dùng kế thừa để tạo lớp cho các loại ong khác nhau</figcaption>
</figure>

<h2><span class="hh-en">An interface tells a class that it must implement certain methods and properties</span> <span class="hh-vi">Giao diện bắt một lớp phải triển khai những phương thức và thuộc tính nhất định</span></h2>

<Parallel>
<template #en>

A class can only inherit from one other class. So creating two separate subclasses for the StingPatrol and NectarCollector bees won't help us if we have a bee that can do both jobs.

The queen's DefendTheHive() method can only tell StingPatrol objects to keep the hive safe. She'd love to train the other bees to use their stingers, but she doesn't have any way to command them to attack:

</template>
<template #vi>

Một lớp chỉ kế thừa được từ một lớp khác. Nên tạo hai lớp con riêng cho ong StingPatrol và NectarCollector sẽ không giúp gì nếu có một con ong làm được cả hai việc.

Phương thức DefendTheHive() của ong chúa chỉ bảo đối tượng StingPatrol bảo vệ tổ. Cô muốn huấn luyện các ong khác dùng ngòi, nhưng không có cách nào ra lệnh tấn công:

</template>
</Parallel>

```
class Queen { private void DefendTheHive(StingPatrol patroller) { ... } }
```

<Parallel>
<template #en>

I wish you guys could help defend the hive.

</template>
<template #vi>

Ước gì các bạn giúp bảo vệ tổ ong.

</template>
</Parallel>

<figure id="fig-07-003" data-figs="7.3">
  <img src="/figs-vi/ch07/fig-07-003.jpg" alt="Fig. 7.3" />
  <figcaption><strong>Fig. 7.3</strong> Figure from Chapter 7: Interfaces and abstract classes — An interface tells a class that it must implement certain methods and properties<br><strong>Hình 7.3</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Giao diện bắt một lớp phải triển khai những phương thức và thuộc tính nhất định</figcaption>
</figure>

<figure id="fig-07-004" data-figs="7.4">
  <img src="/figs-vi/ch07/fig-07-004.jpg" alt="Fig. 7.4" />
  <figcaption><strong>Fig. 7.4</strong> Figure from Chapter 7: Interfaces and abstract classes — An interface tells a class that it must implement certain methods and properties<br><strong>Hình 7.4</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Giao diện bắt một lớp phải triển khai những phương thức và thuộc tính nhất định</figcaption>
</figure>

<Parallel>
<template #en>

NectarC

NectarC You use an interface to require a class to include all of the methods and properties listed inside the interface-if it doesn't, the compiler will throw an error.

There are NectarCollector objects that know how to collect nectar from flowers, and instances of StingPatrol that can sharpen their stingers and patrol for enemies. But even if the queen could teach the NectarCollector to defend the hive by adding methods like SharpenStinger() and LookForEnemies() to its class definition, she still couldn't pass it into her DefendTheHive() method. She could use two different methods:

</template>
<template #vi>

NectarC / NectarC Bạn dùng giao diện để bắt một lớp phải chứa mọi phương thức và thuộc tính liệt kê trong giao diện — nếu thiếu, trình biên dịch báo lỗi.

Có đối tượng NectarCollector biết hái mật, và instance StingPatrol biết mài ngòi tuần tra kẻ địch. Nhưng dù ong chúa có dạy NectarCollector bảo vệ tổ bằng cách thêm SharpenStinger() và LookForEnemies() vào định nghĩa lớp, cô vẫn không truyền nó vào DefendTheHive() được. Cô phải dùng hai phương thức:

</template>
</Parallel>

<figure id="fig-07-005" data-figs="7.5">
  <img src="/figs-vi/ch07/fig-07-005.jpg" alt="Fig. 7.5" />
  <figcaption><strong>Fig. 7.5</strong> Figure from Chapter 7: Interfaces and abstract classes — An interface tells a class that it must implement certain methods and properties<br><strong>Hình 7.5</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Giao diện bắt một lớp phải triển khai những phương thức và thuộc tính nhất định</figcaption>
</figure>

<h2><span class="hh-en">private void DefendTheHive(StingPatrol patroller); private void AlternateDefendTheHive(NectarCollector patroller);</span> <span class="hh-vi">private void DefendTheHive(StingPatrol patroller); private void AlternateDefendTheHive(NectarCollector patroller);</span></h2>

<Parallel>
<template #en>

But that's not a particularly good solution. Both of those methods would be identical, because they'd call the same methods in the objects passed to them. The only difference is that one method would take a StingPatrol, and the other would take a NectarCollector that happens to have the methods necessary for patrolling the hive. And you already know how painful it is to maintain two identical methods.

Luckily, C# gives us interfaces to handle situations like that. Interfaces let you define a bunch of methods that a class must have.

An interface requires that a class has certain methods, and the way that it does that is by making the compiler throw errors if it doesn't find all the methods required by the interface in every class that implements it. Those methods can be coded directly in the class, or they can be inherited from a base class. The interface doesn't care how the methods or properties get there, as long as they're there when the code is compiled.

</template>
<template #vi>

Nhưng đó không phải lời giải tốt. Hai phương thức ấy sẽ giống hệt nhau, vì gọi cùng phương thức trên đối tượng truyền vào. Khác biệt duy nhất là một cái nhận StingPatrol, cái kia nhận NectarCollector vốn có sẵn phương thức tuần tra. Và bạn đã biết duy trì hai phương thức trùng lặp đau đầu thế nào.

May là C# có giao diện cho tình huống này. Giao diện cho phép bạn định nghĩa tập phương thức mà một lớp phải có.

Giao diện yêu cầu lớp có một số phương thức bằng cách bắt trình biên dịch báo lỗi nếu không tìm thấy trong mọi lớp triển khai nó. Các phương thức ấy có thể viết trực tiếp trong lớp hoặc kế thừa từ lớp cơ sở. Giao diện chẳng quan tâm chúng đến từ đâu, miễn là có mặt lúc biên dịch.

</template>
</Parallel>

<Parallel>
<template #en>

Even if the queen adds sting patrol methods to a NectarCollector object, she still can't pass it to her DefendTheHive() method because it expects a StingPatrol reference. She can't just set a StingPatrol reference equal to a NectarCollector object.

She could add a second method called AlternateDefendTheHive() that takes a NectarCollector reference instead, but that would be cumbersome and difficult to work with.

Plus, the DefendTheHive() and AlternateDefendTheHive() methods would be identical except for the type of the parameter. If she wanted to teach the BabyBeeCare or Maintenance objects to defend the hive, she'd need to keep adding new methods. What a mess!

</template>
<template #vi>

Dù ong chúa thêm phương thức tuần tra vào NectarCollector, cô vẫn không truyền nó vào DefendTheHive() được vì phương thức này cần tham chiếu StingPatrol. Cô không thể gán tham chiếu StingPatrol bằng một đối tượng NectarCollector.

Cô có thể thêm phương thức thứ hai AlternateDefendTheHive() nhận NectarCollector, nhưng thế vừa cồng kềnh vừa khó dùng.

Thêm nữa, DefendTheHive() và AlternateDefendTheHive() giống hệt nhau trừ kiểu tham số. Nếu muốn dạy BabyBeeCare hay Maintenance bảo vệ tổ, cô lại phải thêm phương thức mới. Rối rắm quá!

</template>
</Parallel>

<h2><span class="hh-en">Use the interface keyword to define an interface</span> <span class="hh-vi">Dùng từ khóa interface để định nghĩa giao diện</span></h2>

<Parallel>
<template #en>

Adding an interface to your program is a lot like adding a class, except you never write any methods. You just define the methods' return type and parameters, but instead of a block of statements inside curly brackets, you just end the line with a semicolon.

Interfaces do not store data, so you can't add any fields. But you can add definitions for properties. The reason is that get and set accessors are just methods, and interfaces are all about forcing classes to have certain methods with specific names, types, and parameters. So if you've got a problem that looks like it could be solved by adding a field to an interface, try using a property instead-odds are, it'll do what you're looking for.

</template>
<template #vi>

Thêm giao diện vào chương trình giống thêm lớp, ngoại trừ bạn không viết thân phương thức nào. Bạn chỉ định nghĩa kiểu trả về và tham số, rồi kết thúc dòng bằng dấu chấm phẩy thay vì khối lệnh trong ngoặc nhọn.

Giao diện không lưu dữ liệu nên không thêm field được. Nhưng bạn định nghĩa được property. Lý do là get/set accessor cũng là phương thức, và giao diện chuyên bắt lớp phải có phương thức với tên, kiểu, tham số cụ thể. Nên nếu bài toán tưởng cần thêm field vào giao diện, hãy thử property — khả năng cao nó làm đúng điều bạn muốn.

</template>
</Parallel>

<Parallel>
<template #en>

You declare an interface like this: Interfaces don't store data. So they don't have fields…but they can have properties.

Any class that implements this interface will need a SharpenStinger() method that takes an int parameter. interface IStingPatrol { } interface INectarCollector { } int AlertLevel { get;} int StingerLength { get; set;} bool LookForEnemies(); int SharpenStinger(int length);

</template>
<template #vi>

Bạn khai báo giao diện thế này: Giao diện không lưu dữ liệu, nên không có field… nhưng có thể có property.

Mọi lớp triển khai giao diện này cần phương thức SharpenStinger() nhận một int. interface IStingPatrol { } interface INectarCollector { } int AlertLevel { get;} int StingerLength { get; set;} bool LookForEnemies(); int SharpenStinger(int length);

</template>
</Parallel>

<h2><span class="hh-en">Interface names start with I</span> <span class="hh-vi">Tên giao diện bắt đầu bằng I</span></h2>

<Parallel>
<template #en>

Whenever you create an interface, you should make its name start with an uppercase I. There's no rule that says you need to do it, but it makes your code a lot easier to understand. You can see for yourself just how much easier that can make your life. Just go into the IDE to any blank line inside any method and type "I"-IntelliSense shows .NET interfaces.

Any class that implements this method must have all of these methods and properties, or the program won't compile.

You don't write the code for the methods in the interface, just their names. You write the code in the class that implements it.

So how does this help the queen? Now she can make one single method that takes any object that knows how to defend the hive:

</template>
<template #vi>

Mỗi khi tạo giao diện, bạn nên đặt tên bắt đầu bằng chữ I hoa. Không có luật bắt buộc, nhưng code dễ hiểu hơn nhiều. Tự kiểm chứng: vào IDE, ở dòng trống trong phương thức, gõ "I" — IntelliSense hiện các giao diện .NET.

Lớp triển khai giao diện này phải có toàn bộ phương thức và thuộc tính này, nếu không chương trình không biên dịch.

Bạn không viết code thân phương thức trong giao diện, chỉ tên. Code nằm ở lớp triển khai.

Vậy điều này giúp ong chúa thế nào? Giờ cô viết được một phương thức duy nhất nhận bất kỳ đối tượng nào biết bảo vệ tổ:

</template>
</Parallel>

<Parallel>
<template #en>

private void DefendTheHive(IStingPatrol patroller)

Since this takes an IStingPatrol reference, you can pass it ANY object that implements IStingPatrol.

This gives the queen a single method that can take a StingPatrol, NectarCollector, and any other bee that knows how to defend the hive-it doesn't matter which class she passes to the method. As long as it implements IStingPatrol, the DefendTheHive() method is guaranteed that the object has the methods and properties it needs to defend the hive.

</template>
<template #vi>

private void DefendTheHive(IStingPatrol patroller)

Vì nhận tham chiếu IStingPatrol, bạn truyền BẤT KỲ đối tượng nào triển khai IStingPatrol vào được.

Điều này cho ong chúa một phương thức duy nhất nhận StingPatrol, NectarCollector và mọi ong khác biết bảo vệ tổ — không quan tâm lớp nào được truyền. Miễn triển khai IStingPatrol, DefendTheHive() chắc chắn đối tượng có phương thức và thuộc tính cần thiết.

</template>
</Parallel>

<figure id="fig-07-006" data-figs="7.6">
  <img src="/figs-vi/ch07/fig-07-006.jpg" alt="Fig. 7.6" />
  <figcaption><strong>Fig. 7.6</strong> Figure from Chapter 7: Interfaces and abstract classes — Interface names start with I<br><strong>Hình 7.6</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Tên giao diện bắt đầu bằng I</figcaption>
</figure>

<Parallel>
<template #en>

Queen Everything in a public interface is automatically public, because you'll use it to define the public methods and properties of any class that implements it. void FindFlowers(); void GatherNectar(); void ReturnToHive();

</template>
<template #vi>

Queen Mọi thứ trong giao diện public tự động là public, vì dùng để định nghĩa phương thức và thuộc tính public của lớp triển khai. void FindFlowers(); void GatherNectar(); void ReturnToHive();

</template>
</Parallel>

<h2><span class="hh-en">Now you can create an instance of NectarStinger that does both jobs</span> <span class="hh-vi">Giờ bạn tạo được instance NectarStinger làm được cả hai việc</span></h2>

<Parallel>
<template #en>

You use the colon operator to implement an interface, just like you do for inheritance. It works like this: the first thing after the colon is the class it inherits from, followed by a list of interfaces-unless it doesn't inherit from a class, in which case it's just a list of interfaces (in no particular order).

</template>
<template #vi>

Bạn dùng toán tử hai chấm để triển khai giao diện, giống như kế thừa. Nguyên tắc: sau dấu hai chấm đầu tiên là lớp được kế thừa, rồi danh sách giao diện — nếu không kế thừa lớp nào thì chỉ là danh sách giao diện (không cần thứ tự).

</template>
</Parallel>

```
class NectarStinger : Worker, INectarCollector, IStingPatrol { public int AlertLevel { get; private set; } public int StingerLength { get; set; } public int Nectar { get; set; } public bool LookForEnemies() {...} public int SharpenStinger(int length) {...} public void FindFlowers() {...} public void GatherNectar() {...} public void ReturnToHive() {...} } You implement an interface with a colon operator, just like you inherit. You can use more than one interface if you separate them with commas. Every method in the interface has a method in the class. Otherwise it wouldn't compile. When you create a NectarStinger object, it will be able to do the job of both a NectarCollector and a StingPatrol worker bee. This class inherits from Worker and implements INectarCollector and IStingPatrol. The NectarStinger implements both interfaces, so it needs all of the methods and properties from each of them. When you've got a class that implements an interface, it acts just like any other class. You can instantiate it with new and use its methods: NectarStinger bobTheBee = new NectarStinger(); bobTheBee.LookForEnemies(); bobTheBee.FindFlowers();
```

<Parallel>
<template #en>

This is one of the tougher concepts to get into your brain. If it's not quite clear yet, keep reading. We'll have lots of examples throughout the chapter.

</template>
<template #vi>

Đây là một trong những khái niệm khó ngầm vào đầu nhất. Nếu còn chưa rõ, cứ đọc tiếp. Sách sẽ có rất nhiều ví dụ xuyên suốt chương.

</template>
</Parallel>

<figure id="fig-07-007" data-figs="7.7">
  <img src="/figs-vi/ch07/fig-07-007.jpg" alt="Fig. 7.7" />
  <figcaption><strong>Fig. 7.7</strong> Figure from Chapter 7: Interfaces and abstract classes — Now you can create an instance of NectarStinger that does both jobs<br><strong>Hình 7.7</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Giờ bạn tạo được instance NectarStinger làm được cả hai việc</figcaption>
</figure>

<Parallel>
<template #en>

Q: I still don't quite get how interfaces improve the beehive code. You'll still need to add a NectarStinger class, and it'll still have duplicate code…right?

A: Interfaces aren't about preventing you from duplicating code. They're about letting you use one class in more than one situation. The goal is to create one worker bee class that can do two different jobs. You'll still need to create classes for them-that's not the point. The point of the interfaces is that now you've got a way to have a class that does any number of jobs. Say the Queen has a PatrolTheHive() method that takes a StingPatrol object and a CollectNectar() method that takes a NectarCollector object. But you don't want StingPatrol to inherit from NectarCollector or vice versa-each class has public methods and properties that the other one shouldn't have. Now take a minute and try to think of a way to create one single class whose instances could be passed to both methods. Seriously, put the book down, take a minute and try to think up a way! How do you do it?

</template>
<template #vi>

Hỏi: Mình vẫn chưa hiểu giao diện cải thiện code tổ ong ra sao. Vẫn phải thêm lớp NectarStinger, và vẫn có code trùng lặp… đúng không?

Đ: Giao diện không nhằm ngăn bạn lặp code. Nó nhằm cho phép dùng một lớp trong nhiều tình huống. Mục tiêu là tạo một lớp ong thợ làm được hai việc khác nhau. Bạn vẫn tạo lớp cho chúng — đó không phải trọng tâm. Ý nghĩa của giao diện là giờ bạn có cách để một lớp làm bao nhiêu việc cũng được. Giả sử Queen có PatrolTheHive() nhận StingPatrol và CollectNectar() nhận NectarCollector. Bạn không muốn StingPatrol kế thừa NectarCollector hay ngược lại — mỗi lớp có phương thức, thuộc tính public mà lớp kia không nên có. Giờ hãy dành một phút nghĩ cách tạo một lớp duy nhất mà instance của nó truyền được vào cả hai phương thức. Nghiêm túc đấy, đặt sách xuống một phút mà nghĩ xem! Làm thế nào?

</template>
</Parallel>

<Parallel>
<template #en>

Interfaces fix that problem. Now you can create an IStingPatrol reference-and it can point to any object that implements IStingPatrol, no matter what the actual class is. It can point to a StingPatrol, or a NectarStinger, or even a totally unrelated object. If you've got an IStingPatrol reference pointing to an object, then you know you can use all of the methods and properties that are part of the IStingPatrol interface, regardless of the actual type of the object.

But the interface is only part of the solution. You'll still need to create a new class that implements it, since it doesn't actually come with any code. Interfaces aren't about avoiding the creation of extra classes or avoiding duplicate code. They're about making one class that can do more than one job without relying on inheritance, as inheritance brings a lot of extra baggage-you'll have to inherit every method, property, and field, not just those that have to do with the specific job.

</template>
<template #vi>

Giao diện giải quyết vấn đề đó. Giờ bạn tạo được tham chiếu IStingPatrol — nó trỏ tới bất kỳ đối tượng nào triển khai IStingPatrol, không quan tâm lớp thực tế là gì. Trỏ tới StingPatrol, NectarStinger, hay thậm chí đối tượng chẳng liên quan. Có tham chiếu IStingPatrol trỏ tới đối tượng, bạn biết chắc dùng được mọi phương thức và thuộc tính của IStingPatrol, bất kể kiểu thực tế.

Nhưng giao diện mới chỉ là một nửa lời giải. Bạn vẫn tạo lớp mới triển khai nó, vì giao diện không kèm code nào. Giao diện không nhằm tránh tạo lớp hay tránh lặp code. Nó nhằm tạo một lớp làm được nhiều việc mà không dựa vào kế thừa, vì kế thừa kéo theo nhiều "hành lý" — bạn phải thừa hưởng mọi phương thức, thuộc tính, trường, không chỉ thứ liên quan tới việc cụ thể.

</template>
</Parallel>

<Parallel>
<template #en>

Can you think of ways that you could still avoid duplicating code while using an interface? You could create a separate class called Stinger or Proboscis to contain the code that's specific to stinging or collecting nectar. NectarStinger and NectarCollector could both create a private instance of Proboscis, and any time they needed to collect nectar, they'd call its methods and set its properties.

</template>
<template #vi>

Bạn có nghĩ ra cách vẫn tránh lặp code khi dùng giao diện không? Tạo lớp riêng Stinger hay Proboscis chứa code riêng cho việc châm ngòi hay hái mật. NectarStinger và NectarCollector đều tạo instance private của Proboscis, và khi cần hái mật thì gọi phương thức, đặt thuộc tính của nó.

</template>
</Parallel>

<h2><span class="hh-en">Classes that implement interfaces have to include ALL of the interface's methods</span> <span class="hh-vi">Lớp triển khai giao diện phải có TẤT CẢ phương thức của giao diện</span></h2>

<Parallel>
<template #en>

Implementing an interface means that you have to have a method in the class for each and every property and method that's declared in the interface-if it doesn't have every one of them, it won't compile. If a class implements more than one interface, then it needs to include all of the properties and methods in each of the interfaces it implements. But don't take our word for it…

</template>
<template #vi>

Triển khai giao diện nghĩa là lớp phải có phương thức cho từng thuộc tính và phương thức khai báo trong giao diện — thiếu một cái là không biên dịch. Nếu lớp triển khai nhiều giao diện, nó cần chứa mọi thuộc tính và phương thức trong từng giao diện ấy. Nhưng đừng chỉ tin lời chúng tôi…

</template>
</Parallel>

<figure id="fig-07-008" data-figs="7.8">
  <img src="/figs-vi/ch07/fig-07-008.jpg" alt="Fig. 7.8" />
  <figcaption><strong>Fig. 7.8</strong> Figure from Chapter 7: Interfaces and abstract classes — Classes that implement interfaces have to include ALL of the interface's methods<br><strong>Hình 7.8</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Lớp triển khai giao diện phải có TẤT CẢ phương thức của giao diện</figcaption>
</figure>

<h2><span class="hh-en">Create a new console application and add a new class file called IStingPatrol.cs.</span> <span class="hh-vi">Tạo ứng dụng console mới và thêm tệp lớp IStingPatrol.cs.</span></h2>

<Parallel>
<template #en>

The IDE will add a file that has the line class IStingPatrol as usual. Replace that line with interface IStingPatrol, and type in the IStingPatrol interface from two pages ago. You've now added an interface to your project! Your program should now compile.

</template>
<template #vi>

IDE thêm tệp với dòng class IStingPatrol như thường. Đổi thành interface IStingPatrol rồi gõ định nghĩa IStingPatrol từ hai trang trước. Bạn vừa thêm giao diện vào dự án! Chương trình giờ biên dịch được.

</template>
</Parallel>

<h2><span class="hh-en">Add a Bee class to the project. 2</span> <span class="hh-vi">Thêm lớp Bee vào dự án. 2</span></h2>

```
Don't add any properties or methods yet. Just have it implement IStingPatrol: class Bee : IStingPatrol { }
```

<Parallel>
<template #en>

- Try to compile the program.

Select Rebuild from the Build menu. Uh oh-the compiler won't let you do it:

You'll see one of these "does not implement" errors for every member of IStingPatrol that's not implemented in the class. The compiler really wants you to implement every method in the interface.

- Add the methods and properties to the Bee class. 4

</template>
<template #vi>

- Thử biên dịch. Chọn Rebuild từ menu Build. Úi ôi — trình biên dịch không cho:

Bạn thấy một lỗi "does not implement" cho mỗi thành viên của IStingPatrol chưa được triển khai. Trình biên dịch thật sự muốn bạn triển khai mọi phương thức trong giao diện.

- Thêm phương thức và thuộc tính vào lớp Bee. 4

</template>
</Parallel>

<figure id="fig-07-009" data-figs="7.9">
  <img src="/figs-vi/ch07/fig-07-009.jpg" alt="Fig. 7.9" />
  <figcaption><strong>Fig. 7.9</strong> Figure from Chapter 7: Interfaces and abstract classes — Add a Bee class to the project. 2<br><strong>Hình 7.9</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Thêm lớp Bee vào dự án. 2</figcaption>
</figure>

<Parallel>
<template #en>

Add a LookForEnemies() method and a SharpenStinger() method. Make sure that their signatures match the ones in the interface-so LookForEnemies() has to return a bool, and SharpenStinger() takes an int parameter (choose any name) and returns an int; they don't have to do anything for now, so just return dummy values. Add an int property called AlertLevel with a get accessor (have it return any number), and an automatic int property called StingerLength with get and set accessors.

One more thing: make sure all the Bee members are marked public. Now the program will compile!

</template>
<template #vi>

Thêm LookForEnemies() và SharpenStinger(). Đảm bảo chữ ký khớp giao diện: LookForEnemies() trả bool, SharpenStinger() nhận int (tên tùy) và trả int; tạm chưa cần làm gì, cứ trả giá trị giả. Thêm thuộc tính int AlertLevel với get (trả số bất kỳ), và thuộc tính int tự động StingLength có get/set.

Một điều nữa: đảm bảo mọi thành viên Bee đều public. Giờ chương trình biên dịch được!

</template>
</Parallel>

<h2><span class="hh-en">Get a little practice using interfaces</span> <span class="hh-vi">Luyện tập đôi chút với giao diện</span></h2>

<Parallel>
<template #en>

Interfaces are really easy to use, and the best way to understand them is to start using them. So create a new Console Application project and get started!

</template>
<template #vi>

Giao diện rất dễ dùng, và cách hiểu tốt nhất là bắt đầu dùng. Nên tạo dự án Console Application mới và làm!

</template>
</Parallel>

<figure id="fig-07-010" data-figs="7.10">
  <img src="/figs-vi/ch07/fig-07-010.jpg" alt="Fig. 7.10" />
  <figcaption><strong>Fig. 7.10</strong> Figure from Chapter 7: Interfaces and abstract classes — Get a little practice using interfaces<br><strong>Hình 7.10</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Luyện tập đôi chút với giao diện</figcaption>
</figure>

<Parallel>
<template #en>

Here's the TallGuy class, and the code for the Main() method in Program.cs that instantiates it using an object initializer and calls its TalkAboutYourself() method. Nothing new here-we'll use it in a minute:

</template>
<template #vi>

Đây là lớp TallGuy, cùng code Main() trong Program.cs khởi tạo bằng object initializer và gọi TalkAboutYourself(). Chẳng có gì mới — lát nữa ta dùng lại:

</template>
</Parallel>

```
class TallGuy { public string Name; public int Height; public void TalkAboutYourself() { Console.WriteLine("My name is " + Name + " and I'm " + Height + " inches tall."); } } static void Main(string[] args) { TallGuy tallGuy = new TallGuy() { Height = 74, Name = "Jimmy" }; tallGuy.TalkAboutYourself(); }
```

<Parallel>
<template #en>

You already know that everything inside an interface has to be public, but don't take our word for it. Add a new IClown interface to your project, just like you would add a class: right-click on the project in the Solution Explorer, select Add→New Item... and choose . Make sure it's called IClown.cs. The IDE will create an interface that includes this declaration:

</template>
<template #vi>

Bạn đã biết mọi thứ trong giao diện phải public, nhưng đừng chỉ tin lời chúng tôi. Thêm giao diện IClown mới như thêm lớp: nhấp chuột phải dự án trong Solution Explorer, Add→New Item..., chọn . Đặt tên IClown.cs. IDE tạo giao diện với khai báo:

</template>
</Parallel>

```
interface IClown { Now try to declare a private method inside the interface: private void Honk(); Select Build→Build Solution in the IDE. You'll see this error:
```

<Parallel>
<template #en>

Now go ahead and delete the private access modifier-the error will go away and your program will compile just fine.

Before you go on to the next page, see if you can create the rest of the IClown interface, and modify the TallGuy class to implement this interface. Your new IClown interface should have a void method called Honk that doesn't take any parameters, and a string read-only property called FunnyThingIHave that has a get accessor but no set accessor.

You don't need to type "public" inside the interface, because it automatically makes every property and method public.

5

Here's the interface-did you get it right?

</template>
<template #vi>

Giờ xóa công cụ sửa private — lỗi biến mất và chương trình biên dịch ổn.

Trước khi sang trang sau, thử tạo nốt IClown và sửa TallGuy để triển khai giao diện này. IClown cần phương thức void Honk không tham số, và thuộc tính string chỉ đọc FunnyThingIHave có get không set.

Không cần gõ "public" trong giao diện, vì nó tự đặt mọi thuộc tính và phương thức thành public.

5

Đây là giao diện — bạn làm đúng chưa?

</template>
</Parallel>

```
interface IClown { string FunnyThingIHave { get; } void Honk(); }
```

<Parallel>
<template #en>

Here's an example of an interface that has a get accessor without a set accessor. Remember, interfaces can't contain fields, but when you implement this read-only property in a class, it'll look like a field to other objects.

OK, now modify the TallGuy class so that it implements IClown. Remember, the colon operator is always followed by the base class to inherit from (if any), and then a list of interfaces to implement, all separated by commas. Since there's no base class and only one interface to implement, the declaration looks like this:

</template>
<template #vi>

Đây là ví dụ giao diện có get mà không set. Nhớ giao diện không chứa field, nhưng khi bạn triển khai thuộc tính chỉ đọc này trong lớp, nó trông như field với đối tượng khác.

OK, giờ sửa TallGuy để triển khai IClown. Nhớ toán tử hai chấm luôn theo sau bởi lớp cơ sở (nếu có), rồi danh sách giao diện, cách nhau bằng dấu phẩy. Vì không có lớp cơ sở và chỉ một giao diện, khai báo thế này:

</template>
</Parallel>

```
class TallGuy : IClown TallGuy will implement the IClown interface.
```

<Parallel>
<template #en>

Then make sure the rest of the class is the same, including the two fields and the method. Select Build Solution from the Build menu in the IDE to compile and build the program. You'll see two errors, including this one:

</template>
<template #vi>

Rồi đảm bảo phần còn lại của lớp giữ nguyên, gồm hai field và phương thức. Chọn Build Solution để biên dịch. Bạn thấy hai lỗi, trong đó có:

</template>
</Parallel>

<Parallel>
<template #en>

'TallGuy' does not implement interface member 'IClown.Honk()' The errors will go away as soon as you add all of the methods and properties defined in the interface. So go ahead and implement the interface. Add a readonly string property called FunnyThingIHave with a get accessor that always returns the string "big shoes". Then add a Honk() method that writes "Honk honk!" to the console.

</template>
<template #vi>

'TallGuy' does not implement interface member 'IClown.Honk()' Lỗi biến mất ngay khi thêm đủ phương thức và thuộc tính định nghĩa trong giao diện. Nên triển khai đi: thêm thuộc tính string chỉ đọc FunnyThingIHave với get luôn trả "big shoes". Rồi thêm Honk() in "Honk honk!" ra console.

</template>
</Parallel>

```
Here's what it'll look like: public string FunnyThingIHave { get { return "big shoes"; } } public void Honk() { Console.WriteLine("Honk honk!"); }
```

<Parallel>
<template #en>

All the interface requires is that a class that implements it has a property called FunnyThingIHave with a get accessor. You can put any get accessor in there, even one that just returns the same string every time. Most get accessors won't do this, but this will work just fine if it does what you need it to do.

Now your code will compile! Update your Main() method so that it calls the TallGuy object's Honk() method to print the "Honk

- honk!" line to the console. 6

The interface says that you need a public void method called Honk, but it doesn't say what that method needs to do. It can do anything at all-no matter what it does, the code will compile as long as some method is there with the right signature.

</template>
<template #vi>

Giao diện chỉ cần lớp có thuộc tính FunnyThingIHave với get accessor. Bạn đặt get bất kỳ, kể cả trả mãi một chuỗi. Hầu hết get không thế, nhưng thế vẫn chạy tốt nếu đáp ứng nhu cầu.

Giờ code biên dịch! Cập nhật Main() gọi Honk() để in "Honk

- honk!" ra console. 6 / Giao diện chỉ bắt có phương thức public void Honk, không quy định nó làm gì. Làm gì cũng được, miễn có phương thức đúng chữ ký là biên dịch.

</template>
</Parallel>

<Parallel>
<template #en>

What the IDE is telling you is that when you said TallGuy would implement IClown, you promised to add all of the properties and methods in that interface…and then you broke that promise!

</template>
<template #vi>

IDE đang báo: khi bạn nói TallGuy sẽ triển khai IClown, bạn hứa thêm mọi thuộc tính và phương thức trong giao diện… và bạn đã nuốt lời!

</template>
</Parallel>

<h2><span class="hh-en">You can't instantiate an interface, but you can reference an interface</span> <span class="hh-vi">Không thể khởi tạo giao diện, nhưng có thể tham chiếu tới giao diện</span></h2>

<Parallel>
<template #en>

Say you had a method that needed an object that could perform the FindFlowers() method. Any object that implemented the INectarCollector interface would do. It could be a Worker object, Robot object, or Dog object, as long as it implements the INectarCollector interface.

That's where interface references come in. You can use one to refer to an object that implements the interface you need and you'll always be sure that it has the right methods for your purpose-even if you don't know much else about it.

</template>
<template #vi>

Giả sử có phương thức cần đối tượng làm được FindFlowers(). Bất kỳ đối tượng nào triển khai INectarCollector đều được: Worker, Robot hay Dog, miễn triển khai giao diện.

Đó là lúc tham chiếu giao diện vào cuộc. Dùng nó để trỏ tới đối tượng triển khai giao diện bạn cần, và bạn luôn chắc nó có phương thức đúng, dù chẳng biết gì thêm về nó.

</template>
</Parallel>

<h2><span class="hh-en">This won't work…</span> <span class="hh-vi">Cái này không chạy…</span></h2>

<Parallel>
<template #en>

You can create an array of IWorker references, but you can't instantiate an interface. But what you can do is point those references at new instances of classes that implement IWorker. Now you can have an array that holds many different kinds of objects!

If you try to instantiate an interface, the compiler will complain.

</template>
<template #vi>

Bạn tạo được mảng tham chiếu IWorker, nhưng không khởi tạo được giao diện. Cái bạn làm được là trỏ các tham chiếu đó tới instance mới của lớp triển khai IWorker. Giờ mảng chứa được nhiều loại đối tượng khác nhau!

Nếu thử khởi tạo giao diện, trình biên dịch phàn nàn.

</template>
</Parallel>

<h2><span class="hh-en">IStingPatrol dennis = new IStingPatrol();</span> <span class="hh-vi">IStingPatrol dennis = new IStingPatrol();</span></h2>

<Parallel>
<template #en>

You can't use the new keyword with an interface, which makes sense-the methods and properties don't have any implementation. If you could create an object from an interface, how would it know how to behave?

</template>
<template #vi>

Không dùng new với giao diện, cũng hợp lý thôi — phương thức và thuộc tính chẳng có code triển khai. Nếu tạo được đối tượng từ giao diện, nó biết hành xử thế nào?

</template>
</Parallel>

<h2><span class="hh-en">…but this will.</span> <span class="hh-vi">…nhưng cái này được.</span></h2>

<Parallel>
<template #en>

Remember how you could pass a BLT reference into any class that expects a Sandwich, because BLT inherits from Sandwich? Well, this is the same thing-you can use a NectarStinger in any method or statement that expects an IStingPatrol.

</template>
<template #vi>

Nhớ không, bạn truyền tham chiếu BLT vào lớp cần Sandwich vì BLT kế thừa Sandwich? Cũng giống vậy: dùng được NectarStinger ở bất kỳ phương thức hay lệnh nào cần IStingPatrol.

</template>
</Parallel>

<h2><span class="hh-en">NectarStinger fred = new NectarStinger(); IStingPatrol george = fred;</span> <span class="hh-vi">NectarStinger fred = new NectarStinger(); IStingPatrol george = fred;</span></h2>

<Parallel>
<template #en>

The first line is an ordinary new statement, creating a reference called Fred and pointing it to a NectarStinger object.

The second line is where things start to get interesting, because that line of code creates a new reference variable using IStingPatrol. That line may look a little odd when you first see it. But look at this:

NectarStinger ginger = fred;

You know what this third statement does-it creates a new NectarStinger reference called ginger and points it at whatever object fred is pointing to. The george statement uses IStingPatrol the same way.

</template>
<template #vi>

Dòng đầu là lệnh new bình thường, tạo tham chiếu Fred trỏ tới đối tượng NectarStinger.

Dòng hai bắt đầu thú vị, vì tạo biến tham chiếu mới kiểu IStingPatrol. thoạt nhìn hơi lạ. Nhưng xem:

NectarStinger ginger = fred;

Bạn biết dòng ba làm gì: tạo tham chiếu NectarStinger ginger trỏ tới đúng đối tượng fred đang trỏ. Dòng george dùng IStingPatrol cũng thế.

</template>
</Parallel>

<h2><span class="hh-en">So what happened?</span> <span class="hh-vi">Vậy chuyện gì đã xảy ra?</span></h2>

<Parallel>
<template #en>

There's only one new statement, so only one object was created. The second statement created a reference variable called george that can point to an instance of any class that implements IStingPatrol.

Even though this object can do more, when you use an interface reference you only have access to the methods in the interface. objec

NectarS

</template>
<template #vi>

Chỉ có một lệnh new nên chỉ một đối tượng được tạo. Dòng hai tạo biến tham chiếu george có thể trỏ tới instance của bất kỳ lớp nào triển khai IStingPatrol.

Dù đối tượng làm được nhiều hơn, khi dùng tham chiếu giao diện bạn chỉ truy cập được phương thức trong giao diện. objec / NectarS

</template>
</Parallel>

<figure id="fig-07-011" data-figs="7.11">
  <img src="/figs-vi/ch07/fig-07-011.jpg" alt="Fig. 7.11" />
  <figcaption><strong>Fig. 7.11</strong> Figure from Chapter 7: Interfaces and abstract classes — So what happened?<br><strong>Hình 7.11</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Vậy chuyện gì đã xảy ra?</figcaption>
</figure>

<h2><span class="hh-en">Interface references work just like object references</span> <span class="hh-vi">Tham chiếu giao diện hoạt động như tham chiếu đối tượng</span></h2>

<Parallel>
<template #en>

You already know all about how objects live on the heap. When you work with an interface reference, it's just another way to refer to the same objects you've already been using.

</template>
<template #vi>

Bạn đã biết đối tượng nằm trên heap thế nào. Khi làm việc với tham chiếu giao diện, đó chỉ là một cách nữa trỏ tới chính những đối tượng bạn vẫn dùng.

</template>
</Parallel>

<h2><span class="hh-en">Objects are created as usual.</span> <span class="hh-vi">Đối tượng được tạo như thường.</span></h2>

<Parallel>
<template #en>

Both of these classes implement IStingPatrol.

StingPatrol biff = new StingPatrol(); NectarCollector bertha = new NectarCollector();

Let's assume that StingPatrol implements the IStingPatrol interface and NectarCollector implements the INectarCollector interface.

</template>
<template #vi>

Cả hai lớp này triển khai IStingPatrol.

StingPatrol biff = new StingPatrol(); NectarCollector bertha = new NectarCollector();

Giả sử StingPatrol triển khai IStingPatrol và NectarCollector triển khai INectarCollector.

</template>
</Parallel>

<h2><span class="hh-en">Add IStingPatrol and INectarCollector references.</span> <span class="hh-vi">Thêm tham chiếu IStingPatrol và INectarCollector.</span></h2>

<Parallel>
<template #en>

You can use interface references just like you use any other reference type.

IStingPatrol defender = biff; INectarCollector cutiePie = bertha;

These two statements use interfaces to create new references to existing objects. You can only point an interface reference at an instance of a class that implements it.

</template>
<template #vi>

Bạn dùng tham chiếu giao diện như mọi kiểu tham chiếu khác.

IStingPatrol defender = biff; INectarCollector cutiePie = bertha;

Hai lệnh này dùng giao diện tạo tham chiếu mới tới đối tượng có sẵn. Chỉ trỏ tham chiếu giao diện tới instance của lớp triển khai nó.

</template>
</Parallel>

<h2><span class="hh-en">An interface reference will keep an object alive.</span> <span class="hh-vi">Tham chiếu giao diện giữ đối tượng tồn tại.</span></h2>

<Parallel>
<template #en>

When there aren't any references pointing to an object, it disappears. But there's no rule that says those references all have to be the same type! An interface reference is just as good as an object reference when it comes to keeping track of objects. biff = null;

This object didn't disappear, because Defender is still pointing to it.

</template>
<template #vi>

Khi không còn tham chiếu nào trỏ tới đối tượng, nó biến mất. Nhưng không có luật nào bắt các tham chiếu ấy cùng kiểu! Tham chiếu giao diện cũng giữ đối tượng tốt như tham chiếu đối tượng. biff = null;

Đối tượng này chưa biến mất, vì Defender vẫn trỏ tới nó.

</template>
</Parallel>

<h2><span class="hh-en">Assign a new instance to an interface reference.</span> <span class="hh-vi">Gán instance mới vào tham chiếu giao diện.</span></h2>

<Parallel>
<template #en>

You don't actually need an object reference-you can create a new object and assign it straight to an interface reference variable.

INectarCollector gatherer = new NectarStinger();

</template>
<template #vi>

Thực ra không cần tham chiếu đối tượng — bạn tạo đối tượng mới gán thẳng vào biến tham chiếu giao diện.

INectarCollector gatherer = new NectarStinger();

</template>
</Parallel>

<figure id="fig-07-012" data-figs="7.12">
  <img src="/figs-vi/ch07/fig-07-012.jpg" alt="Fig. 7.12" />
  <figcaption><strong>Fig. 7.12</strong> Figure from Chapter 7: Interfaces and abstract classes — Assign a new instance to an interface reference.<br><strong>Hình 7.12</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Gán instance mới vào tham chiếu giao diện.</figcaption>
</figure>

<figure id="fig-07-013" data-figs="7.13">
  <img src="/figs-vi/ch07/fig-07-013.jpg" alt="Fig. 7.13" />
  <figcaption><strong>Fig. 7.13</strong> Figure from Chapter 7: Interfaces and abstract classes — Assign a new instance to an interface reference.<br><strong>Hình 7.13</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Gán instance mới vào tham chiếu giao diện.</figcaption>
</figure>

<figure id="fig-07-014" data-figs="7.14">
  <img src="/figs-vi/ch07/fig-07-014.jpg" alt="Fig. 7.14" />
  <figcaption><strong>Fig. 7.14</strong> Figure from Chapter 7: Interfaces and abstract classes — Assign a new instance to an interface reference.<br><strong>Hình 7.14</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Gán instance mới vào tham chiếu giao diện.</figcaption>
</figure>

<Parallel>
<template #en>

Nectar defender cutiePie

</template>
<template #vi>

Nectar defender cutiePie

</template>
</Parallel>

<figure id="fig-07-015" data-figs="7.15">
  <img src="/figs-vi/ch07/fig-07-015.jpg" alt="Fig. 7.15" />
  <figcaption><strong>Fig. 7.15</strong> Figure from Chapter 7: Interfaces and abstract classes — Assign a new instance to an interface reference.<br><strong>Hình 7.15</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Gán instance mới vào tham chiếu giao diện.</figcaption>
</figure>

<figure id="fig-07-016" data-figs="7.16">
  <img src="/figs-vi/ch07/fig-07-016.jpg" alt="Fig. 7.16" />
  <figcaption><strong>Fig. 7.16</strong> Figure from Chapter 7: Interfaces and abstract classes — Assign a new instance to an interface reference.<br><strong>Hình 7.16</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Gán instance mới vào tham chiếu giao diện.</figcaption>
</figure>

<figure id="fig-07-017" data-figs="7.17">
  <img src="/figs-vi/ch07/fig-07-017.jpg" alt="Fig. 7.17" />
  <figcaption><strong>Fig. 7.17</strong> Figure from Chapter 7: Interfaces and abstract classes — Assign a new instance to an interface reference.<br><strong>Hình 7.17</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Gán instance mới vào tham chiếu giao diện.</figcaption>
</figure>

<Parallel>
<template #en>

Nectar

</template>
<template #vi>

Nectar

</template>
</Parallel>

<h2><span class="hh-en">You can find out if a class implements a certain interface with "is"</span> <span class="hh-vi">Dùng "is" để biết lớp có triển khai giao diện nhất định không</span></h2>

<Parallel>
<template #en>

Sometimes you need to find out if a certain class implements an interface. Suppose we have all our worker bees in an array, called Bees. We can make the array hold the type Worker, since all worker bees will be Worker classes, or subclasses of that type.

But which of the worker bees can collect nectar? In other words, we want to know if the class implements the INectarCollector interface. We can use the is keyword to find out exactly that.

</template>
<template #vi>

Đôi khi cần biết một lớp có triển khai giao diện nhất định không. Giả sử ta có mảng ong thợ tên Bees. Ta cho mảng kiểu Worker vì mọi ong thợ đều là Worker hoặc lớp con.

Nhưng ong thợ nào hái được mật? Nói cách khác, ta muốn biết lớp có triển khai INectarCollector không. Dùng từ khóa is để kiểm tra.

</template>
</Parallel>

```
Worker[] bees = new Worker[3]; bees[0] = new NectarCollector(); bees[1] = new StingPatrol(); bees[2] = new NectarStinger(); for (int i = 0; i < bees.Length; i++) { if (bees[i] is INectarCollector) { bees[i].DoThisJob("Nectar Collector", 3); } } We've got an array of Worker bees who are all eligible to go on a nectarcollecting mission. So we'll loop through the array, and use "is" to figure out which ones have the right methods and properties to do the job. Now that we know the bee is a nectar collector, we can assign it the job of collecting nectar. is lets you compare interfaces AND also other types, too! All the workers are in an array of Workers. We'll use "is" to sort out which type of worker each bee is. This is like saying, if this bee implements the INectarCollector interface…do this.
```

<figure id="fig-07-018" data-figs="7.18">
  <img src="/figs-vi/ch07/fig-07-018.jpg" alt="Fig. 7.18" />
  <figcaption><strong>Fig. 7.18</strong> Figure from Chapter 7: Interfaces and abstract classes — You can find out if a class implements a certain interface with "is"<br><strong>Hình 7.18</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Dùng "is" để biết lớp có triển khai giao diện nhất định không</figcaption>
</figure>

<Parallel>
<template #en>

Q: Wait a minute. When I put a property in an interface, it looks just like an automatic property. Does that mean I can only use automatic properties when I implement an interface?

A: No, not at all. It's true that a property inside an interface looks very similar to an automatic property-like Job and ShiftsLeft in the IWorker interface on the next page. But they're definitely not automatic properties. You could implement Job like this:

</template>
<template #vi>

Hỏi: Khoan đã. Khi đặt property vào giao diện, nó trông giống automatic property. Vậy có phải chỉ dùng automatic property khi triển khai giao diện không?

Đ: Không hề. Đúng là property trong giao diện trông rất giống automatic property — như Job và ShiftsLeft trong IWorker ở trang sau. Nhưng chắc chắn không phải automatic property. Bạn triển khai Job thế này cũng được:

</template>
</Parallel>

```
public Job { get; private set; }
```

<Parallel>
<template #en>

You need that private set, because automatic properties require you to have both a set and a get (even if they're private). But you could also implement it like this:

</template>
<template #vi>

Bạn cần private set vì automatic property bắt có cả set lẫn get (dù set có thể private). Nhưng cũng triển khai thế này được:

</template>
</Parallel>

```
public Job { get { return "Accountant"; } }
```

<Parallel>
<template #en>

and the compiler will be perfectly happy with that, too. You can also add a set accessor-the interface requires a get, but it doesn't say you can't have a set, too. (If you use an automatic property to implement it, you can decide for yourself whether you want the set to be private or public.)

If you have some other class that doesn't inherit from Worker but does implement the INectarCollector interface, then it'll be able to do the job, too! But since it doesn't inherit from Worker, you can't get it into an array with other bees. Can you think of a way to get around the problem and create an array with both bees and this new class?

</template>
<template #vi>

và trình biên dịch vẫn hài lòng. Bạn cũng thêm set accessor được — giao diện bắt có get, nhưng không cấm set. (Nếu dùng automatic property, tự quyết định set là private hay public.)

Nếu có lớp khác không kế thừa Worker nhưng triển khai INectarCollector, nó cũng làm được việc! Nhưng vì không kế thừa Worker, bạn không đưa nó vào mảng cùng ong được. Bạn có nghĩ ra cách tạo mảng chứa cả ong lẫn lớp mới này không?

</template>
</Parallel>

<h2><span class="hh-en">Interfaces can inherit from other interfaces</span> <span class="hh-vi">Giao diện có thể kế thừa từ giao diện khác</span></h2>

<Parallel>
<template #en>

When one class inherits from another, it gets all of the methods and properties from the base class. Interface inheritance is simpler. Since there's no actual method body in any interface, you don't have to worry about calling base constructors or methods. The inherited interfaces simply accumulate all of the methods and properties from the interfaces they inherit from.

</template>
<template #vi>

Khi một lớp kế thừa lớp khác, nó nhận mọi phương thức và thuộc tính từ lớp cơ sở. Kế thừa giao diện đơn giản hơn: vì không có thân phương thức nào trong giao diện, bạn không lo gọi hàm khởi tạo hay phương thức base. Các giao diện được kế thừa chỉ cộng dồn phương thức và thuộc tính.

</template>
</Parallel>

```
interface IWorker { string Job { get; } int ShiftsLeft { get; } void DoThisJob(string job, int shifts); void WorkOneShift(); } We've created a new IWorker interface that the other interfaces inherit from.
```

<h2><span class="hh-en">Any class that implements an interface that inherits from IWorker must implement its methods and properties</span> <span class="hh-vi">Lớp triển khai giao diện kế thừa từ IWorker phải triển khai cả phương thức và thuộc tính của nó</span></h2>

<Parallel>
<template #en>

When a class implements an interface, it has to include every property and method in that interface. And if that interface inherits from another one, then all of those properties and methods need to be implemented, too.

</template>
<template #vi>

Khi lớp triển khai giao diện, nó phải chứa mọi thuộc tính và phương thức của giao diện đó. Nếu giao diện ấy kế thừa từ giao diện khác, mọi thuộc tính và phương thức của giao diện kia cũng phải được triển khai.

</template>
</Parallel>

<figure id="fig-07-019" data-figs="7.19">
  <img src="/figs-vi/ch07/fig-07-019.jpg" alt="Fig. 7.19" />
  <figcaption><strong>Fig. 7.19</strong> Figure from Chapter 7: Interfaces and abstract classes — Any class that implements an interface that inherits from IWorker must implement its methods and properties<br><strong>Hình 7.19</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Lớp triển khai giao diện kế thừa từ IWorker phải triển khai cả phương thức và thuộc tính của nó</figcaption>
</figure>

<Parallel>
<template #en>

Here's the same IStingPatrol interface, but now it inherits from the IWorker interface. It looks like a tiny change, but it makes a huge difference in any class that implements IStingPatrol.

</template>
<template #vi>

Đây là IStingPatrol cũ, nhưng giờ kế thừa từ IWorker. Nhìn như đổi nhỏ, nhưng ảnh hưởng rất lớn tới lớp triển khai IStingPatrol.

</template>
</Parallel>

<figure id="fig-07-020" data-figs="7.20">
  <img src="/figs-vi/ch07/fig-07-020.jpg" alt="Fig. 7.20" />
  <figcaption><strong>Fig. 7.20</strong> Figure from Chapter 7: Interfaces and abstract classes — Any class that implements an interface that inherits from IWorker must implement its methods and properties<br><strong>Hình 7.20</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Lớp triển khai giao diện kế thừa từ IWorker phải triển khai cả phương thức và thuộc tính của nó</figcaption>
</figure>

<h2><span class="hh-en">The RoboBee 4000 can do a worker bee's job without using valuable honey</span> <span class="hh-vi">RoboBee 4000 làm được việc ong thợ mà không tốn mật quý</span></h2>

<Parallel>
<template #en>

Let's create a new bee, a RoboBee 4000, that runs on gas. We can have it inherit from the IWorker interface, though, so it can do everything a normal worker bee can.

This is our basic Robot class, so robots can run RoboBee ShiftsToWork ShiftsWorked ShiftsLeft Job DoThisJob()

</template>
<template #vi>

Hãy tạo ong mới RoboBee 4000 chạy bằng xăng. Ta cho nó kế thừa IWorker để làm được mọi việc ong thợ.

Đây là lớp Robot cơ bản, để robot chạy RoboBee ShiftsToWork ShiftsWorked ShiftsLeft Job DoThisJob()

</template>
</Parallel>

<figure id="fig-07-021" data-figs="7.21">
  <img src="/figs-vi/ch07/fig-07-021.jpg" alt="Fig. 7.21" />
  <figcaption><strong>Fig. 7.21</strong> Figure from Chapter 7: Interfaces and abstract classes — The RoboBee 4000 can do a worker bee's job without using valuable honey<br><strong>Hình 7.21</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — RoboBee 4000 làm được việc ong thợ mà không tốn mật quý</figcaption>
</figure>

```
class RoboBee : Robot, IWorker { private int shiftsToWork; private int shiftsWorked; public int ShiftsLeft {get {return shiftsToWork - shiftsWorked;}} public string Job { get; private set; } public bool DoThisJob(string job, int shiftsToWork){...} public void WorkOneShift() {...} } class Robot { public void ConsumeGas() {...} } The RoboBee class implements all the methods from the IWorker interface. If RoboBee didn't implement everything in the IWorker interface, the code wouldn't compile. on gasoline. The RoboBee class inherits from Robot and implements IWorker. That means it's a robot, but can do the job of a worker bee. Perfect!
```

<Parallel>
<template #en>

Remember, for other classes in the application, there's no functional difference between a RoboBee and a normal worker bee. They both implement the interface, so both act like worker bees as far as the rest of the program is concerned.

But, you could distinguish between the types by using:

</template>
<template #vi>

Nhớ rằng với các lớp khác trong ứng dụng, không có khác biệt chức năng giữa RoboBee và ong thợ thường. Cả hai triển khai giao diện nên với phần còn lại của chương trình đều hành xử như ong thợ.

Nhưng bạn phân biệt được bằng:

</template>
</Parallel>

```
if (workerBee is Robot) { // now we know workerBee // is a Robot object }
```

<Parallel>
<template #en>

We can see what class or interface workerBee subclasses or implements with "is".

Any class can implement ANY interface as long as it keeps the promise of implementing the interface's methods and properties.

</template>
<template #vi>

Ta dùng "is" để xem workerBee lớp con của lớp nào hay triển khai giao diện nào.

Bất kỳ lớp nào cũng triển khai được BẤT KỲ giao diện, miễn giữ lời hứa triển khai phương thức và thuộc tính của nó.

</template>
</Parallel>

<h2><span class="hh-en">is tells you what an object implements; as tells the compiler how to treat your object</span> <span class="hh-vi">is cho biết đối tượng triển khai cái gì; as báo trình biên dịch cách đối xử với đối tượng</span></h2>

<Parallel>
<template #en>

Sometimes you need to call a method that an object gets from an interface it implements. But what if you don't know if that object is the right type? You use is to find that out. Then, you can use as to treat that object-which you now know is the right type-as having the method you need to call.

All these bees implement IWorker, but we don't know which ones implement other interfaces, like

</template>
<template #vi>

Đôi khi cần gọi phương thức mà đối tượng có được từ giao diện nó triển khai. Nhưng làm sao biết đối tượng có đúng kiểu không? Dùng is. Rồi dùng as để coi đối tượng — giờ đã biết đúng kiểu — như có phương thức cần gọi.

Tất cả ong này triển khai IWorker, nhưng ta không biết cái nào triển khai giao diện khác, như

</template>
</Parallel>

```
IWorker[] bees = new IWorker[3]; bees[0] = new NectarStinger(); bees[1] = new RoboBee(); bees[2] = new Worker(); for (int i = 0; i < bees.Length; i++) { if (bees[i] is INectarCollector) { INectarCollector thisCollector; thisCollector = bees[i] as INectarCollector; thisCollector.GatherNectar(); ... INectarCollector. We can't call INectarCollector methods on the bees. They're of type IWorker, and don't know about INectarCollector methods. NOW we can call INectarCollector methods. Take a look at the array on the left. For each of these statements, write down which values of i would make it evaluate to true. Also, two of them won't compile-cross those lines out. IWorker[] Bees = new IWorker[8]; Bees[0] = new NectarStinger(); Bees[1] = new RoboBee(); Bees[2] = new Worker(); Bees[3] = Bees[0] as IWorker; Bees[4] = IStingPatrol; Bees[5] = null; Bees[6] = Bees[0]; Bees[7] = new INectarCollector(); 1. (Bees[i] is INectarCollector) 2. (Bees[i] is IStingPatrol) 3. (Bees[i] is IWorker) We're looping through each bee… …and checking to see if it implements INectarCollector. We use "as" to say, treat this object AS an INectarCollector implementation.
```

<figure id="fig-07-022" data-figs="7.22">
  <img src="/figs-vi/ch07/fig-07-022.jpg" alt="Fig. 7.22" />
  <figcaption><strong>Fig. 7.22</strong> Figure from Chapter 7: Interfaces and abstract classes — is tells you what an object implements; as tells the compiler how to treat your object<br><strong>Hình 7.22</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — is cho biết đối tượng triển khai cái gì; as báo trình biên dịch cách đối xử với đối tượng</figcaption>
</figure>

<figure id="fig-07-023" data-figs="7.23">
  <img src="/figs-vi/ch07/fig-07-023.jpg" alt="Fig. 7.23" />
  <figcaption><strong>Fig. 7.23</strong> Figure from Chapter 7: Interfaces and abstract classes — is tells you what an object implements; as tells the compiler how to treat your object<br><strong>Hình 7.23</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — is cho biết đối tượng triển khai cái gì; as báo trình biên dịch cách đối xử với đối tượng</figcaption>
</figure>

<h2><span class="hh-en">Upcasting works with both objects and interfaces</span> <span class="hh-vi">Ép lên hoạt động với cả đối tượng lẫn giao diện</span></h2>

<Parallel>
<template #en>

When you substitute a subclass for a base class-like substituting a coffee maker for an appliance, or a BLT for a sandwich-it's called upcasting. It's a really powerful tool that you get when you build class hierarchies. The only drawback to upcasting is that you can only use the properties and methods of the base class. In other words, when you treat a coffee maker like an appliance, you can't tell it to make coffee or fill it with water. But you can tell whether or not it's plugged in, since that's something you can do with any appliance (which is why the PluggedIn property is part of the Appliance class).

</template>
<template #vi>

Khi bạn thay lớp con vào chỗ lớp cơ sở — như thay máy pha cà phê vào chỗ thiết bị điện tử, hay BLT vào chỗ sandwich — gọi là ép lên (upcasting). Đây là công cụ mạnh có được khi xây hệ thống phân cấp lớp. Nhược điểm duy nhất là bạn chỉ dùng được thuộc tính và phương thức của lớp cơ sở. Nói cách khác, coi máy pha cà phê như thiết bị điện tử thì không bảo nó pha cà phê hay đổ nước được. Nhưng biết nó cắm điện hay không được, vì đó là việc làm được với mọi thiết bị (nên PluggedIn nằm trong Appliance).

</template>
</Parallel>

<h2><span class="hh-en">Let's create some objects. 1</span> <span class="hh-vi">Tạo vài đối tượng. 1</span></h2>

<Parallel>
<template #en>

We can create a CoffeeMaker and Oven class as usual:

</template>
<template #vi>

Ta tạo lớp CoffeeMaker và Oven như thường:

</template>
</Parallel>

```
CoffeeMaker misterCoffee = new CoffeeMaker(); Oven oldToasty = new Oven();
```

<Parallel>
<template #en>

We'll start by instantiating an Oven object and a CoffeeMaker object as usual.

</template>
<template #vi>

Ta bắt đầu khởi tạo Oven và CoffeeMaker như thường.

</template>
</Parallel>

<h2><span class="hh-en">What if we want to create an array of appliances? 2</span> <span class="hh-vi">Nếu muốn tạo mảng thiết bị điện tử thì sao? 2</span></h2>

<Parallel>
<template #en>

You can't put a CoffeeMaker in an Oven[ ] array, and you can't put an Oven in a CoffeeMaker[ ] array. But you can put both of them in an Appliance[ ] array:

</template>
<template #vi>

Không đưa CoffeeMaker vào mảng Oven[ ], cũng không đưa Oven vào CoffeeMaker[ ]. Nhưng đưa cả hai vào Appliance[ ] được:

</template>
</Parallel>

```
Appliance[] kitchenWare = new Appliance[2]; kitchenWare[0] = misterCoffee; kitchenWare[1] = oldToasty; You can use upcasting to create an array of appliances that can hold both coffee makers and ovens.
```

<Parallel>
<template #en>

- But you can't treat any appliance like an oven. 3

When you've got an Appliance reference, you can only access the methods and properties that have to do with appliances. You can't use the CoffeeMaker methods and properties through the Appliance reference even if you know it's really a CoffeeMaker. So these statements will work just fine, because they treat a CoffeeMaker object like an Appliance:

Appliance powerConsumer = new CoffeeMaker();

</template>
<template #vi>

- Nhưng không coi thiết bị điện tử nào cũng là lò nướng được. 3 / Khi có tham chiếu Appliance, bạn chỉ truy cập phương thức và thuộc tính liên quan tới thiết bị điện tử. Không dùng phương thức CoffeeMaker qua tham chiếu Appliance dù biết chắc nó là CoffeeMaker. Nên các lệnh này chạy tốt, vì coi CoffeeMaker như Appliance:

Appliance powerConsumer = new CoffeeMaker();

</template>
</Parallel>

```
powerConsumer.ConsumePower();
```

<Parallel>
<template #en>

But as soon as you try to use it like a CoffeeMaker:

</template>
<template #vi>

Nhưng vừa thử dùng nó như CoffeeMaker:

</template>
</Parallel>

```
powerConsumer.MakeCoffee();
```

<Parallel>
<template #en>

This line won't compile because powerConsumer is an Appliance reference, so it can only be used to do Appliance things. your code won't compile, and the IDE will display an error:

</template>
<template #vi>

Dòng này không biên dịch vì powerConsumer là tham chiếu Appliance, chỉ dùng được việc của Appliance. Code không biên dịch, IDE báo lỗi:

</template>
</Parallel>

<figure id="fig-07-024" data-figs="7.24">
  <img src="/figs-vi/ch07/fig-07-024.jpg" alt="Fig. 7.24" />
  <figcaption><strong>Fig. 7.24</strong> Figure from Chapter 7: Interfaces and abstract classes — What if we want to create an array of appliances? 2<br><strong>Hình 7.24</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Nếu muốn tạo mảng thiết bị điện tử thì sao? 2</figcaption>
</figure>

<Parallel>
<template #en>

because once you upcast from a subclass to a base class, then you can only access the methods and properties that match the reference that you're using to access the object.

object

</template>
<template #vi>

vì một khi ép lên từ lớp con sang lớp cơ sở, bạn chỉ truy cập phương thức và thuộc tính khớp với tham chiếu đang dùng. / object

</template>
</Parallel>

<figure id="fig-07-025" data-figs="7.25">
  <img src="/figs-vi/ch07/fig-07-025.jpg" alt="Fig. 7.25" />
  <figcaption><strong>Fig. 7.25</strong> Figure from Chapter 7: Interfaces and abstract classes — What if we want to create an array of appliances? 2<br><strong>Hình 7.25</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Nếu muốn tạo mảng thiết bị điện tử thì sao? 2</figcaption>
</figure>

<h2><span class="hh-en">Downcasting lets you turn your appliance back into a coffee maker</span> <span class="hh-vi">Ép xuống cho phép biến thiết bị điện tử lại thành máy pha cà phê</span></h2>

<Parallel>
<template #en>

Upcasting is a great tool, because it lets you use a coffee maker or an oven anywhere you just need an appliance. But it's got a big drawback-if you're using an Appliance reference that points to a CoffeeMaker object, you can only use the methods and properties that belong to Appliance. And that's where downcasting comes in: that's how you take your previously upcast reference and change it back. You can figure out if your Appliance is really a CoffeeMaker using the is keyword. And once you know that, you can convert the Appliance back to a CoffeeMaker using the as keyword.

</template>
<template #vi>

Ép lên rất hữu ích vì cho dùng máy pha cà phê hay lò nướng ở bất cứ đâu chỉ cần thiết bị điện tử. Nhưng có nhược điểm lớn: với tham chiếu Appliance trỏ tới CoffeeMaker, bạn chỉ dùng được thành viên của Appliance. Đó là lúc ép xuống (downcasting) ra đời: biến tham chiếu đã ép lên về lại. Dùng is để biết Appliance có thật sự là CoffeeMaker không. Rồi dùng as để đổi Appliance về CoffeeMaker.

</template>
</Parallel>

<h2><span class="hh-en">We'll start with the CoffeeMaker we already upcast.</span> <span class="hh-vi">Bắt đầu với CoffeeMaker đã ép lên.</span></h2>

<Parallel>
<template #en>

Here's the code that we used:

</template>
<template #vi>

Đây là code ta dùng:

</template>
</Parallel>

```
Appliance powerConsumer = new CoffeeMaker(); powerConsumer.ConsumePower();
```

<Parallel>
<template #en>

- But what if we want to turn the Appliance back into a CoffeeMaker? The first step in downcasting is using the is keyword to check if it's even an option. 2

</template>
<template #vi>

- Nhưng muốn biến Appliance lại thành CoffeeMaker thì sao? Bước đầu ép xuống là dùng is kiểm tra xem có khả năng không. 2

</template>
</Parallel>

```
if (powerConsumer is CoffeeMaker) // then we can downcast!
```

<h2><span class="hh-en">Now that we know it's a CoffeeMaker, let's use it like one.</span> <span class="hh-vi">Giờ biết nó là CoffeeMaker rồi, dùng như máy pha cà phê.</span></h2>

<Parallel>
<template #en>

The is keyword is the first step. Once you know that you've got an Appliance reference that's pointing to a CoffeeMaker object, you can use as to downcast it. And that lets you use the CoffeeMaker class's methods and properties. And since CoffeeMaker inherits from Appliance, it still has its Appliance methods and properties. reference, so it can call the MakeCoffee() method.

</template>
<template #vi>

is là bước đầu. Khi biết tham chiếu Appliance đang trỏ tới CoffeeMaker, dùng as để ép xuống. Lúc đó dùng được phương thức và thuộc tính của CoffeeMaker. Và vì CoffeeMaker kế thừa Appliance, nó vẫn có thành viên Appliance. / reference, nên gọi được MakeCoffee().

</template>
</Parallel>

```
if (powerConsumer is CoffeeMaker) { CoffeeMaker javaJoe = powerConsumer as CoffeeMaker; javaJoe.MakeCoffee(); }
```

<h2><span class="hh-en">When downcasting fails, as returns null</span> <span class="hh-vi">Khi ép xuống thất bại, as trả về null</span></h2>

<Parallel>
<template #en>

So what happens if you try to use as to convert an Oven object into a CoffeeMaker? It returns null-and if you try to use it, .NET will cause your program to break. Uh oh, these Here's our Appliance reference that points to a CoffeeMaker object from the last page.

object The javaJoe reference points to the same CoffeeMaker object as powerConsumer. But it's a CoffeeMaker object

</template>
<template #vi>

Vậy dùng as để đổi Oven thành CoffeeMaker thì sao? Nó trả null — và nếu dùng, .NET làm chương trình sập. Úi ôi, mấy Đây là tham chiếu Appliance trỏ tới CoffeeMaker từ trang trước. / đối tượng Tham chiếu javaJoe trỏ tới cùng CoffeeMaker với powerConsumer. Nhưng nó là đối tượng CoffeeMaker

</template>
</Parallel>

<figure id="fig-07-026" data-figs="7.26">
  <img src="/figs-vi/ch07/fig-07-026.jpg" alt="Fig. 7.26" />
  <figcaption><strong>Fig. 7.26</strong> Figure from Chapter 7: Interfaces and abstract classes — When downcasting fails, as returns null<br><strong>Hình 7.26</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Khi ép xuống thất bại, as trả về null</figcaption>
</figure>

<figure id="fig-07-027" data-figs="7.27">
  <img src="/figs-vi/ch07/fig-07-027.jpg" alt="Fig. 7.27" />
  <figcaption><strong>Fig. 7.27</strong> Figure from Chapter 7: Interfaces and abstract classes — When downcasting fails, as returns null<br><strong>Hình 7.27</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Khi ép xuống thất bại, as trả về null</figcaption>
</figure>

<figure id="fig-07-028" data-figs="7.28">
  <img src="/figs-vi/ch07/fig-07-028.jpg" alt="Fig. 7.28" />
  <figcaption><strong>Fig. 7.28</strong> Figure from Chapter 7: Interfaces and abstract classes — When downcasting fails, as returns null<br><strong>Hình 7.28</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Khi ép xuống thất bại, as trả về null</figcaption>
</figure>

<h2><span class="hh-en">Upcasting and downcasting work with interfaces, too</span> <span class="hh-vi">Ép lên và ép xuống cũng làm việc với giao diện</span></h2>

<Parallel>
<template #en>

You already know that is and as work with interfaces. Well, so do all of the upcasting and downcasting tricks. Let's add an ICooksFood interface for any class that can heat up food. And we'll add a Microwave class-both Microwave and Oven implement the ICooksFood interface. Now there are three different ways that you can access an Oven object. And the IDE's IntelliSense can help you figure out exactly what you can and can't do with each of them:

</template>
<template #vi>

Bạn đã biết is và as làm việc với giao diện. Mọi mánh ép lên/ép xuống cũng vậy. Thêm giao diện ICooksFood cho lớp nào nấu nóng được thức ăn. Thêm lớp Microwave — cả Microwave lẫn Oven triển khai ICooksFood. Giờ có ba cách truy cập một đối tượng Oven. IntelliSense giúp bạn biết chính xác làm được gì với mỗi cách:

</template>
</Parallel>

<figure id="fig-07-029" data-figs="7.29">
  <img src="/figs-vi/ch07/fig-07-029.jpg" alt="Fig. 7.29" />
  <figcaption><strong>Fig. 7.29</strong> Figure from Chapter 7: Interfaces and abstract classes — Upcasting and downcasting work with interfaces, too<br><strong>Hình 7.29</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Ép lên và ép xuống cũng làm việc với giao diện</figcaption>
</figure>

<figure id="fig-07-030" data-figs="7.30">
  <img src="/figs-vi/ch07/fig-07-030.jpg" alt="Fig. 7.30" />
  <figcaption><strong>Fig. 7.30</strong> Figure from Chapter 7: Interfaces and abstract classes — Upcasting and downcasting work with interfaces, too<br><strong>Hình 7.30</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Ép lên và ép xuống cũng làm việc với giao diện</figcaption>
</figure>

<Parallel>
<template #en>

Three different references that point to the same object can access different methods and properties, depending on the reference's type.

Q:So back up-you told me that I can always upcast but I can't always downcast. Why?

A:Because the compiler can warn you if your upcast is wrong. The only time an upcast won't work is if you're trying to set an object equal to a class that it doesn't inherit from or an interface that it doesn't implement. And the compiler can figure out immediately that you didn't upcast properly, and will give you an error.

On the other hand, the compiler doesn't know how to check if you're downcasting from an object or interface reference to a reference that's not valid. That's because it's perfectly legal to put any class or interface name on the righthand side of the as keyword. If the downcast is illegal, then the as statement will just return null. And it's a good thing that the compiler doesn't stop you from doing that, because there are plenty of times when you'd want to do it.

</template>
<template #vi>

Ba tham chiếu khác nhau trỏ cùng một đối tượng truy cập được phương thức và thuộc tính khác nhau tùy kiểu tham chiếu.

Hỏi: Khoan — bạn bảo luôn ép lên được nhưng không phải lúc nào ép xuống cũng được. Tại sao?

Đ: Vì trình biên dịch cảnh báo được nếu ép lên sai. Ép lên chỉ hỏng khi gán đối tượng vào lớp nó không kế thừa hay giao diện nó không triển khai, và trình biên dịch phát hiện ngay, báo lỗi.

Ngược lại, trình biên dịch không kiểm tra được ép xuống có hợp lệ không, vì đặt tên lớp/giao diện bất kỳ bên phải as đều hợp lệ về mặt cú pháp. Nếu ép xuống bất hợp lệ, as trả null. Việc trình biên dịch không chặn lại là tốt, vì có nhiều lúc bạn thật sự muốn làm thế.

</template>
</Parallel>

<Parallel>
<template #en>

Q:Someone told me that an interface is like a contract, but I don't really get why. What does that mean?

A:Yes, we've heard that too-a lot of people like to say that an interface is like a contract. (That's a really common question on job interviews.) And it's true, to some extent. When you make your class implement an interface, you're telling the compiler that you promise to put certain methods into it. The compiler will hold you to that promise.

But we think that it's easier to remember how interfaces work if you think of an interface as a kind of checklist. The compiler runs through the checklist to make sure that you actually put all of the methods from the interface into your class. If you didn't, it'll bomb out and not let you compile.

</template>
<template #vi>

Hỏi: Có người bảo giao diện giống hợp đồng, nhưng mình không hiểu lắm. Ý là sao?

Đ: Đúng, chúng tôi cũng nghe — nhiều người thích nói giao diện như một hợp đồng. (Đây là câu hỏi phỏng vấn rất phổ biến.) Và phần nào đúng. Khi cho lớp triển khai giao diện, bạn báo trình biên dịch hứa đưa các phương thức nhất định vào, và trình biên dịch bắt bạn giữ lời.

Nhưng chúng tôi nghĩ dễ nhớ hơn nếu coi giao diện như một danh mục kiểm tra (checklist): trình biên dịch duyệt checklist để chắc bạn đưa đủ phương thức vào lớp. Thiếu là nó bỏ qua, không cho biên dịch.

</template>
</Parallel>

<h2><span class="hh-en">Q:What if I want to put a method body into my interface? Is that OK?</span> <span class="hh-vi">Hỏi: Nếu muốn đặt thân phương thức vào giao diện thì có được không?</span></h2>

<Parallel>
<template #en>

A:No, the compiler won't let you do that. An interface isn't allowed to have any statements in it at all. Even though you use the colon operator to implement an interface, it's not the same thing as inheriting from a class. Implementing an interface doesn't add any behavior to your class at all, or make any changes to it. All it does is tell the compiler to make sure that your class has all of the methods that the interface says it should have.

Q:Then why would I want to use an interface? It seems like it's just adding restrictions, without actually changing my class at all.

A:Because when your class implements an interface, then an interface reference can point to any instance of that class. And that's really useful to you-it lets you create one reference type that can work with a whole bunch of different kinds of objects.

</template>
<template #vi>

Đ: Không, trình biên dịch không cho. Giao diện không được chứa lệnh nào cả. Dù dùng dấu hai chấm để triển khai giao diện, nó khác kế thừa từ lớp: triển khai giao diện không thêm hành vi nào vào lớp, không sửa gì lớp cả. Việc duy nhất là bắt trình biên dịch kiểm tra lớp có đủ phương thức giao diện yêu cầu.

Hỏi: Vậy sao cần giao diện? Nghe như chỉ thêm ràng buộc mà chẳng đổi gì lớp mình.

Đ: Vì khi lớp triển khai giao diện, tham chiếu giao diện trỏ được tới bất kỳ instance nào của lớp ấy. Rất hữu ích: bạn có một kiểu tham chiếu làm việc được với cả nhóm đối tượng khác nhau.

</template>
</Parallel>

<Parallel>
<template #en>

Here's a quick example. A horse, an ox, a mule, and a steer can all pull a cart. But in our zoo simulator, Horse, Ox, Mule, and Steer would all be different classes. Let's say you had a cart-pulling ride in your zoo, and you wanted to create an array of any animal that could pull carts around. Uhoh-you can't just create an array that will hold all of those. If they all inherited from the same base class, then you could create an array of those. But it turns out that they don't. So what'll you do?

That's where interfaces come in handy. You can create an IPuller interface that has methods for pulling carts around. Now you could declare your array like this:

IPuller[] pullerArray;

Now you can put a reference to any animal you want in that array, as long as it implements the IPuller interface.

</template>
<template #vi>

Ví dụ nhanh. Ngựa, bò, la và bò thịt đều kéo được xe. Nhưng trong sở thú, Horse, Ox, Mule, Steer là các lớp khác nhau. Giả sử sở thú có trò xe kéo và bạn muốn mảng chứa bất kỳ con vật nào kéo xe. Ủa — không tạo được mảng chứa tất cả nếu chúng không cùng lớp cơ sở. Vậy làm sao?

Giao diện giúp ở đây. Tạo giao diện IPuller với phương thức kéo xe. Giờ khai báo mảng:

IPuller[] pullerArray;

Bạn đưa tham chiếu tới bất kỳ con vật nào vào mảng, miễn nó triển khai IPuller.

</template>
</Parallel>

<Parallel>
<template #en>

Q:Is there an easier way to implement interfaces? It's a lot of typing!

A: Why, yes, there is! The IDE gives you a very powerful shortcut that automatically implements an interface for you. Just start typing your class: class Microwave : ICooksFood { } Click on ICooksFood-you'll see a small bar appear underneath the "I". Hover over it and you'll see an icon appear underneath it:

</template>
<template #vi>

Hỏi: Có cách dễ hơn triển khai giao diện không? Gõ nhiều quá!

Đ: Có chứ! IDE có lối tắt mạnh tự triển khai giao diện cho bạn. Bắt đầu gõ lớp: class Microwave : ICooksFood { } Nhấp vào ICooksFood — một thanh nhỏ hiện dưới chữ "I". Rê chuột thấy biểu tượng:

</template>
</Parallel>

<figure id="fig-07-031" data-figs="7.31">
  <img src="/figs-vi/ch07/fig-07-031.jpg" alt="Fig. 7.31" />
  <figcaption><strong>Fig. 7.31</strong> Figure from Chapter 7: Interfaces and abstract classes — Q:What if I want to put a method body into my interface? Is that OK?<br><strong>Hình 7.31</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Hỏi: Nếu muốn đặt thân phương thức vào giao diện thì có được không?</figcaption>
</figure>

<Parallel>
<template #en>

Click on the icon and choose "Implement Interface 'ICooksFood'" from the menu. It'll automatically add any members that you haven't implemented yet. Each one has a single throw statement in it-they'll cause your program to halt, as a reminder in case you forget to implement one of them. (You'll learn about throw in Chapter 10.)

An interface is like a checklist that the compiler runs through to make sure your class implemented a certain set of methods.

</template>
<template #vi>

Nhấp biểu tượng chọn "Implement Interface 'ICooksFood'". IDE tự thêm mọi thành viên chưa triển khai, mỗi cái có một lệnh throw để chương trình dừng lại nhắc bạn đừng quên. (Bạn học throw ở Chương 10.)

Giao diện như danh mục kiểm tra trình biên dịch duyệt để chắc lớp triển khai đúng tập phương thức.

</template>
</Parallel>

<figure id="fig-07-032" data-figs="7.32">
  <img src="/figs-vi/ch07/fig-07-032.jpg" alt="Fig. 7.32" />
  <figcaption><strong>Fig. 7.32</strong> Figure from Chapter 7: Interfaces and abstract classes — Q:What if I want to put a method body into my interface? Is that OK?<br><strong>Hình 7.32</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Hỏi: Nếu muốn đặt thân phương thức vào giao diện thì có được không?</figcaption>
</figure>

<figure id="fig-07-033" data-figs="7.33">
  <img src="/figs-vi/ch07/fig-07-033.jpg" alt="Fig. 7.33" />
  <figcaption><strong>Fig. 7.33</strong> Figure from Chapter 7: Interfaces and abstract classes — Q:What if I want to put a method body into my interface? Is that OK?<br><strong>Hình 7.33</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Hỏi: Nếu muốn đặt thân phương thức vào giao diện thì có được không?</figcaption>
</figure>

<h2><span class="hh-en">There's more than just public and private</span> <span class="hh-vi">Không chỉ có public và private</span></h2>

<Parallel>
<template #en>

You already know how important the private keyword is, how you use it, and how it's different from public. C# has a name for these keywords: they're called access modifiers. The name makes sense, because when you change an access modifier on a property, field, or method of a class-its members-or the entire class, you change the way other classes can access it. There are a few more access modifiers that you'll use, but we'll start with the ones you know:

</template>
<template #vi>

Bạn đã biết tầm quan trọng của private, cách dùng và khác với public. C# gọi các từ này là công cụ sửa truy cập (access modifiers). Tên rất hợp: đổi công cụ sửa trên thuộc tính, field, phương thức hay cả lớp là đổi cách lớp khác truy cập nó. Còn vài công cụ nữa, bắt đầu với cái bạn đã quen:

</template>
</Parallel>

<Parallel>
<template #en>

- public means that anyone can access it. ≥

When you mark a class or class member public, you're telling C# that any instance of any other class can access it. It's the least restrictive access modifier. And you've already seen how it can get you in trouble-only mark class members public if you have a reason. That's how you make sure your classes are well encapsulated.

- private means that only other members can access it. ≥

</template>
<template #vi>

- public nghĩa là ai cũng truy cập được. ≥

Đánh dấu lớp hay thành viên public báo C# rằng instance của mọi lớp khác truy cập được. Đây là mức rộng nhất. Bạn đã thấy nó gây rắc rối — chỉ public khi có lý do. Đó là cách giữ lớp đóng gói tốt.

- private nghĩa là chỉ thành viên khác trong lớp truy cập được. ≥

</template>
</Parallel>

<Parallel>
<template #en>

When you mark a class member private, then it can only be accessed from other members inside that class or other instances of that class. You can't mark a class privateunless that class lives inside another class, in which case it's only available to instances of its container class. Then it's private by default, and if you want it to be public you need to mark it public.

- protected means public to subclasses, private to everyone else. ≥

</template>
<template #vi>

Đánh dấu thành viên private thì chỉ truy cập được từ thành viên khác trong cùng lớp hoặc instance khác của lớp đó. Không đánh dấu cả lớp là private trừ khi lớp nằm trong lớp khác — khi đó chỉ instance của lớp chứa thấy, mặc định là private, muốn public phải gõ public.

- protected nghĩa là public với lớp con, private với mọi người khác. ≥

</template>
</Parallel>

<Parallel>
<template #en>

You've already seen how a subclass can't access the private fields in its base class-it has to use the base keyword to get to the public members of the base object. Wouldn't it be convenient if the subclass could access those private fields? That's why you have the protected access modifier. Any class member marked protected can be accessed by any other member of its class, and any member of a subclass of its class.

</template>
<template #vi>

Bạn đã thấy lớp con không truy cập trường private của lớp cơ sở — phải dùng base để tới thành viên public. Sẽ tiện hơn nếu lớp con truy cập được mấy trường ấy? Đó là lý do có protected. Thành viên protected truy cập được bởi thành viên khác trong lớp nó, và bởi thành viên của mọi lớp con.

</template>
</Parallel>

<h2><span class="hh-en">internal means public only to other classes in an assembly. ≥</span> <span class="hh-vi">internal nghĩa là public chỉ với các lớp khác trong cùng assembly. ≥</span></h2>

<Parallel>
<template #en>

The built-in .NET Framework classes and all of the code in your projects are in assemblies-libraries of classes that are in your project's list of references. You can see a list of assemblies by right-clicking on References in the Solution Explorer and choosing "Add Reference…"-when you create a new Windows Forms application, the IDE automatically includes the references you need to build a Windows application. When you build an assembly, you can use the internal keyword to keep classes private to that assembly, so you can only expose the classes you want. You can combine this with protected-anything you mark protected internal can only be accessed from within the assembly or from a subclass.

</template>
<template #vi>

Lớp .NET Framework dựng sẵn và mọi code trong dự án nằm trong assembly — thư viện lớp có trong danh sách tham chiếu. Nhấp chuột phải References → "Add Reference…" để thấy danh sách assembly; khi tạo Windows Forms, IDE tự thêm tham chiếu cần thiết. Khi xây assembly, dùng internal để giữ lớp private trong assembly, chỉ lộ lớp muốn. Kết hợp protected-internal: chỉ truy cập được trong assembly hoặc từ lớp con.

</template>
</Parallel>

<h2><span class="hh-en">sealed says that this class can't be subclassed. ≥</span> <span class="hh-vi">sealed báo lớp này không thể có lớp con. ≥</span></h2>

<Parallel>
<template #en>

There are some classes that you just can't inherit from. A lot of the .NET Framework classes are like this-go ahead, try to make a class that inherits from String (that's the class whose IsEmptyOrNull() method you used in the last chapter). What happens? The compiler won't let you build your code-it gives you the error "cannot derive from sealed type 'string'". You can do that with your own classes-just add sealed after the access modifier.

We call a class's methods, fields, and properties its members. Any member can be marked with the public or private access modifier.

(as long as they can access the declaring class)

If you leave off the access modifier when you declare a class member, it defaults to private.

</template>
<template #vi>

Có lớp không kế thừa được. Nhiều lớp .NET Framework vậy — thử tạo lớp kế thừa String (lớp bạn dùng IsEmptyOrNull() chương trước). Chuyện gì? Trình biên dịch không cho, báo "cannot derive from sealed type 'string'". Bạn làm được với lớp mình: thêm sealed sau công cụ sửa truy cập.

Ta gọi phương thức, field, thuộc tính của lớp là thành viên (member). Member nhận public hay private. / (miễn truy cập được lớp khai báo) / Nếu bỏ công cụ sửa khi khai báo thành viên, mặc định là private.

</template>
</Parallel>

<Parallel>
<template #en>

If you leave off the access modifier when you declare a class or an interface, then by default it's set to internal. And that's just fine for most classes-it means that any other class in the assembly can read it. If you're not using multiple assemblies, internal will work just as well as public for classes and interfaces. Give it a shot-go to an old project, change some of the classes to internal, and see what happens.

Sealed is a modifier, but it's not an access modifier. That's because it only affects inheritance-it doesn't change the way the class can be accessed.

</template>
<template #vi>

Nếu bỏ công cụ sửa khi khai báo lớp hay giao diện, mặc định là internal. Đó cũng ổn với hầu hết lớp — mọi lớp khác trong assembly đọc được. Nếu không dùng nhiều assembly, internal công dụng như public. Thử đi: mở dự án cũ, đổi vài lớp sang internal xem sao.

Sealed là công cụ sửa, nhưng không phải công cụ sửa truy cập, vì chỉ ảnh hưởng kế thừa, không đổi cách truy cập lớp.

</template>
</Parallel>

<h2><span class="hh-en">Access modifiers change visibility</span> <span class="hh-vi">Công cụ sửa truy cập đổi tầm nhìn</span></h2>

<Parallel>
<template #en>

Make these two changes to your own exercise solution. Then change the protected access modifier back to private and see what errors you get.

Let's take a closer look at the access modifers and how they affect the scope of the various class members. We made two changes: the funnyThingIHave backing field is now protected, and we changed the ScareLittleChildren() method so that it uses the funnyThingIHave field:

</template>
<template #vi>

Làm hai thay đổi sau vào lời giải bài tập của bạn. Rồi đổi protected lại thành private và xem lỗi gì xuất hiện.

Cùng nhìn kỹ công cụ sửa truy cập và tầm ảnh hưởng. Ta đổi hai chỗ: backing field funnyThingIHave thành protected, và sửa ScareLittleChildren() để dùng field ấy:

</template>
</Parallel>

<figure id="fig-07-034" data-figs="7.34">
  <img src="/figs-vi/ch07/fig-07-034.jpg" alt="Fig. 7.34" />
  <figcaption><strong>Fig. 7.34</strong> Figure from Chapter 7: Interfaces and abstract classes — Access modifiers change visibility<br><strong>Hình 7.34</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Công cụ sửa truy cập đổi tầm nhìn</figcaption>
</figure>

<Parallel>
<template #en>

Here are two interfaces. IClown defines a clown who honks his horn and has a funny thing. IScaryClown inherits from clown. A scary clown does everything a clown does, plus he has a scary thing and scares little children. (These haven't changed from earlier.)

</template>
<template #vi>

Đây là hai giao diện. IClown định nghĩa chú hề bóp còi và có đồ buồn cười. IScaryClown kế thừa từ IClown. Chú hề đáng sợ làm mọi thứ chú hề thường làm, cộng thêm đồ đáng sợ và dọa trẻ con. (Những phần này không đổi.)

</template>
</Parallel>

```
interface IClown { string FunnyThingIHave { get; } void Honk(); } interface IScaryClown : IClown { string ScaryThingIHave { get; } void ScareLittleChildren(); }
```

<Parallel>
<template #en>

The "this" keyword also changes what variable you're referring to. It says to C#, "Look at the current instance of the class to find whatever I'm connected to-even if that matches a parameter or local variable."

This is a really common way to use "this", since the parameter and backing field have the same name. funnyThingIHave refers to the parameter, while this. funnyThingIHave is the backing field.

The FunnyFunny class implements the IClown interface. We made the funnyThingIHave field protected so that it can be accessed by any instance of a subclass of FunnyFunny.

</template>
<template #vi>

Từ khóa "this" cũng đổi biến bạn đang trỏ tới. Nó báo C#: "Nhìn instance hiện tại của lớp để tìm thứ tôi nối tới — dù trùng tên tham số hay biến cục bộ."

Đây là cách dùng "this" rất phổ biến vì tham số và backing field cùng tên. funnyThingIHave là tham số, còn this.funnyThingIHave là backing field.

Lớp FunnyFunny triển khai IClown. Ta đặt field funnyThingIHave protected để mọi instance của lớp con FunnyFunny truy cập được.

</template>
</Parallel>

```
class FunnyFunny : IClown { public FunnyFunny(string funnyThingIHave) { this.funnyThingIHave = funnyThingIHave; } protected string funnyThingIHave; public string FunnyThingIHave { get { return "Hi kids! I have " + funnyThingIHave; } } public void Honk() { Console.WriteLine(this.FunnyThingIHave); } } By adding "this", we told C# that we're talking about the backing field, not the parameter that has the same name. When you use "this" with a property, it tells C# to execute the set or get accessor. We changed FunnyThingIHave to protected. Look and see how it affects the ScaryScary. ScareLittleChildren() method.
```

<figure id="fig-07-035" data-figs="7.35">
  <img src="/figs-vi/ch07/fig-07-035.jpg" alt="Fig. 7.35" />
  <figcaption><strong>Fig. 7.35</strong> Figure from Chapter 7: Interfaces and abstract classes — Access modifiers change visibility<br><strong>Hình 7.35</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Công cụ sửa truy cập đổi tầm nhìn</figcaption>
</figure>

<Parallel>
<template #en>

Q: Why would I want to use an interface instead of just writing all of the methods I need directly into my class?

A: You might end up with a lot of different classes as you write more and more complex programs. Interfaces let you group those classes by the kind of work they do. They help you be sure that every class that's going to do a certain kind of work does it using the same methods. The class can do the work however it needs to, and because of the interface, you don't need to worry about how it does it to get the job done.

Here's an example: you can have a Truck class and a Sailboat class that implement ICarryPassenger. Say the ICarryPassenger interface stipulates that any class that implements it has to have a ConsumeEnergy() method. Your program could use them both to carry passengers even though the Sailboat class's ConsumeEnergy() method uses wind power and the Truck class's method uses diesel fuel.

</template>
<template #vi>

Hỏi: Sao dùng giao diện thay vì viết thẳng mọi phương thức cần vào lớp?

Đ: Khi viết chương trình phức tạp dần, bạn có thể có nhiều lớp khác nhau. Giao diện cho phép nhóm chúng theo loại công việc. Giúp đảm bảo mọi lớp làm một việc nhất định đều dùng cùng phương thức. Lớp tự làm việc đó cách nào cũng được, và nhờ giao diện bạn không cần quan tâm cách ấy để hoàn thành công việc.

Ví dụ: lớp Truck và Sailboat cùng triển khai ICarryPassenger. Giả sử ICarryPassenger bắt lớp triển khai phải có ConsumeEnergy(). Chương trình dùng cả hai chở khách, dù ConsumeEnergy() của Sailboat dùng sức gió và của Truck dùng dầu diesel.

</template>
</Parallel>

<h2><span class="hh-en">Imagine if you didn't have the</span> <span class="hh-vi">Hãy tưởng tượng nếu bạn không có</span></h2>

<Parallel>
<template #en>

ICarryPassenger interface. Then it would be tough to tell your program which vehicles could carry people and which couldn't. You would have to look through each class that your program might use and figure out whether or not there was a method for carrying people from one place to another. Then you'd have to call each of the vehicles your program was going to use with whatever method was defined for carrying passengers. And since there's no standard interface, they could be named all sorts of things or buried inside other methods. You can see how that'll get confusing pretty fast.

</template>
<template #vi>

ICarryPassenger thì rất khó bảo chương trình phương tiện nào chở được người, cái nào không. Bạn phải lục từng lớp xem có phương thức chở người đi lại không, rồi gọi đúng phương thức riêng của từng phương tiện. Vì không có giao diện chuẩn, tên phương thức đủ kiểu hoặc bị giấu trong phương thức khác. Rối rắm nhanh chóng!

</template>
</Parallel>

<h2><span class="hh-en">Q:Why do I need to use a property? Can't I just include a field?</span> <span class="hh-vi">Hỏi: Sao cần dùng property? Không thể chỉ dùng field à?</span></h2>

<Parallel>
<template #en>

A: Good question. An interface only defines the way a class should do a specific kind of job. It's not an object by itself, so you can't instantiate it and it can't store information. If you added a field that was just a variable declaration, then C# would have to store that data somewhere-and an interface can't store data by itself. A property is a way to make something that looks like a field to other objects, but since it's really a method, it doesn't actually store any data.

</template>
<template #vi>

Đ: Câu hỏi hay. Giao diện chỉ định nghĩa cách lớp làm một loại việc cụ thể. Bản thân nó không phải đối tượng nên không khởi tạo được, không lưu thông tin. Nếu thêm field chỉ là khai báo biến, C# phải lưu dữ liệu đó đâu đó — mà giao diện không tự lưu được. Property làm thứ trông như field với đối tượng khác, nhưng thực ra là phương thức nên không lưu dữ liệu.

</template>
</Parallel>

<h2><span class="hh-en">Q:What's the difference between a regular object reference and an interface reference?</span> <span class="hh-vi">Hỏi: Khác nhau gì giữa tham chiếu đối tượng thường và tham chiếu giao diện?</span></h2>

<Parallel>
<template #en>

A: You already know how a regular, everyday object reference works. If you create an instance of Skateboard called vertBoard, and then a new reference to it called halfPipeBoard, they both point to the same thing. But if Skateboard implements the interface IStreetTricks and you create an interface reference to Skateboard called streetBoard, it will only know the methods in the Skateboard class that are also in the IStreetTricks interface.

All three references are actually pointing to the same object. If you call the object using the halfPipeBoard or vertBoard references, you'll be able to access any method or property in the object. If you call it using the streetBoard reference, you'll only have access to the methods and properties in the interface.

</template>
<template #vi>

Đ: Bạn đã biết tham chiếu đối tượng thường hoạt động thế nào. Tạo instance Skateboard vertBoard, rồi tham chiếu mới halfPipeBoard trỏ tới nó, cả hai trỏ cùng một thứ. Nhưng nếu Skateboard triển khai IStreetTricks và bạn tạo tham chiếu giao diện streetBoard tới Skateboard, nó chỉ biết phương thức trong Skateboard cũng nằm trong IStreetTricks.

Cả ba tham chiếu trỏ cùng một đối tượng. Gọi qua halfPipeBoard hay vertBoard, bạn truy cập mọi phương thức, thuộc tính. Gọi qua streetBoard, chỉ truy cập thành viên trong giao diện.

</template>
</Parallel>

<Parallel>
<template #en>

Q: Then why would I ever want to use an interface reference, if it limits what I can do with the object?

A: Interface references give you a way of working with a bunch of different kinds of objects that do the same thing. You can create an array using the interface reference type that will let you pass information to and from the methods in ICarryPassenger whether you're working with a truck object, a horse object, a unicycle object, or a car object. The way each of those objects does the job is probably a little different, but with interface references, you know that they all have the same methods that take the same parameters and have the same return types. So, you can call them and pass information to them in exactly the same way.

</template>
<template #vi>

Hỏi: Vậy sao lại dùng tham chiếu giao diện, nếu nó giới hạn điều mình làm với đối tượng?

Đ: Tham chiếu giao diện cho cách làm việc với nhiều loại đối tượng làm cùng một việc. Bạn tạo mảng kiểu tham chiếu giao diện để truyền dữ liệu qua phương thức của ICarryPassenger, dù đối tượng là Truck, Horse, Unicycle hay Car. Cách mỗi cái làm việc hơi khác, nhưng với tham chiếu giao diện bạn biết chắc chúng có cùng phương thức, cùng tham số, cùng kiểu trả về. Nên gọi và truyền dữ liệu y hệt nhau.

</template>
</Parallel>

<h2><span class="hh-en">Q: Why would I make something protected instead of private or public?</span> <span class="hh-vi">Hỏi: Sao lại dùng protected thay vì private hay public?</span></h2>

<Parallel>
<template #en>

A: Because it helps you encapsulate your classes better. There are a lot of times that a subclass needs access to some internal part of its base class. For example, if you need to override a property, it's pretty common to use the backing field in the base class in the get accessor, so that it returns some sort of variation of it. But when you build classes, you should only make something public if you have a reason to do it. Using the protected access modifier lets you expose it only to the subclass that needs it, and keep it private from everyone else.

</template>
<template #vi>

Đ: Vì giúp đóng gói lớp tốt hơn. Nhiều lúc lớp con cần truy cập một phần bên trong lớp cơ sở. Ví dụ khi ghi đè property, thường dùng backing field của lớp cơ sở trong get để trả biến thể của nó. Nhưng khi xây lớp, chỉ public khi có lý do. protected cho phép lộ đúng cho lớp con cần, và giữ private với mọi người khác.

</template>
</Parallel>

<h2><span class="hh-en">Interface references only know about the methods and properties that are defined in the interface.</span> <span class="hh-vi">Tham chiếu giao diện chỉ biết các phương thức và thuộc tính định nghĩa trong giao diện.</span></h2>

<h2><span class="hh-en">Some classes should never be instantiated</span> <span class="hh-vi">Có lớp không bao giờ nên khởi tạo</span></h2>

<Parallel>
<template #en>

Remember our zoo simulator class hierarchy? You'll definitely end up instantiating a bunch of hippos, dogs, and lions. But what about the Canine and Feline classes? How about the Animal class? It turns out that there are some classes that just don't need to be instantiated…and, in fact, don't make any sense if they are. Here's an example.

Let's start with a basic class for a student shopping at the student bookstore.

</template>
<template #vi>

Nhớ hệ thống phân cấp sở thú không? Bạn chắc chắn khởi tạo nhiều hà mã, chó, sư tử. Nhưng lớp Canine, Feline thì sao? Animal thì sao? Hóa ra có lớp chẳng cần khởi tạo… và thực ra vô nghĩa nếu khởi tạo. Ví dụ:

Bắt đầu với lớp cơ bản cho một sinh viên mua sách tại hiệu sách sinh viên.

</template>
</Parallel>

```
class Shopper { public void ShopTillYouDrop() { while (TotalSpent < CreditLimit) BuyFavoriteStuff(); } public virtual void BuyFavoriteStuff () { // No implementation here - we don't know // what our student likes to buy! } } Here's the ArtStudent class-it subclasses Shopper: class ArtStudent : Shopper { public override void BuyFavoriteStuff () { BuyArtSupplies(); BuyBlackTurtlenecks(); BuyDepressingMusic(); } } And the EngineeringStudent class also inherits from Shopper: class EngineeringStudent : Shopper { public override void BuyFavoriteStuff () { BuyPencils(); BuyGraphingCalculator(); BuyPocketProtector(); } }
```

<figure id="fig-07-036" data-figs="7.36">
  <img src="/figs-vi/ch07/fig-07-036.jpg" alt="Fig. 7.36" />
  <figcaption><strong>Fig. 7.36</strong> Figure from Chapter 7: Interfaces and abstract classes — Some classes should never be instantiated<br><strong>Hình 7.36</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Có lớp không bao giờ nên khởi tạo</figcaption>
</figure>

<Parallel>
<template #en>

So what happens when you instantiate Shopper? Does it ever make sense to do it?

</template>
<template #vi>

Vậy chuyện gì xảy ra khi bạn khởi tạo Shopper? Có lúc nào nên làm thế không?

</template>
</Parallel>

<h2><span class="hh-en">An abstract class is like a cross between a class and an interface</span> <span class="hh-vi">Lớp trừu tượng như sự pha trộn giữa lớp và giao diện</span></h2>

<Parallel>
<template #en>

Suppose you need something like an interface, that requires classes to implement certain methods and properties. But you need to include some code in that interface, so that certain methods don't have to be implemented in each inheriting class. What you want is an abstract class. You get the features of an interface, but you can write code in it like a normal class.

</template>
<template #vi>

Giả sử cần thứ như giao diện, bắt lớp triển khai phương thức và thuộc tính nhất định, nhưng bạn muốn kèm một phần code để lớp con khỏi viết lại. Thứ bạn cần là lớp trừu tượng (abstract class). Bạn có đặc điểm của giao diện, lại viết code được như lớp thường.

</template>
</Parallel>

<h2><span class="hh-en">An abstract class is like a normal</span> <span class="hh-vi">Lớp trừu tượng giống lớp thường</span></h2>

<Parallel>
<template #en>

- class. ≥

You define an abstract class just like a normal one. It has fields and methods, and you can inherit from other classes, too, exactly like with a normal class. There's almost nothing new to learn here, because you already know everything that an abstract class does!

- An abstract class is like an interface. ≥

</template>
<template #vi>

- class. ≥ / Bạn định nghĩa lớp trừu tượng như lớp thường. Có field và phương thức, cũng kế thừa lớp khác y hệt. Gần như chẳng có gì mới để học, vì bạn đã biết mọi thứ lớp trừu tượng làm!

- Lớp trừu tượng giống giao diện. ≥

</template>
</Parallel>

<Parallel>
<template #en>

When you create a class that implements an interface, you agree to implement all of the properties and methods defined in that interface. An abstract class works the same way-it can include declarations of properties and methods that, just like in an interface, must be implemented by inheriting classes.

</template>
<template #vi>

Khi tạo lớp triển khai giao diện, bạn cam kết triển khai mọi thuộc tính và phương thức định nghĩa trong đó. Lớp trừu tượng cũng vậy: chứa khai báo thuộc tính và phương thức mà lớp kế thừa bắt buộc triển khai, như giao diện.

</template>
</Parallel>

<h2><span class="hh-en">But an abstract class can't be instantiated. ≥</span> <span class="hh-vi">Nhưng lớp trừu tượng không thể khởi tạo. ≥</span></h2>

<Parallel>
<template #en>

The biggest difference between an abstract class and a concrete class is that you can't use new to create an instance of an abstract class. If you do, C# will give you an error when you try to compile your code.

</template>
<template #vi>

Khác biệt lớn nhất giữa lớp trừu tượng và lớp cụ thể là không dùng new tạo instance của lớp trừu tượng. Nếu làm, C# báo lỗi lúc biên dịch.

</template>
</Parallel>

<Parallel>
<template #en>

Cannot create an instance of the abstract class or interface 'MyClass' A method that has a declaration but no statements or method body is called an abstract method. Inheriting classes must implement all abstract methods, just like when they inherit from an interface.

</template>
<template #vi>

Cannot create an instance of the abstract class or interface 'MyClass' Phương thức có khai báo nhưng không có lệnh hay thân gọi là phương thức trừu tượng (abstract method). Lớp kế thừa phải triển khai mọi phương thức trừu tượng, như khi triển khai giao diện.

</template>
</Parallel>

<Parallel>
<template #en>

Only abstract classes can have abstract methods. If you put an abstract method into a class, then you'll have to mark that class abstract or it won't compile. You'll learn more about how to mark a class abstract in a minute.

</template>
<template #vi>

Chỉ lớp trừu tượng mới có phương thức trừu tượng. Nếu đặt phương thức trừu tượng vào lớp, bạn phải đánh dấu lớp đó abstract nếu không không biên dịch. Chút nữa bạn học cách đánh dấu.

</template>
</Parallel>

<figure id="fig-07-037" data-figs="7.37">
  <img src="/figs-vi/ch07/fig-07-037.jpg" alt="Fig. 7.37" />
  <figcaption><strong>Fig. 7.37</strong> Figure from Chapter 7: Interfaces and abstract classes — But an abstract class can't be instantiated. ≥<br><strong>Hình 7.37</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Nhưng lớp trừu tượng không thể khởi tạo. ≥</figcaption>
</figure>

<Parallel>
<template #en>

The opposite of abstract is concrete. A concrete method is one that has a body, and all the classes you've been working with so far are concrete classes.

This error is because you have abstract methods without any code! The compiler won't let you instantiate a class with missing code, just like it wouldn't let you instantiate an interface.

Wait, what? A class that I can't instantiate? Why would I even want something like that?

</template>
<template #vi>

Đối lập với trừu tượng là cụ thể (concrete). Phương thức cụ thể có thân, và mọi lớp bạn làm đến nay đều là lớp cụ thể.

Lỗi này vì bạn có phương thức trừu tượng mà chưa có code! Trình biên dịch không cho khởi tạo lớp thiếu code, cũng như không cho khởi tạo giao diện.

Khoan, đã vậy sao mình muốn một thứ không khởi tạo được?

</template>
</Parallel>

<figure id="fig-07-038" data-figs="7.38">
  <img src="/figs-vi/ch07/fig-07-038.jpg" alt="Fig. 7.38" />
  <figcaption><strong>Fig. 7.38</strong> Figure from Chapter 7: Interfaces and abstract classes — But an abstract class can't be instantiated. ≥<br><strong>Hình 7.38</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Nhưng lớp trừu tượng không thể khởi tạo. ≥</figcaption>
</figure>

<h2><span class="hh-en">Because you want to provide some code, but still require that subclasses fill in the rest of the code.</span> <span class="hh-vi">Vì bạn muốn cung cấp sẵn một phần code, nhưng vẫn bắt lớp con tự điền phần còn lại.</span></h2>

<Parallel>
<template #en>

Sometimes bad things happen when you create objects that should never be created. The class at the top of your class diagram usually has some fields that it expects its subclasses to set. An Animal class may have a calculation that depends on a Boolean called HasTail or Vertebrate, but there's no way for it to set that itself.

</template>
<template #vi>

Đôi khi chuyện xấu xảy ra khi bạn tạo đối tượng lẽ ra không nên tạo. Lớp ở đỉnh sơ đồ thường có field mong lớp con đặt giá trị. Lớp Animal có phép tính phụ thuộc bool HasTail hay Vertebrate, nhưng không thể tự đặt nó.

</template>
</Parallel>

```
Here's an example… class Venus : PlanetMission { public Venus() { MilesToPlanet = 40000000; RocketFuelPerMile = 100000; RocketSpeedMPH = 25000; } } class Mars : PlanetMission { public Mars() { MilesToPlanet = 75000000; RocketFuelPerMile = 100000; RocketSpeedMPH = 25000; } } class PlanetMission { public long RocketFuelPerMile; public long RocketSpeedMPH; public int MilesToPlanet; public long UnitsOfFuelNeeded() { return MilesToPlanet * RocketFuelPerMile; } public int TimeNeeded() { return MilesToPlanet / (int) RocketSpeedMPH; } public string FuelNeeded() { return "You'll need " + MilesToPlanet * RocketFuelPerMile + " units of fuel to get there. It'll take " + TimeNeeded() + " hours."; } } private void button3_Click(object s, EventArgs e) { PlanetMission planet = new PlanetMission(); MessageBox.Show(planet.FuelNeeded()); } private void button1_Click(object s, EventArgs e) { Mars mars = new Mars(); MessageBox.Show(mars.FuelNeeded()); } private void button2_Click(object s, EventArgs e) { Venus venus = new Venus(); MessageBox.Show(venus.FuelNeeded()); } Before you flip the page, try to figure out what will happen when The constructors for the Mars and Venus subclasses set the three fields they inherited from PlanetMission. But those fields won't get set if you instantiate PlanetMission directly. So what happens when FuelNeeded() tries to use them? It doesn't make sense to set these fields in the base class, because we don't know what rocket or planet we'll be using. Here's a class that the Objectville Astrophysics Club uses to send their rockets to different planets. The astrophysicists have two missions-one to Mars, and one to Venus.
```

<Parallel>
<template #en>

the user clicks the third button...

</template>
<template #vi>

khi người dùng nhấn nút thứ ba...

</template>
</Parallel>

<h2><span class="hh-en">Like we said, some classes should never be instantiated</span> <span class="hh-vi">Như đã nói, có lớp không bao giờ nên khởi tạo</span></h2>

<Parallel>
<template #en>

The problems all start when you create an instance of the PlanetMission class. Its FuelNeeded() method expects the fields to be set by the subclass. But when they aren't, they get their default values-zero. And when C# tries to divide a number by zero…

</template>
<template #vi>

Mọi rắc rối bắt đầu khi bạn tạo instance của PlanetMission. FuelNeeded() mong các field do lớp con đặt. Nhưng khi không có, chúng nhận giá trị mặc định — 0. Và khi C# thử chia số cho 0…

</template>
</Parallel>

<figure id="fig-07-039" data-figs="7.39">
  <img src="/figs-vi/ch07/fig-07-039.jpg" alt="Fig. 7.39" />
  <figcaption><strong>Fig. 7.39</strong> Figure from Chapter 7: Interfaces and abstract classes — Like we said, some classes should never be instantiated<br><strong>Hình 7.39</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Như đã nói, có lớp không bao giờ nên khởi tạo</figcaption>
</figure>

<h2><span class="hh-en">Solution: use an abstract class</span> <span class="hh-vi">Lời giải: dùng lớp trừu tượng</span></h2>

<Parallel>
<template #en>

When you mark a class abstract, C# won't let you write code to instantiate it. It's a lot like an interface-it acts like a template for the classes that inherit from it.

The PlanetMission class wasn't written to be instantiated. We were only supposed to inherit from it. But we did instantiate it, and that's where the problems started.

Adding the abstract keyword to the class declaration tells C# this is an abstract class, and can't be instantiated.

</template>
<template #vi>

Khi đánh dấu lớp abstract, C# không cho viết code khởi tạo nó. Giống giao diện — nó như bản mẫu cho các lớp kế thừa.

PlanetMission không được viết để khởi tạo; ta chỉ nên kế thừa từ nó. Nhưng ta lại khởi tạo, và đó là nguồn rắc rối.

Thêm abstract vào khai báo lớp báo C# đây là lớp trừu tượng, không khởi tạo được.

</template>
</Parallel>

```
abstract class PlanetMission { public long RocketFuelPerMile; public long RocketSpeedMPH; public int MilesToPlanet; public long UnitsOfFuelNeeded() { } Now C# will refuse to compile our program until we remove the line that creates an instance of PlanetMission.
```

<figure id="fig-07-040" data-figs="7.40">
  <img src="/figs-vi/ch07/fig-07-040.jpg" alt="Fig. 7.40" />
  <figcaption><strong>Fig. 7.40</strong> Figure from Chapter 7: Interfaces and abstract classes — Solution: use an abstract class<br><strong>Hình 7.40</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Lời giải: dùng lớp trừu tượng</figcaption>
</figure>

```
return MilesToPlanet * RocketFuelPerMile; // the rest of the class is defined here }
```

<Parallel>
<template #en>

Flip back to the solution to Kathleen's party planning program in the previous chapter, and take another look at the class hierarchy. Would it ever make sense to instantiate Party, or would it make more sense to mark it as abstract to prevent that?

</template>
<template #vi>

Lật lại lời giải chương trình lên kế hoạch tiệc của Kathleen ở chương trước, nhìn hệ thống phân cấp. Có nên khởi tạo Party không, hay đánh dấu abstract để ngăn điều đó hợp lý hơn?

</template>
</Parallel>

<h2><span class="hh-en">An abstract method doesn't have a body</span> <span class="hh-vi">Phương thức trừu tượng không có thân</span></h2>

<Parallel>
<template #en>

You know how an interface only has declarations for methods and properties, but it doesn't actually have any method bodies? That's because every method in an interface is an abstract method. So let's implement it! Once we do, the error will go away. Any time you extend an abstract class, you need to make sure that you override all of its abstract methods. Luckily, the IDE makes this job easier. Just type "public override"-as soon as you press space, the IDE will display a drop-down box with a list of any methods that you can override. Select the SetMissionInfo() method and fill it in:

</template>
<template #vi>

Bạn biết giao diện chỉ có khai báo phương thức và thuộc tính, không có thân — vì mọi phương thức trong giao diện đều trừu tượng. Vậy triển khai nó đi! Xong lỗi biến mất. Mỗi khi mở rộng lớp trừu tượng, đảm bảo ghi đè mọi phương thức trừu tượng của nó. May là IDE giúp: gõ "public override" — vừa thêm dấu cách, IDE hiện danh sách phương thức ghi đè được. Chọn SetMissionInfo() và điền:

</template>
</Parallel>

<h2><span class="hh-en">abstract class PlanetMission {</span> <span class="hh-vi">abstract class PlanetMission {</span></h2>

<Parallel>
<template #en>

public abstract void SetMissionInfo( int milesToPlanet, int rocketFuelPerMile, long rocketSpeedMPH);

// the rest of the class...

This abstract method is just like what you'd see in an interface-it doesn't have a body, but any class that inherits from PlanetMission has to implement the SetMissionInfo() method or the program won't compile.

If we add that method in and try to build the program, the IDE gives us an error:

'VenusMission' does not implement inherited abstract member 'PlanetMission.SetMissionInfo(int, int, long)' X So let's implement it! Once we do, the error will go away.

</template>
<template #vi>

public abstract void SetMissionInfo( int milesToPlanet, int rocketFuelPerMile, long rocketSpeedMPH);

// phần còn lại của lớp...

Phương thức trừu tượng này như trong giao diện — không có thân, nhưng mọi lớp kế thừa PlanetMission phải triển khai SetMissionInfo() nếu không chương trình không biên dịch.

Nếu thêm rồi build, IDE báo:

'VenusMission' does not implement inherited abstract member 'PlanetMission.SetMissionInfo(int, int, long)' Vậy triển khai đi! Xong lỗi biến mất.

</template>
</Parallel>

```
class Venus : PlanetMission { public Venus() { SetMissionInfo(40000000, 100000, 25000); } public override void SetMissionInfo(int milesToPlanet, int rocketFuelPerMile, long rocketSpeedMPH) { this.MilesToPlanet = milesToPlanet; this.RocketFuelPerMile = rocketFuelPerMile; this.RocketSpeedMPH = rocketSpeedMPH; } } from an abstract class, you need to override all of its abstract methods.
```

```
When you inherit
```

<Parallel>
<template #en>

It really stinks to be an abstract method. You don't have a body.

The Mars class looks just like Venus, except with different numbers.

What do you think about this class hierarchy? Does it really make sense to make SetMissionInfo() abstract? Should it be a concrete method in the PlanetMission class instead?

Every method in an interface is automatically abstract, so you don't need to use the abstract keyword in an interface, just in an abstract class. Abstract classes can have abstract methods, but they can have concrete methods too.

</template>
<template #vi>

Làm phương thức trừu tượng thật khổ. Không có thân.

Lớp Mars giống Venus, chỉ khác số liệu.

Bạn nghĩ sao về hệ thống phân cấp này? Có thật sự hợp lý khi bắt SetMissionInfo() trừu tượng không? Hay nên là phương thức cụ thể trong PlanetMission?

Mọi phương thức trong giao diện tự động trừu tượng, nên không cần abstract trong giao diện, chỉ cần trong lớp trừu tượng. Lớp trừu tượng có thể có phương thức trừu tượng lẫn cụ thể.

</template>
</Parallel>

<figure id="fig-07-041" data-figs="7.41">
  <img src="/figs-vi/ch07/fig-07-041.jpg" alt="Fig. 7.41" />
  <figcaption><strong>Fig. 7.41</strong> Figure from Chapter 7: Interfaces and abstract classes — abstract class PlanetMission {<br><strong>Hình 7.41</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — abstract class PlanetMission {</figcaption>
</figure>

<figure id="fig-07-042" data-figs="7.42">
  <img src="/figs-vi/ch07/fig-07-042.jpg" alt="Fig. 7.42" />
  <figcaption><strong>Fig. 7.42</strong> Figure from Chapter 7: Interfaces and abstract classes — abstract class PlanetMission {<br><strong>Hình 7.42</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — abstract class PlanetMission {</figcaption>
</figure>

<h2><span class="hh-en">Given:</span> <span class="hh-vi">Cho biết:</span></h2>

<Parallel>
<template #en>

Here's your chance to demonstrate your artistic abilities. On the left you'll find sets of class and interface declarations. Your job is to draw the associated class diagrams on the right. We did the first one for you. Don't forget to use a dashed line for implementing an interface and a solid line for inheriting from a class.

</template>
<template #vi>

Đến lượt thể hiện tài năng vẽ. Bên trái là tập khai báo lớp và giao diện. Nhiệm vụ vẽ sơ đồ tương ứng bên phải. Ta làm cái đầu cho bạn. Đừng quên nét đứt cho triển khai giao diện, nét liền cho kế thừa lớp.

</template>
</Parallel>

<h2><span class="hh-en">What's the picture ?</span> <span class="hh-vi">Hình minh họa là gì?</span></h2>

<figure id="fig-07-043" data-figs="7.43">
  <img src="/figs-vi/ch07/fig-07-043.jpg" alt="Fig. 7.43" />
  <figcaption><strong>Fig. 7.43</strong> Figure from Chapter 7: Interfaces and abstract classes — What's the picture ?<br><strong>Hình 7.43</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Hình minh họa là gì?</figcaption>
</figure>

```
interface Foo { } class Bar : Foo { } interface Vinn { } abstract class Vout : Vinn { } abstract class Muffie : Whuffie { } class Fluffie : Muffie { } interface Whuffie { } class Zoop { } class Boop : Zoop { } class Goop : Boop { } class Gamma : Delta, Epsilon { } (interface) Foo Bar 1) 2) 3) 4) 5) 1) 3) 4) 5)
```

```
interface Epsilon { } interface Beta { } class Alpha : Gamma,Beta { } class Delta { }
```

<figure id="fig-07-044" data-figs="7.44">
  <img src="/figs-vi/ch07/fig-07-044.jpg" alt="Fig. 7.44" />
  <figcaption><strong>Fig. 7.44</strong> Figure from Chapter 7: Interfaces and abstract classes — What's the picture ?<br><strong>Hình 7.44</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Hình minh họa là gì?</figcaption>
</figure>

<figure id="fig-07-045" data-figs="7.45">
  <img src="/figs-vi/ch07/fig-07-045.jpg" alt="Fig. 7.45" />
  <figcaption><strong>Fig. 7.45</strong> Figure from Chapter 7: Interfaces and abstract classes — What's the picture ?<br><strong>Hình 7.45</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Hình minh họa là gì?</figcaption>
</figure>

<h2><span class="hh-en">Abstract Class:</span> <span class="hh-vi">Lớp trừu tượng:</span></h2>

<Parallel>
<template #en>

I think it's obvious who's more important between the two of us. Programmers need me to get their jobs done. Let's face it. You don't even come close.

You can't really think you're more important than me. You don't even use real inheritance-you only get implemented.

Better? You're nuts. I'm much more flexible than you. I can have abstract methods or concrete ones. I can even have virtual methods if I want. Sure, I can't be instantiated-but then, neither can you. And I can do pretty much anything else a regular class does.

Tonight's talk: An abstract class and an interface butt heads over the pressing question, "Who's more important?"

</template>
<template #vi>

Tôi nghĩ rõ ràng ai quan trọng hơn giữa hai ta rồi. Lập trình viên cần tôi để xong việc. Thật lòng mà nói, bạn chẳng sánh được. / Bạn đừng tưởng mình quan trọng hơn tôi. Bạn chẳng dùng kế thừa thật sự — chỉ được triển khai thôi. / Tốt hơn à? Bạn điên rồi. Tôi linh hoạt hơn bạn nhiều. Tôi có phương thức trừu tượng hay cụ thể đều được, thậm chí virtual nếu muốn. Đúng là không khởi tạo được — nhưng bạn cũng thế mà. Và tôi làm gần như mọi thứ lớp thường làm. / Tối nay: Lớp trừu tượng và Giao diện tranh nhau câu hỏi "Ai quan trọng hơn?"

</template>
</Parallel>

<figure id="fig-07-046" data-figs="7.46">
  <img src="/figs-vi/ch07/fig-07-046.jpg" alt="Fig. 7.46" />
  <figcaption><strong>Fig. 7.46</strong> Figure from Chapter 7: Interfaces and abstract classes — Abstract Class:<br><strong>Hình 7.46</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Lớp trừu tượng:</figcaption>
</figure>

<h2><span class="hh-en">Interface:</span> <span class="hh-vi">Giao diện:</span></h2>

<Parallel>
<template #en>

Nice. This oughta be good.

Great, here we go again. Interfaces don't use real inheritance. Interfaces only implement. That's just plain ignorant. Implementation is as good as inheritance. In fact, it's better!

Yeah? What if you want a class that inherits from you and your buddy? You can't inherit from two classes. You have to choose which class to inherit from. And that's just plain rude! There's no limit to the number of interfaces a class can implement. Talk about flexible! With me, a programmer can make a class do anything.

</template>
<template #vi>

Tốt. Chắc hay đây. / Tuyệt, lại bắt đầu. Giao diện không dùng kế thừa thật. Giao diện chỉ triển khai. Nói vậy là dốt thật sự. Triển khai cũng tốt như kế thừa. Thậm chí còn tốt hơn! / Ừ hả? Nếu muốn một lớp kế thừa từ bạn và bạn của bạn thì sao? Không kế thừa được hai lớp. Phải chọn một. Thật là thô lậu! Số giao diện một lớp triển khai không bị giới hạn. Nói về linh hoạt thì là đây! Với tôi, lập trình viên làm lớp nào làm được việc gì cũng được.

</template>
</Parallel>

<h2><span class="hh-en">Abstract Class:</span> <span class="hh-vi">Lớp trừu tượng:</span></h2>

<Parallel>
<template #en>

You might be overstating your power a little bit.

That's exactly the kind of drivel I'd expect from an interface. Code is extremely important! It's what makes your programs run.

Really? I doubt that-programmers always care what's in their properties and methods.

Yeah, sure, tell a coder he can't code.

</template>
<template #vi>

Có lẽ bạn hơi phóng đại sức mạnh của mình đấy. / Đúng thứ lời lẽ vô nghĩa tôi mong từ một giao diện. Code cực kỳ quan trọng! Nó làm chương trình chạy. / Thật à? Tôi nghi ngờ — lập trình viên luôn quan tâm nội dung property và method. / Ừ, ừ, bảo một lập trình viên không được viết code thử xem.

</template>
</Parallel>

<h2><span class="hh-en">Interface:</span> <span class="hh-vi">Giao diện:</span></h2>

<Parallel>
<template #en>

You think that just because you can contain code, you're the greatest thing since sliced bread. But you can't change the fact that a program can only inherit from one class at a time. So you're a little limited. Sure, I can't include any code. But really, code is overrated.

Nine times out of ten, a programmer wants to make sure an object has certain properties and methods, but doesn't really care how they're implemented.

OK, sure. Eventually. But think about how many times you've seen a programmer write a method that takes an object that just needs to have a certain method, and it doesn't really matter right at that very moment exactly how the method's built. Just that it's there. So bang! The programmer just needs to write an interface. Problem solved!

</template>
<template #vi>

Bạn tưởng chỉ vì chứa được code nên mình là thứ tuyệt vời nhất từ khi có bánh mì cắt sẵn à. Nhưng sự thật chương trình chỉ kế thừa một lớp tại một thời điểm. Nên bạn hơi bị giới hạn. Đúng là tôi không chứa code nào. Nhưng thật ra code bị đánh giá quá cao. / Mười lần thì chín lần lập trình viên chỉ muốn chắc đối tượng có property và phương thức nhất định, chẳng mấy quan tâm bên trong triển khai ra sao. / OK, được thôi. Nhưng nhớ xem lập trình viên viết phương thức nhận đối tượng chỉ cần có một phương thức nhất định, và lúc đó chẳng cần biết phương thức ấy xây thế nào, chỉ cần nó có mặt. Thế là xong! Chỉ cần viết giao diện. Bài toán giải xong!

</template>
</Parallel>

<Parallel>
<template #en>

Whatever!

- abstract class Top { } class Tip : Top { } 2)
- abstract class Fee { } abstract class Fi : Fee { } 3)
- interface Foo { } class Bar : Foo { } class Baz : Bar { } 4)

</template>
<template #vi>

Tùy bạn! / - abstract class Top { } class Tip : Top { } 2)
- abstract class Fee { } abstract class Fi : Fee { } 3)
- interface Foo { } class Bar : Foo { } class Baz : Bar { } 4)

</template>
</Parallel>

<h2><span class="hh-en">What's the declaration ?</span> <span class="hh-vi">Khai báo là gì?</span></h2>

<Parallel>
<template #en>

- interface Zeta { } class Alpha : Zeta { } interface Beta { } class Delta : Alpha, Beta { } 5) Delta inherits from Alpha and implements Beta.

</template>
<template #vi>

- interface Zeta { } class Alpha : Zeta { } interface Beta { } class Delta : Alpha, Beta { } 5) Delta kế thừa Alpha và triển khai Beta.

</template>
</Parallel>

<figure id="fig-07-047" data-figs="7.47">
  <img src="/figs-vi/ch07/fig-07-047.jpg" alt="Fig. 7.47" />
  <figcaption><strong>Fig. 7.47</strong> Figure from Chapter 7: Interfaces and abstract classes — What's the declaration ?<br><strong>Hình 7.47</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Khai báo là gì?</figcaption>
</figure>

<figure id="fig-07-048" data-figs="7.48">
  <img src="/figs-vi/ch07/fig-07-048.jpg" alt="Fig. 7.48" />
  <figcaption><strong>Fig. 7.48</strong> Figure from Chapter 7: Interfaces and abstract classes — What's the declaration ?<br><strong>Hình 7.48</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Khai báo là gì?</figcaption>
</figure>

<h2><span class="hh-en">Avoid ambiguity!</span> <span class="hh-vi">Tránh mơ hồ!</span></h2>

<Parallel>
<template #en>

A language that allows the Deadly Diamond of Death can lead to some pretty ugly situations, because you need special rules to deal with this kind of ambiguous situation…which means extra work for you when you're building your program! C# protects you from having to deal with this by giving you interfaces. If Television and MovieTheater are interfaces instead of classes, then the same ShowAMovie() method can satisfy both of them. All the interface cares about is that there's some method called ShowAMovie().

</template>
<template #vi>

Ngôn ngữ cho phép "Kim cương tử thần" (Deadly Diamond of Death) dẫn tới tình huống xấu xí, vì cần quy tắc đặc biệt xử lý sự mơ hồ ấy… tức thêm việc cho bạn khi xây chương trình! C# bảo vệ bạn bằng giao diện. Nếu Television và MovieTheater là giao diện thay vì lớp, thì cùng một phương thức ShowAMovie() thỏa cả hai. Giao diện chỉ cần có một phương thức tên ShowAMovie().

</template>
</Parallel>

<h2><span class="hh-en">Pool Puzzle</span> <span class="hh-vi">Câu đố hồ bơi (Pool Puzzle)</span></h2>

<Parallel>
<template #en>

Your job is to take code snippets from the pool and place them into the blank lines in the code and output. You may use the same snippet more than once, and you won't need to use all the snippets. Your goal is to make a set of classes that will compile and run and produce the output listed.

</template>
<template #vi>

Nhiệm vụ là lấy mảnh code từ "hồ" đặt vào dòng trống trong code và kết quả. Có thể dùng cùng một mảnh nhiều lần, không cần dùng hết. Mục tiêu tạo tập lớp biên dịch, chạy được và cho kết quả liệt kê.

</template>
</Parallel>

<figure id="fig-07-049" data-figs="7.49">
  <img src="/figs-vi/ch07/fig-07-049.jpg" alt="Fig. 7.49" />
  <figcaption><strong>Fig. 7.49</strong> Figure from Chapter 7: Interfaces and abstract classes — Pool Puzzle<br><strong>Hình 7.49</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Câu đố hồ bơi (Pool Puzzle)</figcaption>
</figure>

<figure id="fig-07-050" data-figs="7.50">
  <img src="/figs-vi/ch07/fig-07-050.jpg" alt="Fig. 7.50" />
  <figcaption><strong>Fig. 7.50</strong> Figure from Chapter 7: Interfaces and abstract classes — Pool Puzzle<br><strong>Hình 7.50</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Câu đố hồ bơi (Pool Puzzle)</figcaption>
</figure>

<figure id="fig-07-051" data-figs="7.51">
  <img src="/figs-vi/ch07/fig-07-051.jpg" alt="Fig. 7.51" />
  <figcaption><strong>Fig. 7.51</strong> Figure from Chapter 7: Interfaces and abstract classes — Pool Puzzle<br><strong>Hình 7.51</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Câu đố hồ bơi (Pool Puzzle)</figcaption>
</figure>

<Parallel>
<template #en>

OK, I think I've got a pretty good handle on objects now!

The idea that you could combine your data and your code into classes and objects was a revolutionary one when it was first introduced-but that's how you've been building all your C# programs so far, so you can think of it as just plain programming.

</template>
<template #vi>

OK, giờ mình nắm đối tượng khá chắc rồi! / Ý tưởng gom dữ liệu và code vào lớp, đối tượng từng là cuộc cách mạng khi mới ra đời — nhưng đó là cách bạn xây mọi chương trình C# đến nay, nên coi như lập trình bình thường.

</template>
</Parallel>

<h2><span class="hh-en">You're an object-oriented programmer.</span> <span class="hh-vi">Bạn là lập trình viên hướng đối tượng.</span></h2>

<Parallel>
<template #en>

There's a name for what you've been doing. It's called object-oriented programming, or OOP. Before languages like C# came along, people didn't use objects and methods when writing their code. They just used functions (which is what they call methods in a non-OOP program) that were all in one place-as if each program were just one big static class that only had static methods. It made it a lot harder to create programs that modeled the problems they were solving. Luckily, you'll never have to write programs without OOP, because it's a core part of C#.

</template>
<template #vi>

Có tên gọi cho thứ bạn đã làm: lập trình hướng đối tượng (OOP). Trước khi có ngôn ngữ như C#, người ta không dùng đối tượng và phương thức. Họ chỉ dùng hàm (gọi là method trong chương trình phi OOP) đặt tất cả một chỗ — cứ như mỗi chương trình là một lớp static khổng lồ chỉ có phương thức static. Việc mô phỏng bài toán khó hơn nhiều. May là bạn chẳng bao giờ phải viết chương trình không OOP, vì đó là lõi của C#.

</template>
</Parallel>

<h2><span class="hh-en">The four principles of object-oriented programming</span> <span class="hh-vi">Bốn nguyên lý lập trình hướng đối tượng</span></h2>

<Parallel>
<template #en>

When programmers talk about OOP, they're referring to four important principles. They should seem very familiar to you by now because you've been working with every one of them. You'll recognize the first three principles just from their names: inheritance, abstraction, and encapsulation. The last one's called polymorphism. It sounds a little odd, but it turns out that you already know all about it too.

</template>
<template #vi>

Khi lập trình viên nói về OOP, họ nhắc tới bốn nguyên lý quan trọng. Chắc bạn đã rất quen vì dùng hết cả rồi. Ba nguyên lý đầu nhận ra ngay từ tên: kế thừa, trừu tượng, đóng gói. Cái cuối là đa hình (polymorphism). Nghe hơi lạ, nhưng hóa ra bạn cũng đã biết hết.

</template>
</Parallel>

<figure id="fig-07-052" data-figs="7.52">
  <img src="/figs-vi/ch07/fig-07-052.jpg" alt="Fig. 7.52" />
  <figcaption><strong>Fig. 7.52</strong> Figure from Chapter 7: Interfaces and abstract classes — The four principles of object-oriented programming<br><strong>Hình 7.52</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Bốn nguyên lý lập trình hướng đối tượng</figcaption>
</figure>

<Parallel>
<template #en>

Encapsulation means creating an object that keeps track of its state internally using private fields, and uses public properties and methods to let other classes work with only the part of the internal data that they need to see.

The word "polymorphism" literally means "many forms." Can you think of a time when an object has taken on many forms in your code?

</template>
<template #vi>

Đóng gói nghĩa là tạo đối tượng tự theo dõi trạng thái bằng field private, dùng thuộc tính và phương thức public để lớp khác chỉ làm việc với phần dữ liệu cần thấy. / Từ "polymorphism" nghĩa đen là "nhiều hình dạng". Bạn có nghĩ ra lúc nào đối tượng mang nhiều hình dạng trong code không?

</template>
</Parallel>

<h2><span class="hh-en">Polymorphism means that one object can take many different forms</span> <span class="hh-vi">Đa hình nghĩa là một đối tượng có thể mang nhiều hình dạng</span></h2>

<Parallel>
<template #en>

Any time you use a mockingbird in place of an animal or aged Vermont cheddar in a recipe that just calls for cheese, you're using polymorphism. That's what you're doing any time you upcast or downcast. It's taking an object and using it in a method or a statement that expects something else.

</template>
<template #vi>

Bất cứ khi nào dùng mockingbird thay cho Animal, hay aged Vermont cheddar vào công thức chỉ cần cheese, bạn đang dùng đa hình. Cũng vậy mỗi khi ép lên hay ép xuống: lấy một đối tượng dùng trong lệnh hay phương thức mong đợi thứ khác.

</template>
</Parallel>

<h2><span class="hh-en">Keep your eyes open for polymorphism in the next exercise!</span> <span class="hh-vi">Để mắt tới đa hình trong bài tập tiếp theo nhé!</span></h2>

<Parallel>
<template #en>

You're about to do a really big exercise-the biggest one you've seen so far-and you'll be using a lot of polymorphism in it, so keep your eyes open. Here's a list of four typical ways that you'll use polymorphism. We gave you an example of each of them (you won't see these particular lines in the exercise, though). As soon as you see similar code in what you write for the exercise, check it off the following list:

- [ ] Taking any reference variable that uses one class and setting it equal to an instance of a different class.

NectarStinger bertha = new NectarStinger();

INectarCollector gatherer = bertha;

- [ ] Upcasting by using a subclass in a statement or method that expects its base class.

</template>
<template #vi>

Bạn sắp làm bài tập lớn nhất đến nay — và dùng nhiều đa hình, nên để mắt nhé. Đây là bốn cách điển hình dùng đa hình, kèm ví dụ (sẽ không thấy dòng cụ thể này trong bài tập). Khi gặp code tương tự trong bài, tick vào danh sách:

- [ ] Lấy biến tham chiếu đang dùng một lớp, gán bằng instance của lớp khác.

NectarStinger bertha = new NectarStinger();

INectarCollector gatherer = bertha;

- [ ] Ép lên bằng cách dùng lớp con trong lệnh hay phương thức mong lớp cơ sở.

</template>
</Parallel>

<Parallel>
<template #en>

spot = new Dog(); zooKeeper.FeedAnAnimal(spot);

If FeedAnAnimal() expects an Animal object, and Dog inherits from Animal, then you can pass Dog to FeedAnAnimal().

- [ ] Creating a reference variable whose type is an interface and pointing it to an object that implements that interface.

IStingPatrol defender = new StingPatrol();

- [ ] Downcasting using the as keyword.

void MaintainTheHive(IWorker worker) {

- if (worker is HiveMaintainer) { HiveMaintainer maintainer = worker as HiveMaintainer; ... worker.

</template>
<template #vi>

spot = new Dog(); zooKeeper.FeedAnAnimal(spot);

Nếu FeedAnAnimal() cần Animal và Dog kế thừa Animal, bạn truyền Dog vào được.

- [ ] Tạo biến tham chiếu kiểu giao diện trỏ tới đối tượng triển khai giao diện ấy.

IStingPatrol defender = new StingPatrol();

- [ ] Ép xuống bằng as.

void MaintainTheHive(IWorker worker) {

- if (worker is HiveMaintainer) { HiveMaintainer maintainer = worker as HiveMaintainer; ... worker.

</template>
</Parallel>

<figure id="fig-07-053" data-figs="7.53">
  <img src="/figs-vi/ch07/fig-07-053.jpg" alt="Fig. 7.53" />
  <figcaption><strong>Fig. 7.53</strong> Figure from Chapter 7: Interfaces and abstract classes — Keep your eyes open for polymorphism in the next exercise!<br><strong>Hình 7.53</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Để mắt tới đa hình trong bài tập tiếp theo nhé!</figcaption>
</figure>

<Parallel>
<template #en>

The MaintainTheHive() method takes any IWorker as a parameter. It uses "as" to point a HiveMaintainer reference to the You're using polymorphism when you take an instance of one class and use it in a statement or a method that expects a different type, like a parent class or an interface that the class implements.

Let's build a house! Create a model of a house using classes to represent the rooms and locations, and an interface for any place that has a door.

</template>
<template #vi>

MaintainTheHive() nhận bất kỳ IWorker. Dùng "as" để trỏ tham chiếu HiveMaintainer tới... Bạn dùng đa hình khi lấy instance của một lớp dùng trong lệnh hay phương thức mong kiểu khác, như lớp cha hay giao diện lớp ấy triển khai.

Xây nhà đi! Tạo mô hình ngôi nhà với lớp cho các phòng, vị trí, và giao diện cho nơi có cửa.

</template>
</Parallel>

<figure id="fig-07-054" data-figs="7.54">
  <img src="/figs-vi/ch07/fig-07-054.jpg" alt="Fig. 7.54" />
  <figcaption><strong>Fig. 7.54</strong> Figure from Chapter 7: Interfaces and abstract classes — Keep your eyes open for polymorphism in the next exercise!<br><strong>Hình 7.54</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Để mắt tới đa hình trong bài tập tiếp theo nhé!</figcaption>
</figure>

<figure id="fig-07-055" data-figs="7.55">
  <img src="/figs-vi/ch07/fig-07-055.jpg" alt="Fig. 7.55" />
  <figcaption><strong>Fig. 7.55</strong> Figure from Chapter 7: Interfaces and abstract classes — Keep your eyes open for polymorphism in the next exercise!<br><strong>Hình 7.55</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Để mắt tới đa hình trong bài tập tiếp theo nhé!</figcaption>
</figure>

<h2><span class="hh-en">Here's the Location class. 4</span> <span class="hh-vi">Đây là lớp Location. 4</span></h2>

```
abstract class Location { public Location(string name) { Name = name; } public Location[] Exits; public string Name { get; private set; } public virtual string Description { get { string description = "You're standing in the " + Name + ". You see exits to the following places: "; for (int i = 0; i < Exits.Length; i++) { description += " " + Exits[i].Name; if (i != Exits.Length - 1) description += ","; } description += "."; return description; } } } To get you started, here's the Location class: Remember, Location is an abstract class-you can inherit from it and declare reference variables of type Location, but you can't The constructor sets the name field, which is the read-only Name property. The Room class will override and extend Description to add the decoration, and Outside will add the temperature. property returns a string that describes the room, including the name and a list of all of the locations it connects to (which it finds in the Exits[] field). Its subclasses will need to change the description slightly, so they'll override it. The public Exits field is an array of Location references that keeps track of all of the other places that this location connects to. Description is a virtual property. You'll need to override it.
```

```
instantiate it. We're not done yet-flip the page! Create the classes. First create the Room and Outside classes based on the class model. Then create two more classes: OutsideWithDoor, which inherits from Outside and implements IHasExteriorDoor, and RoomWithDoor, which subclasses Room and implements IHasExteriorDoor. Here are the class declarations to give you a leg up: 5 class OutsideWithDoor : Outside, IHasExteriorDoor { // The DoorLocation property goes here // The read-only DoorDescription property goes here } class RoomWithDoor : Room, IHasExteriorDoor { // The DoorLocation property goes here // The read-only DoorDescription property goes here } The base Description This one's going to be a pretty big exercise…but we promise it's a lot of fun! And you'll definitely know this stuff once you get through it. Get the classes started now-we'll give you more details about them on the next page.
```

<figure id="fig-07-056" data-figs="7.56">
  <img src="/figs-vi/ch07/fig-07-056.jpg" alt="Fig. 7.56" />
  <figcaption><strong>Fig. 7.56</strong> Figure from Chapter 7: Interfaces and abstract classes — Here's the Location class. 4<br><strong>Hình 7.56</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Đây là lớp Location. 4</figcaption>
</figure>

<h2><span class="hh-en">Build a form to explore the house. 8</span> <span class="hh-vi">Xây biểu mẫu khám phá ngôi nhà. 8</span></h2>

<Parallel>
<template #en>

Build a simple form to let you explore the house. It'll have a big multiline text box called description to show the description of the current room. A ComboBox called exits lists all of the exits in the current room. It's got two buttons: goHere moves to the room selected in the ComboBox, and goThroughTheDoor is only visible when there's an exterior door.

</template>
<template #vi>

Xây biểu mẫu đơn giản khám phá ngôi nhà. Có hộp văn bản nhiều dòng tên description hiện mô tả phòng hiện tại. ComboBox exits liệt kê lối ra. Hai nút: goHere chuyển tới phòng chọn trong ComboBox, goThroughTheDoor chỉ hiện khi có cửa ngoài.

</template>
</Parallel>

<figure id="fig-07-057" data-figs="7.57">
  <img src="/figs-vi/ch07/fig-07-057.jpg" alt="Fig. 7.57" />
  <figcaption><strong>Fig. 7.57</strong> Figure from Chapter 7: Interfaces and abstract classes — Build a form to explore the house. 8<br><strong>Hình 7.57</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Xây biểu mẫu khám phá ngôi nhà. 8</figcaption>
</figure>

<h2><span class="hh-en">Make the form work! 9</span> <span class="hh-vi">Làm biểu mẫu hoạt động! 9</span></h2>

<Parallel>
<template #en>

You've got all the pieces; now you just need to put them together.

- ≥ ≥ You'll need a field in your form called currentLocation to keep track of your current location.
- ≥ ≥ Add a MoveToANewLocation() method that has a Location as its parameter. This method should first set currentLocation to the new location. Then it'll clear the combo box using its Items.Clear() method, and then add the name of each location in the Exits[ ] array using the combo box's Items.Add() method. Finally, reset the combo box so it displays the first item in the list by setting its SelectedIndex property to zero.
- ≥ ≥ Set the text box so that it has the description of the current location.
- ≥ ≥ Use the is keyword to check if the current location has a door. If it does, make the "Go through the door" button visible using its Visible property. If not, make it invisible.

</template>
<template #vi>

Bạn có đủ mảnh ghép, chỉ cần ghép lại.

- ≥ ≥ Cần trường currentLocation trong biểu mẫu theo dõi vị trí hiện tại.
- ≥ ≥ Thêm MoveToANewLocation() nhận Location. Đặt currentLocation thành vị trí mới, xóa ComboBox bằng Items.Clear(), thêm tên từng vị trí trong Exits[ ] bằng Items.Add(), cuối đặt SelectedIndex = 0.
- ≥ ≥ Đặt hộp văn bản thành mô tả của vị trí hiện tại.
- ≥ ≥ Dùng is kiểm tra vị trí hiện tại có cửa không. Có thì hiện nút "Go through the door" qua Visible; không thì ẩn.

</template>
</Parallel>

<Parallel>
<template #en>

- ≥ ≥ If the "Go here:" button is clicked, move to the location selected in the combo box.
- ≥ ≥ If the "Go through the door" button is clicked, move to the location that the door connects to.

Hint: when you choose an item in the combo box, its selected index in the combo box will be the same as the index of the corresponding location in the Exits[] array.

Another hint: your form's currentLocation field is a Location reference. So even though it's pointing to an object that implements IHasExteriorDoor, you can't just type "currentLocation.DoorLocation" because DoorLocation isn't a field in Location. You'll need to downcast if you want to get the door location out of the object.

Here's where you'll set up what populates the ComboBox.

</template>
<template #vi>

- ≥ ≥ Nhấn "Go here:" thì chuyển tới vị trí chọn trong ComboBox.
- ≥ ≥ Nhấn "Go through the door" thì chuyển tới vị trí cửa nối tới.

Gợi ý: khi chọn mục trong ComboBox, SelectedIndex bằng chỉ số vị trí tương ứng trong Exits[].

Gợi ý nữa: currentLocation là tham chiếu Location. Dù đang trỏ đối tượng triển khai IHasExteriorDoor, không gõ thẳng "currentLocation.DoorLocation" vì DoorLocation không nằm trong Location. Phải ép xuống mới lấy được.

Đây là chỗ bạn thiết lập dữ liệu nạp cho ComboBox.

</template>
</Parallel>

<Parallel>
<template #en>

The ComboBox contains a list of all of the exits, so name it exits. Make sure its DropDownStyle is set to DropDownList.

This button is only visible when you're in a room with an exterior door. You can make it visible or invisible by setting its Visible property to true or false. It's called goThroughTheDoor.

Here's the code to model the house. We used classes to represent the rooms and locations, and an interface for any place that has a door.

</template>
<template #vi>

ComboBox chứa danh sách lối ra, đặt tên exits, đảm bảo DropDownStyle = DropDownList.

Nút này chỉ hiện khi ở phòng có cửa ngoài. Bật/tắt bằng Visible true/false. Tên goThroughTheDoor.

Đây là code mô hình ngôi nhà. Dùng lớp cho phòng, vị trí và giao diện cho nơi có cửa.

</template>
</Parallel>

<figure id="fig-07-058" data-figs="7.58">
  <img src="/figs-vi/ch07/fig-07-058.jpg" alt="Fig. 7.58" />
  <figcaption><strong>Fig. 7.58</strong> Figure from Chapter 7: Interfaces and abstract classes — Make the form work! 9<br><strong>Hình 7.58</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Làm biểu mẫu hoạt động! 9</figcaption>
</figure>

```
interface IHasExteriorDoor { string DoorDescription { get; } Location DoorLocation { get; set; } } class Room : Location { private string decoration; public Room(string name, string decoration) : base(name) { this.decoration = decoration; } public override string Description { get { return base.Description + " You see " + decoration + "."; } } } class RoomWithDoor : Room, IHasExteriorDoor { public RoomWithDoor(string name, string decoration, string doorDescription) : base(name, decoration) { DoorDescription = doorDescription; } public string DoorDescription { get; private set; } public Location DoorLocation { get; set; } } Here's the IHasExteriorDoor interface. The Room class inherits from Location and adds a private field for the decoration. Its constructor sets the field. The RoomWithDoor class inherits from Room and implements IHasExteriorDoor. It does everything that the room does, but it adds a description of the exterior door to the constructor. It also adds DoorLocation, a reference to the location that the door leads to. DoorDescription and DoorLocation are required by IHasExteriorDoor. Did you use backing fields instead of automatic properties? That's a perfectly valid solution, too.
```

```
class Outside : Location { private bool hot; public Outside(string name, bool hot) : base(name) { this.hot = hot; } public override string Description { get { string newDescription = base.Description; if (hot) newDescription += " It's very hot."; return newDescription; } } } class OutsideWithDoor : Outside, IHasExteriorDoor { public OutsideWithDoor(string name, bool hot, string doorDescription) : base(name, hot) { this.DoorDescription = doorDescription; } public string DoorDescription { get; private set; } public Location DoorLocation { get; set; } public override string Description { get { return base.Description + " You see " + DoorDescription + "."; } } } Outside is a lot like Room-it inherits from Location, and adds a private field for the Hot property, which is used in the Description() method extended from the base class. OutsideWithDoor inherits from Outside and implements IHasExteriorDoor, and it looks a lot like RoomWithDoor. We're not done yet-flip the page! The base class's Description property fills in whether or not the location is hot. And that relies on the original Location class's Description property to add the main description and exits.
```

<figure id="fig-07-059" data-figs="7.59">
  <img src="/figs-vi/ch07/fig-07-059.jpg" alt="Fig. 7.59" />
  <figcaption><strong>Fig. 7.59</strong> Figure from Chapter 7: Interfaces and abstract classes — Make the form work! 9<br><strong>Hình 7.59</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Làm biểu mẫu hoạt động! 9</figcaption>
</figure>

<h2><span class="hh-en">(continued)</span> <span class="hh-vi">(tiếp theo)</span></h2>

<Parallel>
<template #en>

Here's the code for the form. It's all in the Form1.cs file, inside the Form1 declaration.

</template>
<template #vi>

Đây là code biểu mẫu, nằm trong Form1.cs, bên trong khai báo Form1.

</template>
</Parallel>

```
public partial class Form1 : Form { Location currentLocation; RoomWithDoor livingRoom; Room diningRoom; RoomWithDoor kitchen; OutsideWithDoor frontYard; OutsideWithDoor backYard; Outside garden; public Form1() { InitializeComponent(); CreateObjects(); MoveToANewLocation(livingRoom); } private void CreateObjects() { livingRoom = new RoomWithDoor("Living Room", "an antique carpet", "an oak door with a brass knob"); diningRoom = new Room("Dining Room", "a crystal chandelier"); kitchen = new RoomWithDoor("Kitchen", "stainless steel appliances", "a screen door"); frontYard = new OutsideWithDoor("Front Yard", false, "an oak door with a brass knob"); backYard = new OutsideWithDoor("Back Yard", true, "a screen door"); garden = new Outside("Garden", false); diningRoom.Exits = new Location[] { livingRoom, kitchen }; livingRoom.Exits = new Location[] { diningRoom }; kitchen.Exits = new Location[] { diningRoom }; frontYard.Exits = new Location[] { backYard, garden }; backYard.Exits = new Location[] { frontYard, garden }; garden.Exits = new Location[] { backYard, frontYard }; livingRoom.DoorLocation = frontYard; frontYard.DoorLocation = livingRoom; kitchen.DoorLocation = backYard; backYard.DoorLocation = kitchen; } The form uses these reference variables to keep track of each of the rooms in the house. This is how the form keeps track of which room is being displayed. The form's constructor creates the objects and then uses the MoveToANewLocation method. When the form creates the objects, first it needs to instantiate the classes and pass the right information to each one's constructor. Here's where the Exits[] array for each instance is populated. We need to wait to do this until after all the instances are created, because otherwise we wouldn't have anything to put into each array! For the IHasExteriorDoor objects, we need to set their door locations. Here's where we pass the door description to the OutsideWithDoor constructors. We made Exits a public string array field in the Location class. This is not a great example of encapsulation! Another object could easily modify the Exits array. In the next chapter, you'll learn about a better way to expose a sequence of strings or other objects.
```

<figure id="fig-07-060" data-figs="7.60">
  <img src="/figs-vi/ch07/fig-07-060.jpg" alt="Fig. 7.60" />
  <figcaption><strong>Fig. 7.60</strong> Figure from Chapter 7: Interfaces and abstract classes — (continued)<br><strong>Hình 7.60</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — (tiếp theo)</figcaption>
</figure>

<figure id="fig-07-061" data-figs="7.61">
  <img src="/figs-vi/ch07/fig-07-061.jpg" alt="Fig. 7.61" />
  <figcaption><strong>Fig. 7.61</strong> Figure from Chapter 7: Interfaces and abstract classes — (continued)<br><strong>Hình 7.61</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — (tiếp theo)</figcaption>
</figure>

<Parallel>
<template #en>

Here's the biggest challenge we've given you so far. Read the instructions carefully! It's not cheating to peek at the solution.

Time for hide and seek! Build on your original house program to add more rooms, hiding places, and an opponent who hides from you.

</template>
<template #vi>

Đây là thử thách lớn nhất từ trước tới nay. Đọc kỹ hướng dẫn! Lén xem đáp án không phải gian lận.

Đến lúc trốn tìm! Mở rộng chương trình nhà ban đầu thêm phòng, chỗ trốn và một đối thủ trốn khỏi bạn.

</template>
</Parallel>

<h2><span class="hh-en">Add an IHidingPlace interface. 1</span> <span class="hh-vi">Thêm giao diện IHidingPlace. 1</span></h2>

<Parallel>
<template #en>

Create a new project, and use the IDE's Add Existing Item feature to add the classes from the first part of the exercise.

We don't need to do anything fancy here. Any Location subclass that implements IHidingPlace has a place for the opponent to hide. It just needs a string to store the name of the hiding place ("in the closet", "under the bed", etc.). Give it a get accessor, but no set accessor-we'll set this in the constructor, since once a room has a hiding place we won't ever need to change it.

- Add classes that implement IHidingPlace. 2

You'll need two more classes: OutsideWithHidingPlace (which inherits from Outside) and RoomWithHidingPlace (which inherits from Room).

Also, let's make any room with a door have a hiding place, so it'll have to inherit from RoomWithHidingPlace instead of Room.

</template>
<template #vi>

Tạo dự án mới, dùng Add Existing Item của IDE thêm các lớp từ phần một.

Không cần cầu kỳ. Bất kỳ lớp con Location nào triển khai IHidingPlace đều có chỗ cho đối thủ trốn. Chỉ cần một chuỗi lưu tên chỗ trốn ("in the closet", "under the bed"...). Cho get, không set — đặt trong hàm khởi tạo, vì một phòng có chỗ trốn rồi thì không đổi nữa.

- Thêm lớp triển khai IHidingPlace. 2

Cần hai lớp nữa: OutsideWithHidingPlace (kế thừa Outside) và RoomWithHidingPlace (kế thừa Room).

Cũng cho mọi phòng có cửa đều có chỗ trốn, nên kế thừa RoomWithHidingPlace thay vì Room.

</template>
</Parallel>

<h2><span class="hh-en">Add a class for your opponent. 3</span> <span class="hh-vi">Thêm lớp cho đối thủ. 3</span></h2>

<Parallel>
<template #en>

So every room with an exterior door will also have a hiding place: the kitchen has a cabinet, and the living room has a closet.

The Opponent object will find a random hiding place in the house, and it's your job to find him.

- ≥ ≥ He'll need a private Location field (myLocation) so he can keep track of where he is, and a private Random field (random) to use when he moves to a random hiding place.
- ≥ ≥ The constructor takes the starting location and sets myLocation to it, and sets random to a new instance of Random. He starts in the front yard (that'll be passed in by the form), and moves from hiding place to hiding place randomly. He moves 10 times when the game starts. When he encounters an exterior door, he flips a coin to figure out whether or not to go through it.

</template>
<template #vi>

Vậy mọi phòng có cửa ngoài đều có chỗ trốn: bếp có tủ, phòng khách có tủ quần áo.

Đối tượng Opponent tìm chỗ trốn ngẫu nhiên trong nhà, và nhiệm vụ của bạn là tìm ra anh.

- ≥ ≥ Cần trường Location private (myLocation) để biết vị trí, và trường Random private (random) khi chuyển ngẫu nhiên.
- ≥ ≥ Hàm khởi tạo nhận vị trí ban đầu gán myLocation, đặt random thành instance Random mới. Bắt đầu ở sân trước (biểu mẫu truyền vào), chuyển ngẫu nhiên chỗ trốn này sang chỗ khác. Di chuyển 10 lần lúc bắt đầu. Gặp cửa ngoài thì tung đồng xu quyết định đi qua không.

</template>
</Parallel>

<Parallel>
<template #en>

- ≥ ≥ Add a Move() method that moves the opponent from his current location to a new location. First, if he's in a room with a door, then he flips a coin to decide whether or not to go through the door, so if random.Next(2) is equal to 1, he goes through it. Then he chooses one of the exits from his current location at random and goes through it. If that location doesn't have a hiding place, then he'll do it again-he'll choose a random exit from his current location and go there, and he'll keep doing it over and over until he finds a place to hide.
- ≥ ≥ Add a Check() method that takes a location as a parameter and returns true if he's hiding in that location, or false otherwise.
- Add more rooms to the house. 4

Update your CreateObjects() method to add more rooms:

</template>
<template #vi>

- ≥ ≥ Thêm Move() chuyển đối thủ từ vị trí hiện tại sang vị trí mới. Trước hết, nếu ở phòng có cửa thì tung đồng xu, nếu random.Next(2) == 1 thì đi qua. Rồi chọn ngẫu nhiên một lối ra từ vị trí hiện tại và đi. Nếu vị trí đó không có chỗ trốn, lặp lại cho tới khi tìm được chỗ.
- ≥ ≥ Thêm Check() nhận vị trí, trả true nếu anh đang trốn ở đó, ngược lại false.

- Thêm phòng cho ngôi nhà. 4

Cập nhật CreateObjects():

</template>
</Parallel>

<Parallel>
<template #en>

- ≥ ≥ Add stairs with a wooden bannister that connect the living room to the upstairs hallway, which has a picture of a dog and a closet to hide in.
- ≥ ≥ The upstairs hallway connects to three rooms: a master bedroom with a large bed, a second bedroom with a small bed, and a bathroom with a sink and a toilet. Someone could hide under the bed in either bedroom or in the shower.
- ≥ ≥ The front yard and back yard both connect to the driveway, where someone could hide in the garage. Also, someone could hide in the shed in the garden.

</template>
<template #vi>

- ≥ ≥ Thêm cầu thang với lan gỗ nối phòng khách với hành lang tầng trên, có tranh chó và tủ quần áo để trốn.
- ≥ ≥ Hành lang tầng trên nối ba phòng: phòng ngủ chính giường lớn, phòng ngủ hai giường nhỏ, và phòng tắm có bồn rửa, bồn cầu. Có thể trốn dưới giường phòng nào cũng được hoặc trong vòi tắm.
- ≥ ≥ Sân trước và sân sau đều nối vào lối xe, có thể trốn trong ga-ra. Cũng trốn được trong nhà kho vườn.

</template>
</Parallel>

<figure id="fig-07-062" data-figs="7.62">
  <img src="/figs-vi/ch07/fig-07-062.jpg" alt="Fig. 7.62" />
  <figcaption><strong>Fig. 7.62</strong> Figure from Chapter 7: Interfaces and abstract classes — Add a class for your opponent. 3<br><strong>Hình 7.62</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Thêm lớp cho đối thủ. 3</figcaption>
</figure>

<Parallel>
<template #en>

We didn't give you a class diagram this time, so you should grab a piece of paper and draw it yourself. That will help you understand the program you need to build.

</template>
<template #vi>

Lần này không đưa sơ đồ lớp, bạn hãy lấy giấy tự vẽ. Việc đó giúp hiểu chương trình cần xây.

</template>
</Parallel>

<h2><span class="hh-en">OK, it's time to update the form. 5</span> <span class="hh-vi">Được rồi, đến lúc cập nhật biểu mẫu. 5</span></h2>

<Parallel>
<template #en>

You'll need to add a few buttons to the form. And we'll get a little more intricate with making them visible or invisible, depending on the state of the game. The middle button's called check. You You use the top two buttons and the combo box exactly the same way as before, except that they're only visible while the game is running.

When the game first starts, the hide button is the only one displayed. When you click it, the form counts to 10 in the text box, and calls the opponent's Move() method 10 times. Then it makes this button invisible.

</template>
<template #vi>

Bạn thêm vài nút vào biểu mẫu. Ta tinh vi hơn trong bật/tắt tùy trạng thái game. Nút giữa tên check. / Hai nút trên cùng và ComboBox dùng y hệt trước, chỉ hiện khi game đang chạy.

Lúc mới bắt đầu chỉ hiện nút hide. Nhấn nó, biểu mẫu đếm tới 10 trong hộp văn bản và gọi Move() 10 lần. Rồi ẩn nút này.

</template>
</Parallel>

<figure id="fig-07-063" data-figs="7.63">
  <img src="/figs-vi/ch07/fig-07-063.jpg" alt="Fig. 7.63" />
  <figcaption><strong>Fig. 7.63</strong> Figure from Chapter 7: Interfaces and abstract classes — OK, it's time to update the form. 5<br><strong>Hình 7.63</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Được rồi, đến lúc cập nhật biểu mẫu. 5</figcaption>
</figure>

<Parallel>
<template #en>

- Make the buttons work. There are two new buttons to add to the form. 6

Flip back to Chapter 2 for a refresher on DoEvents() and Sleep()-they'll come in handy.

- ≥ ≥ The middle button checks the hiding place in the current room and is only visible when you're in a room with a place to hide using the opponent's Check() method. If you found him, then it resets the game.
- ≥ ≥ The bottom button is how you start the game. It counts to 10 by showing "1…", waiting 200 milliseconds, then showing "2…", then "3…", etc., in the text box. After each number, it tells the opponent to move by calling his Move() method. Then it shows, "Ready or not, here I come!" for half a second, and then the game starts.

</template>
<template #vi>

- Làm nút hoạt động. Thêm hai nút mới. 6

Lật lại Chương 2 ôn DoEvents() và Sleep() — sẽ có ích.

- ≥ ≥ Nút giữa kiểm tra chỗ trốn trong phòng hiện tại, chỉ hiện khi ở phòng có chỗ trốn, dùng Check(). Nếu tìm thấy thì đặt lại game.
- ≥ ≥ Nút dưới bắt đầu game: đếm tới 10 bằng hiện "1…", đợi 200 mili-giây, hiện "2…", "3…"… trong hộp văn bản. Sau mỗi số gọi Move(). Rồi hiện "Ready or not, here I come!" nửa giây, game bắt đầu.

</template>
</Parallel>

<Parallel>
<template #en>

- Add a method to redraw the form, and another one to reset the game. 7

Add a RedrawForm() method that puts the right text in the description text box, makes the buttons visible or invisible, and puts the correct label on the middle button. Then add a ResetGame() method that's run when you find your opponent. It resets the opponent object so that he starts in the front yard again-he'll hide when you click the "Hide!" button. It should leave the form with nothing but the text box and "Hide!" button visible. The text box should say where you found the opponent, and how many moves it took.

- Keep track of how many moves the player made. 8

</template>
<template #vi>

- Thêm phương thức vẽ lại biểu mẫu và đặt lại game. 7

RedrawForm() đặt đúng chữ vào description, bật/tắt nút, đặt nhãn nút giữa. ResetGame() chạy khi tìm thấy đối thủ, đưa anh về sân trước — sẽ trốn khi nhấn "Hide!". Chỉ để hộp văn bản và nút "Hide!" hiện, chữ báo chỗ tìm thấy và số lượt đã đi.

- Đếm số lượt người chơi. 8

</template>
</Parallel>

<Parallel>
<template #en>

Make sure the text box displays the number of times you checked a hiding place or moved between rooms. When you find the opponent, he should pop up a message box that says, "You found me in X moves!"

- Make it look right when you start the program. 9

</template>
<template #vi>

Đảm bảo hộp văn bản hiện số lần bạn kiểm tra chỗ trốn hoặc chuyển phòng. Khi tìm thấy, đối thủ bật hộp thông báo "You found me in X moves!"

- Làm giao diện đúng lúc khởi động. 9

</template>
</Parallel>

<Parallel>
<template #en>

When you first start the program, all you should see is an empty text box and the "Hide!" button. When you click the button, the fun begins!

don't need to set its Text property.

This is the button you'll use to check the room's hiding place. It's only visible if you're in a room that has a place to hide. When it's shown, the Text property is changed from "check" to the word "Check" followed by the name of the hiding place-so for a room with a hiding place under the bed, the button will say, "Check under the bed".

</template>
<template #vi>

Lúc mới mở chỉ thấy hộp văn bản rỗng và nút "Hide!". Nhấn nút là bắt đầu vui! / không cần đặt Text.

Đây là nút kiểm tra chỗ trốn của phòng, chỉ hiện khi phòng có chỗ trốn. Khi hiện, Text đổi từ "check" thành "Check" kèm tên chỗ — phòng có chỗ dưới giường sẽ hiện "Check under the bed".

</template>
</Parallel>

<figure id="fig-07-064" data-figs="7.64">
  <img src="/figs-vi/ch07/fig-07-064.jpg" alt="Fig. 7.64" />
  <figcaption><strong>Fig. 7.64</strong> Figure from Chapter 7: Interfaces and abstract classes — OK, it's time to update the form. 5<br><strong>Hình 7.64</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Được rồi, đến lúc cập nhật biểu mẫu. 5</figcaption>
</figure>

<figure id="fig-07-065" data-figs="7.65">
  <img src="/figs-vi/ch07/fig-07-065.jpg" alt="Fig. 7.65" />
  <figcaption><strong>Fig. 7.65</strong> Figure from Chapter 7: Interfaces and abstract classes — OK, it's time to update the form. 5<br><strong>Hình 7.65</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Được rồi, đến lúc cập nhật biểu mẫu. 5</figcaption>
</figure>

```
class OutsideWithHidingPlace : Outside, IHidingPlace { public OutsideWithHidingPlace(string name, bool hot, string hidingPlaceName) : base(name, hot) { HidingPlaceName = hidingPlaceName; } public string HidingPlaceName { get; private set; } public override string Description { get { return base.Description + " Someone could hide " + HidingPlaceName + "."; } } } class Opponent { private Random random; private Location myLocation; public Opponent(Location startingLocation) { myLocation = startingLocation; random = new Random(); } public void Move() { bool hidden = false; while (!hidden) { if (myLocation is IHasExteriorDoor) { IHasExteriorDoor locationWithDoor = myLocation as IHasExteriorDoor; if (random.Next(2) == 1) myLocation = locationWithDoor.DoorLocation; } int rand = random.Next(myLocation.Exits.Length); myLocation = myLocation.Exits[rand]; if (myLocation is IHidingPlace) hidden = true; } } public bool Check(Location locationToCheck) { if (locationToCheck != myLocation) return false; else return true; } } The Opponent class constructor takes a starting location. It creates a new instance of Random, which it uses to move randomly between rooms. The Move() method first checks if the current room has a door using the is keyword-if so, it has a 50% chance of going through it. Then it moves to a random location, and keeps moving until it finds a hiding place. The guts of the Move() method is this while loop. It keeps looping until the variable hidden is true-and it sets it to true when it finds a room with a hiding place. The Check() method just checks the opponent's location against the location that was passed to it using a Location reference. If they point to the same object, then he's been found! The OutsideWithHidingPlace class inherits from Outside and implements IHidingPlace just like RoomWithHidingPlace does. We're not done yet-flip the page!
```

<figure id="fig-07-066" data-figs="7.66">
  <img src="/figs-vi/ch07/fig-07-066.jpg" alt="Fig. 7.66" />
  <figcaption><strong>Fig. 7.66</strong> Figure from Chapter 7: Interfaces and abstract classes — OK, it's time to update the form. 5<br><strong>Hình 7.66</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Được rồi, đến lúc cập nhật biểu mẫu. 5</figcaption>
</figure>

```
private void CreateObjects() { livingRoom = new RoomWithDoor("Living Room", "an antique carpet", "inside the closet", "an oak door with a brass handle"); diningRoom = new RoomWithHidingPlace("Dining Room", "a crystal chandelier", "in the tall armoire"); kitchen = new RoomWithDoor("Kitchen", "stainless steel appliances", "in the cabinet", "a screen door"); stairs = new Room("Stairs", "a wooden bannister"); hallway = new RoomWithHidingPlace("Upstairs Hallway", "a picture of a dog", "in the closet"); bathroom = new RoomWithHidingPlace("Bathroom", "a sink and a toilet", "in the shower"); masterBedroom = new RoomWithHidingPlace("Master Bedroom", "a large bed", "under the bed"); secondBedroom = new RoomWithHidingPlace("Second Bedroom", "a small bed", "under the bed"); frontYard = new OutsideWithDoor("Front Yard", false, "a heavy-looking oak door"); backYard = new OutsideWithDoor("Back Yard", true, "a screen door"); garden = new OutsideWithHidingPlace("Garden", false, "inside the shed"); driveway = new OutsideWithHidingPlace("Driveway", true, "in the garage"); diningRoom.Exits = new Location[] { livingRoom, kitchen }; livingRoom.Exits = new Location[] { diningRoom, stairs }; kitchen.Exits = new Location[] { diningRoom }; stairs.Exits = new Location[] { livingRoom, hallway }; hallway.Exits = new Location[] { stairs, bathroom, masterBedroom, secondBedroom }; bathroom.Exits = new Location[] { hallway }; masterBedroom.Exits = new Location[] { hallway }; secondBedroom.Exits = new Location[] { hallway }; frontYard.Exits = new Location[] { backYard, garden, driveway }; backYard.Exits = new Location[] { frontYard, garden, driveway }; garden.Exits = new Location[] { backYard, frontYard }; driveway.Exits = new Location[] { backYard, frontYard }; livingRoom.DoorLocation = frontYard; frontYard.DoorLocation = livingRoom; kitchen.DoorLocation = backYard; backYard.DoorLocation = kitchen; } The new CreateObjects() method creates all the objects to build the house. It's a lot like the old one, but it has a whole lot more places to go. Wow-you could add an entire wing onto the house just by adding a couple of lines! That's why well-encapsulated classes and objects are really useful. We're still not done-flip the page!
```

<figure id="fig-07-067" data-figs="7.67">
  <img src="/figs-vi/ch07/fig-07-067.jpg" alt="Fig. 7.67" />
  <figcaption><strong>Fig. 7.67</strong> Figure from Chapter 7: Interfaces and abstract classes — OK, it's time to update the form. 5<br><strong>Hình 7.67</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Được rồi, đến lúc cập nhật biểu mẫu. 5</figcaption>
</figure>

<h2><span class="hh-en">Across</span> <span class="hh-vi">Ngang</span></h2>

<Parallel>
<template #en>

3

1

</template>
<template #vi>

3

1

</template>
</Parallel>

<figure id="fig-07-068" data-figs="7.68">
  <img src="/figs-vi/ch07/fig-07-068.jpg" alt="Fig. 7.68" />
  <figcaption><strong>Fig. 7.68</strong> Figure from Chapter 7: Interfaces and abstract classes — Across<br><strong>Hình 7.68</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Ngang</figcaption>
</figure>

<h2><span class="hh-en">OOPcross</span> <span class="hh-vi">OOPcross</span></h2>

<Parallel>
<template #en>

4 5 Across 3. What an abstract method doesn't have 3. What an abstract method doesn't have 4. C# doesn't allow \_\_\_\_\_\_\_\_\_\_\_\_\_ inheritance 4. C# doesn't allow \_\_\_\_\_\_\_\_\_\_\_\_\_ inheritance 6. When you subclass to a method that expects its base class, you're using this OOP principle 8. The OOP principle where you hide private data and only pass a 6. When you subclass to a method that expects its base class, you're using this OOP principle pass a 2. expose those methods and fields that other classes need access to 10. One of the four principles of OOP that you implement using the colon operator 8. The OOP principle where you hide private data and only expose those methods and fields that other classes need access to 14. Every method in an interface is automatically \_\_\_\_\_\_\_\_\_\_\_ 15. If your class implements an interface that \_\_\_\_\_\_\_\_\_\_ 10. One of the four principles of OOP that you implement using the colon operator

</template>
<template #vi>

4 5 Ngang 3. Thứ phương thức trừu tượng không có 3. Thứ phương thức trừu tượng không có 4. C# không cho _____________ inheritance 4. C# không cho _____________ inheritance 6. Khi truyền lớp con vào phương thức mong lớp cơ sở, bạn dùng nguyên lý OOP này 8. Nguyên lý OOP giấu dữ liệu private, chỉ lộ phương thức và 6. Khi truyền lớp con vào phương thức mong lớp cơ sở, bạn dùng nguyên lý OOP này pass a 2. expose those methods and fields that other classes need access to 10. Một trong bốn nguyên lý OOP triển khai bằng dấu hai chấm 8. Nguyên lý OOP giấu dữ liệu private và chỉ lộ phương thức, field mà lớp khác cần truy cập 14. Mọi phương thức trong giao diện tự động ___________ 15. Nếu lớp triển khai giao diện __________ 10. Một trong bốn nguyên lý OOP triển khai bằng dấu hai chấm

</template>
</Parallel>

<Parallel>
<template #en>

4. from another interface, then you need to implement all of its 14. Every method in an interface is automatically \_\_\_\_\_\_\_\_\_\_\_ 5. members, too 17. An access modifier that's not valid for anything inside an interface 18. Object \_\_\_\_\_\_\_\_\_\_ Programming means creating programs 15. If your class implements an interface that \_\_\_\_\_\_\_\_\_\_ from another interface, then you need to implement all of its members, too 6. that combine your data and code together into classes and objects 17. An access modifier that's not valid for anything inside an interface 18. Object \_\_\_\_\_\_\_\_\_\_ Programming means creating programs that combine your data and code together into classes and objects 6

</template>
<template #vi>

4. từ giao diện khác thì cũng phải triển khai mọi 14. Mọi phương thức trong giao diện tự động ___________ 5. thành viên của nó 17. Công cụ sửa truy cập không hợp lệ cho bất cứ thứ gì trong giao diện 18. Object __________ Programming nghĩa là tạo chương trình 15. Nếu lớp triển khai giao diện __________ từ giao diện khác, cũng phải triển khai mọi thành viên 6. kết hợp dữ liệu và code thành lớp và đối tượng 17. Công cụ sửa truy cập không hợp lệ cho bất cứ thứ gì trong giao diện 18. Object __________ Programming nghĩa là tạo chương trình kết hợp dữ liệu và code thành lớp và đối tượng 6

</template>
</Parallel>

<figure id="fig-07-069" data-figs="7.69">
  <img src="/figs-vi/ch07/fig-07-069.jpg" alt="Fig. 7.69" />
  <figcaption><strong>Fig. 7.69</strong> Figure from Chapter 7: Interfaces and abstract classes — OOPcross<br><strong>Hình 7.69</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — OOPcross</figcaption>
</figure>

<h2><span class="hh-en">Down Down</span> <span class="hh-vi">Dọc Dọc</span></h2>

<Parallel>
<template #en>

1. When you move common methods from specific classes to a more general class that they all inherit from, you're using this OOP principle 2. If a class that implements an interface doesn't implement all 1. When you move common methods from specific classes to a more general class that they all inherit from, you're using this OOP principle 2. of its methods, getters, and setters, then the project won't \_\_\_\_\_\_\_\_\_\_\_ 2. If a class that implements an interface doesn't implement all of its methods, getters, and setters, then the project won't 5. Everything in an interface is automatically \_\_\_\_\_\_\_\_\_\_\_ 7. An abstract class can include both abstract and \_\_\_\_\_\_\_\_\_\_\_\_ methods 5. Everything in an interface is automatically \_\_\_\_\_\_\_\_\_\_\_ \_\_\_\_\_\_\_\_\_\_\_ 9. You can't \_\_\_\_\_\_\_\_\_\_\_\_ an abstract class 7. An abstract class can include both abstract and 11. A class that implements this must include all of the methods,

</template>
<template #vi>

1. Khi chuyển phương thức chung từ lớp cụ thể lên lớp tổng quát hơn mà tất cả kế thừa, bạn dùng nguyên lý OOP này 2. Nếu lớp triển khai giao diện không triển khai hết 1. Khi chuyển phương thức chung từ lớp cụ thể lên lớp tổng quát hơn mà tất cả kế thừa, bạn dùng nguyên lý OOP này 2. phương thức, getter, setter, dự án sẽ không ___________ 2. Nếu lớp triển khai giao diện không triển khai hết methods, getters, setters, dự án sẽ không 5. Mọi thứ trong giao diện tự động ___________ 7. Lớp trừu tượng có cả phương thức trừu tượng và ____________ 5. Mọi thứ trong giao diện tự động ___________ ___________ 9. Không thể ____________ một lớp trừu tượng 7. Lớp trừu tượng có cả phương thức trừu tượng và

</template>
</Parallel>

<Parallel>
<template #en>

\_\_\_\_\_\_\_\_\_\_\_\_ methods

- getters, and setters that it defines 9. You can't \_\_\_\_\_\_\_\_\_\_\_\_ an abstract class

12. What you do with an interface 13. The is keyword returns true if an \_\_\_\_\_\_\_\_\_\_ implements an interface 11. A class that implements this must include all of the methods, getters, and setters that it defines 16. An interface can't technically include a \_\_\_\_\_\_\_\_\_\_, but it 12. What you do with an interface

- can define getters and setters that look just like one from the outside 13. The is keyword returns true if an \_\_\_\_\_\_\_\_\_\_ implements an interface

16. An interface can't technically include a \_\_\_\_\_\_\_\_\_\_, but it can define getters and setters that look just like one from the outside 7

</template>
<template #vi>

____________ methods / - getters, setters mà nó định nghĩa 9. Không thể ____________ một lớp trừu tượng / 12. Bạn làm gì với giao diện 13. Từ khóa is trả true nếu một __________ triển khai giao diện 11. Lớp triển khai cái này phải có mọi phương thức, / - getter, setter mà nó định nghĩa 12. Bạn làm gì với giao diện / - 13. Từ khóa is trả true nếu một __________ triển khai giao diện / 16. Về mặt kỹ thuật giao diện không chứa __________, nhưng / - định nghĩa được getter, setter nhìn từ ngoài giống hệt 13. Từ khóa is trả true nếu một __________ triển khai giao diện / 16. Về mặt kỹ thuật giao diện không chứa __________, nhưng định nghĩa được getter, setter nhìn từ ngoài giống hệt 7

</template>
</Parallel>

<h2><span class="hh-en">Pool Puzzle Solution from page 329</span> <span class="hh-vi">Đáp án Câu đố hồ bơi từ trang 329</span></h2>

<Parallel>
<template #en>

Your job is to take code snippets from the pool and place them into the blank lines in the code and output. You may use the same snippet more than once, and you won't need to use all the snippets. Your goal is to make a set of classes that will compile and run and produce the output listed.

Here's where the Acts class calls the constructor in Picasso, which it inherits from. It passes "Acts" property.

Properties can appear anywhere in the class! It's easier to read your code if they're at the top, but it's perfectly valid to have the face property at the bottom of the Picasso class.

</template>
<template #vi>

Nhiệm vụ lấy mảnh code từ "hồ" đặt vào dòng trống trong code và kết quả. Có thể dùng cùng một mảnh nhiều lần, không cần dùng hết. Mục tiêu tạo tập lớp biên dịch, chạy được và cho kết quả liệt kê.

Đây là chỗ lớp Acts gọi hàm khởi tạo trong Picasso mà nó kế thừa, truyền "Acts" property.

Property có thể nằm bất cứ đâu trong lớp! Đặt trên đầu dễ đọc hơn, nhưng để face ở cuối lớp Picasso vẫn hoàn toàn hợp lệ.

</template>
</Parallel>

<figure id="fig-07-070" data-figs="7.70">
  <img src="/figs-vi/ch07/fig-07-070.jpg" alt="Fig. 7.70" />
  <figcaption><strong>Fig. 7.70</strong> Figure from Chapter 7: Interfaces and abstract classes — Pool Puzzle Solution from page 329<br><strong>Hình 7.70</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Đáp án Câu đố hồ bơi từ trang 329</figcaption>
</figure>

```
interface Nose { int Ear() ; string Face { get; } } abstract class Picasso : Nose { public virtual int Ear() { return 7; } public Picasso(string face) { this.face = face; } public virtual string Face { get { return face ; } } string face; } class Clowns : Picasso { public Clowns() : base("Clowns") { } }
```

<figure id="fig-07-071" data-figs="7.71">
  <img src="/figs-vi/ch07/fig-07-071.jpg" alt="Fig. 7.71" />
  <figcaption><strong>Fig. 7.71</strong> Figure from Chapter 7: Interfaces and abstract classes — Pool Puzzle Solution from page 329<br><strong>Hình 7.71</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Đáp án Câu đố hồ bơi từ trang 329</figcaption>
</figure>

```
class Acts : Picasso { public Acts() : base("Acts") { } public override int Ear() { return 5; } } class Of76 : Clowns { public override string Face { get { return "Of76"; } } public static void Main(string[] args) { string result = ""; Nose[] i = new Nose[3]; i[0] = new Acts(); i[1] = new Clowns(); i[2] = new Of76(); for (int x = 0; x < 3; x++) { result += ( i[x].Ear() + " " + i[x].Face ) + "\n"; } Console.WriteLine(result); Console.ReadKey(); } into the constructor, which gets stored in the face
```

```
} Face is a get accessor that returns the value of the face property. Both of them are defined in Picasso and inherited into the subclasses.
```

<Parallel>
<template #en>

Across 3. What an abstract method doesn't have [BODY]

4. C# doesn't allow \_\_\_\_\_\_\_\_\_\_\_\_\_ inheritance. [MULTIPLE]

6. When you use a pass subclass to a method that expects its base class, you're using this OOP principle. [POLYMORPHISM]

8. The OOP principle where you hide private data and only expose those methods and fields that other classes need access to. [ENCAPSULATION]

10. One of the four principles of OOP that you implement using the colon operator [INHERITANCE]

14. Every method in an interface is automatically \_\_\_\_\_\_\_\_\_\_\_.

</template>
<template #vi>

Ngang 3. Phương thức trừu tượng không có [BODY]

4. C# không cho _____________ inheritance. [MULTIPLE]

6. Khi truyền lớp con vào phương thức mong lớp cơ sở, bạn dùng nguyên lý OOP này. [POLYMORPHISM]

8. Nguyên lý OOP giấu dữ liệu private, chỉ lộ phương thức và field mà lớp khác cần. [ENCAPSULATION]

10. Một trong bốn nguyên lý OOP triển khai bằng dấu hai chấm [INHERITANCE]

14. Mọi phương thức trong giao diện tự động ___________.

</template>
</Parallel>

<figure id="fig-07-072" data-figs="7.72">
  <img src="/figs-vi/ch07/fig-07-072.jpg" alt="Fig. 7.72" />
  <figcaption><strong>Fig. 7.72</strong> Figure from Chapter 7: Interfaces and abstract classes — Pool Puzzle Solution from page 329<br><strong>Hình 7.72</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Đáp án Câu đố hồ bơi từ trang 329</figcaption>
</figure>

<figure id="fig-07-073" data-figs="7.73">
  <img src="/figs-vi/ch07/fig-07-073.jpg" alt="Fig. 7.73" />
  <figcaption><strong>Fig. 7.73</strong> Figure from Chapter 7: Interfaces and abstract classes — Pool Puzzle Solution from page 329<br><strong>Hình 7.73</strong> Hình từ Chương 7: Giao diện và Lớp trừu tượng — Đáp án Câu đố hồ bơi từ trang 329</figcaption>
</figure>

<Parallel>
<template #en>

Down 1. When you move common methods from specific classes to more a general class that they all inherit from, you're using this OOP principle. [ABSTRACTION]

2. If a class that implements an interface doesn't implement all of its methods, getters and setters, then the project won't \_\_\_\_\_\_\_\_\_\_\_. [COMPILE]

5. Everything in an interface is automatically [PUBLIC]

7. An abstract class can include both abstract and \_\_\_\_\_\_\_\_\_\_\_\_ methods. [CONCRETE]

9. You can't \_\_\_\_\_\_\_\_\_\_\_\_ an abstract class. [INSTANTIATE]

</template>
<template #vi>

Dọc 1. Khi chuyển phương thức chung từ lớp cụ thể lên lớp tổng quát hơn mà tất cả kế thừa, bạn dùng nguyên lý OOP này. [ABSTRACTION]

2. Nếu lớp triển khai giao diện không triển khai hết phương thức, getter, setter, dự án sẽ không ___________. [COMPILE]

5. Mọi thứ trong giao diện tự động [PUBLIC]

7. Lớp trừu tượng có cả phương thức trừu tượng và ____________ methods. [CONCRETE]

9. Không thể ____________ một lớp trừu tượng. [INSTANTIATE]

</template>
</Parallel>
