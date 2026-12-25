---
title: "Chapter 8: Enums and collections"
description: "Chương 8: Kiểu liệt kê và Tập hợp"
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 7: Giao diện và Lớp trừu tượng</span><span class=\"nav-en\">Chapter 7: Interfaces and abstract classes</span></span>"
  link: "/ch07/interfaces-and-abstract-classes"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 9: Đọc và Ghi tệp</span><span class=\"nav-en\">Chapter 9: Reading and writing files</span></span>"
  link: "/ch09/reading-and-writing-files"
---

<h1><span class="hh-en">Chapter 8: Enums and collections</span> <span class="hh-vi">Chương 8: Kiểu liệt kê và Tập hợp</span></h1>

<h2><span class="hh-en">Storing lots of data</span> <span class="hh-vi">Lưu trữ lượng lớn dữ liệu</span></h2>

<Parallel>
<template #en>

Finally, a way to organize my Boyfriend objects!

</template>
<template #vi>

Cuối cùng cũng có cách sắp xếp mấy đối tượng Boyfriend của tôi!

</template>
</Parallel>

<figure id="fig-08-001" data-figs="8.1">
  <img src="/figs-vi/ch08/fig-08-001.jpg" alt="Fig. 8.1" />
  <figcaption><strong>Fig. 8.1</strong> Figure from Chapter 8: Enums and collections — Storing lots of data<br><strong>Hình 8.1</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Lưu trữ lượng lớn dữ liệu</figcaption>
</figure>

<h2><span class="hh-en">When it rains, it pours.</span> <span class="hh-vi">Trời mưa thì mưa to.</span></h2>

<Parallel>
<template #en>

In the real world, you don't get to handle your data in tiny little bits and pieces. No, your data's going to come at you in loads, piles, and bunches. You'll need some pretty powerful tools to organize all of it, and that's where collections come in. They let you store, sort, and manage all the data that your programs need to pore through. That way, you can think about writing programs to work with your data, and let the collections worry about keeping track of it for you.

</template>
<template #vi>

Trong đời thực, bạn không được xử lý dữ liệu từng mảnh nhỏ lẻ tẻ. Không, dữ liệu cứ ào ào tới từng đống, từng chồng. Bạn cần công cụ khá mạnh để sắp xếp hết, và đó là lúc tập hợp (collection) vào cuộc. Chúng cho phép lưu, sắp xếp và quản lý mọi dữ liệu chương trình cần duyệt qua. Nhờ vậy bạn tập trung viết chương trình xử lý dữ liệu, còn tập hợp lo việc theo dõi giúp bạn.

</template>
</Parallel>

<h2><span class="hh-en">Strings don't always work for storing categories of data</span> <span class="hh-vi">Chuỗi không phải lúc nào cũng hợp để lưu danh mục dữ liệu</span></h2>

<Parallel>
<template #en>

Suppose you have several worker bees, all represented by Worker classes. How would you write a constructor that took a job as a parameter? If you use a string for the job name, you might end up with code that looks like this:

Our bee management software kept track of each worker's job using a string like "Sting Patrol" or "Nectar Collector".

Our code would allow these values to be passed in a constructor even though the program only supports Sting Patrol, Nectar Collector, and other jobs that a bee does.

Worker buzz = new Worker("Attorney General"); Worker clover = new Worker("Dog Walker"); Worker gladys = new Worker("Newscaster");

This code compiles, no problem. But these jobs don't make any sense for a bee. The Worker class really shouldn't allow these types as valid data.

</template>
<template #vi>

Giả sử có vài ong thợ, đều biểu diễn bằng lớp Worker. Bạn viết hàm khởi tạo nhận công việc làm tham số thế nào? Nếu dùng string cho tên công việc, code có thể thành thế này:

Phần mềm quản lý ong dùng chuỗi như "Sting Patrol" hay "Nectar Collector" để theo dõi việc của từng con.

Code cho phép truyền mấy giá trị ấy dù chương trình chỉ hỗ trợ Sting Patrol, Nectar Collector và các việc ong làm.

Worker buzz = new Worker("Attorney General"); Worker clover = new Worker("Dog Walker"); Worker gladys = new Worker("Newscaster");

Code biên dịch không vấn đề. Nhưng mấy công việc này vô nghĩa với một con ong. Lớp Worker thật sự không nên cho những kiểu đó làm dữ liệu hợp lệ.

</template>
</Parallel>

<Parallel>
<template #en>

You could probably add code to the Worker constructor to check each string and make sure it's a valid bee job. However, if you add new jobs that bees can do, you've got to change this code and recompile the Worker class. That's a pretty short-sighted solution. What if you have other classes that need to check for the types of worker bees they can be? Now you've got to duplicate code, and that's a bad path to go down.

What we need is a way to say, "Hey, there are only certain values that are allowed here." We need to enumerate the values that are OK to use.

</template>
<template #vi>

Bạn có thể thêm code vào hàm khởi tạo Worker kiểm tra từng chuỗi cho đúng việc ong. Nhưng khi thêm việc mới, bạn lại phải sửa code và biên dịch lại Worker. Đó là lời giải thiếu tầm nhìn. Nếu lớp khác cũng cần kiểm tra loại ong thợ thì sao? Lại phải lặp code, và đó là con đường tệ.

Ta cần cách nói: "Này, ở đây chỉ cho phép một số giá trị nhất định." Ta cần liệt kê (enumerate) các giá trị được phép.

</template>
</Parallel>

<figure id="fig-08-002" data-figs="8.2">
  <img src="/figs-vi/ch08/fig-08-002.jpg" alt="Fig. 8.2" />
  <figcaption><strong>Fig. 8.2</strong> Figure from Chapter 8: Enums and collections — Strings don't always work for storing categories of data<br><strong>Hình 8.2</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Chuỗi không phải lúc nào cũng hợp để lưu danh mục dữ liệu</figcaption>
</figure>

<h2><span class="hh-en">Enums let you work with a set</span> <span class="hh-vi">Enum cho phép bạn làm việc với một tập hợp</span></h2>

<Parallel>
<template #en>

'AttorneyGeneral' X

</template>
<template #vi>

'AttorneyGeneral' X

</template>
</Parallel>

```
of valid values An enum is a data type that only allows certain values for that piece of data. So we could define an enum called Job, and define the allowed jobs: enum Job { NectarCollector, StingPatrol, HiveMaintenance, BabyBeeTutoring, EggCare, HoneyManufacturing, } private void button1_Click(object sender EventArgs e) { Worker buzz = new Worker(Job.AttorneyGeneral); } This is the name of the enum. 'Job' does not contain a definition for Each of these is a valid job. Any can be used as a Jobs value. Separate each value with a comma, and end the whole thing with a curly brace. Now, you can reference these with types like this: Worker nanny = new Worker(Job.EggCare); This is the name of the enum. Finally, the value you want from the enum. But you can't just make up a new value for the enum! If you do, the program won't compile. We've changed the Worker constructor to accept Worker.Jobs as its parameter type. Here's the error you get from the compiler. The last enumerator doesn't have to end with a comma, but using one makes it easier to rearrange them using cut and paste. The stuff inside the brackets is called the enumerator list, and each item is an enumerator. The whole thing together is called an enumeration. But most people just call them enums.
```

<h2><span class="hh-en">Enums let you represent numbers with names</span> <span class="hh-vi">Enum cho phép biểu diễn số bằng tên</span></h2>

<Parallel>
<template #en>

Sometimes it's easier to work with numbers if you have names for them. You can assign numbers to the values in an enum and use the names to refer to them. That way, you don't have a bunch of unexplained numbers floating around in your code. Here's an enum to keep track of the scores for tricks at a dog competition:

You can cast an int to an enum, and you can cast an (int-based) enum You can cast the enum as a number and do calculations with it, or you can use the ToString() method to treat the name as a string. If you don't assign any number to a name, the items in the list will be given values by default. The first item will be assigned a 0 value, the second a 1, etc. But what happens if you want to use really big numbers for one of the enumerators? The default type for the numbers in an enum is int, so you'll need to specify the type you need using the : operator, like this: enum TrickScore : long { Sit = 7, Beg = 2500000000025 } enum TrickScore { Sit = 7, Beg = 25, RollOver = 50, Fetch = 10, ComeHere = 5, Speak = 30, } int value = (int)TrickScore.Fetch * 3; MessageBox.Show(value.ToString()); TrickScore score = (TrickScore)value; MessageBox.Show(score.ToString()); These don't have to be in any particular order, and you can give multiple names to the same number. The (int) cast tells the compiler to turn this into the number it represents. So since TrickScore.Fetch has a value of 10, (int)TrickScore.Fetch turns it into the int value 10. You can cast an int back to a TrickScore. Since value is equal to 30, score gets set to TrickScore.Speak. So when you call score.ToString(), it returns "Speak". Supply a name, then "=", then the number that name stands in for. Since Fetch has a value of 10, this statement sets the value to 30. This tells the compiler to treat values in the TrickScore enum as longs, not ints. back to an int. Here's an excerpt from a method that uses the TrickScore enum by casting it to and from an int. Some enums use a different type, like byte or long-like the one at the bottom of this page-and you can cast those back to their type. If you tried to compile this code without specifying long as the type, you'd get this message: Cannot implicitly convert type 'long' to 'int'.

</template>
<template #vi>

Đôi khi làm việc với số dễ hơn nếu có tên gọi cho chúng. Bạn gán số cho các giá trị trong enum và dùng tên để tham chiếu. Nhờ vậy không có đống số vô nghĩa trôi nổi trong code. Đây là enum lưu điểm các màn biểu diễn ở cuộc thi chó:

Bạn ép int sang enum, ép enum (gốc int) về int, ép enum thành số để tính, hoặc dùng ToString() coi tên là chuỗi. Nếu không gán số, các mục tự nhận giá trị mặc định: mục đầu 0, thứ hai 1, v.v. Nhưng muốn dùng số rất lớn thì sao? Kiểu mặc định của enum là int, nên phải chỉ định kiểu bằng toán tử :, như: enum TrickScore : long { Sit = 7, Beg = 2500000000025 } enum TrickScore { Sit = 7, Beg = 25, RollOver = 50, Fetch = 10, ComeHere = 5, Speak = 30, } int value = (int)TrickScore.Fetch * 3; MessageBox.Show(value.ToString()); TrickScore score = (TrickScore)value; MessageBox.Show(score.ToString()); Thứ tự không quan trọng, và nhiều tên có thể cùng một số. Ép (int) báo trình biên dịch đổi thành số tương ứng: Fetch = 10 nên (int)TrickScore.Fetch thành 10. Ép int ngược về TrickScore được: value = 30 nên score = TrickScore.Speak, gọi score.ToString() trả "Speak". Cung cấp tên, rồi "=", rồi số đại diện. Fetch = 10 nên lệnh đặt value = 30. Dòng này báo trình biên dịch coi giá trị enum là long chứ không int. Đây là đoạn phương thức dùng TrickScore, ép qua lại với int. Một số enum dùng kiểu khác, li...

</template>
</Parallel>

<figure id="fig-08-003" data-figs="8.3">
  <img src="/figs-vi/ch08/fig-08-003.jpg" alt="Fig. 8.3" />
  <figcaption><strong>Fig. 8.3</strong> Figure from Chapter 8: Enums and collections — Enums let you represent numbers with names<br><strong>Hình 8.3</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Enum cho phép biểu diễn số bằng tên</figcaption>
</figure>

<h2><span class="hh-en">Create a new project and add a Card class.</span> <span class="hh-vi">Tạo dự án mới và thêm lớp Card.</span></h2>

<Parallel>
<template #en>

You'll need two public properties: Suit (which will be Spades, Clubs, Diamonds, or Hearts) and Value (Ace, Two, Three…Ten, Jack, Queen, King). And you'll need a read-only property, Name (Ace of Spades, Five of Diamonds).

</template>
<template #vi>

Bạn cần hai thuộc tính public: Suit (Spades, Clubs, Diamonds hoặc Hearts) và Value (Ace, Two, Three…Ten, Jack, Queen, King). Cần thêm thuộc tính chỉ đọc Name (Ace of Spades, Five of Diamonds).

</template>
</Parallel>

<h2><span class="hh-en">Use two enums to define the suits and values. 2</span> <span class="hh-vi">Dùng hai enum để định nghĩa chất và điểm. 2</span></h2>

<Parallel>
<template #en>

Use what you've learned about enums to build a class that holds a playing card.

Suit Value Name Card Use the familiar Add→Class feature in the IDE to add them, replacing the word class with enum in the newly added files. Make sure that (int)Suits.Spades is equal to 0, followed by Clubs (equal to 1), Diamonds (2), and Hearts (3). Make the values equal to their face values: (int)Values.Ace should equal 1, Two should be 2, Three should be 3, etc. Jack should equal 11, Queen should be 12, and King should be 13.

</template>
<template #vi>

Dùng kiến thức enum để xây lớp chứa một lá bài. / Suit Value Name Card Dùng Add→Class trong IDE, rồi thay class bằng enum trong tệp mới. Đảm bảo (int)Suits.Spades = 0, Clubs = 1, Diamonds = 2, Hearts = 3. Đặt giá trị bằng số mặt: (int)Values.Ace = 1, Two = 2, Three = 3, v.v. Jack = 11, Queen = 12, King = 13.

</template>
</Parallel>

<h2><span class="hh-en">Add a property for the name of the card. 3</span> <span class="hh-vi">Thêm thuộc tính cho tên lá bài. 3</span></h2>

<Parallel>
<template #en>

Name should be a read-only property. The get accessor should return a string that describes the card. This code will run in a form that calls the Name property from the card class and displays it:

Card card = new Card(Suits.Spades, Values.Ace); string cardName = card.Name;

The value of cardName should be Ace of Spades.

To make this work, your Card class will need a constructor that takes two parameters.

</template>
<template #vi>

Name là thuộc tính chỉ đọc. get trả chuỗi mô tả lá bài. Code chạy trong biểu mẫu gọi Name từ lớp Card và hiện:

Card card = new Card(Suits.Spades, Values.Ace); string cardName = card.Name;

cardName phải là Ace of Spades.

Để làm được, Card cần hàm khởi tạo nhận hai tham số.

</template>
</Parallel>

<h2><span class="hh-en">Add a form button that pops up the name of a random card.</span> <span class="hh-vi">Thêm nút hiện tên một lá bài ngẫu nhiên.</span></h2>

<Parallel>
<template #en>

You can get your program to create a card with a random suit and value by casting a random number between 0 and 3 as a Suits and another random number between 1 and 13 as a Values. To do this, you can take advantage of a feature of the built-in Random class that gives it three different ways to call its Next() method:

</template>
<template #vi>

Để tạo lá bài ngẫu nhiên, ép số ngẫu nhiên 0–3 sang Suits và 1–13 sang Values. Tận dụng lớp Random dựng sẵn có ba cách gọi Next():

</template>
</Parallel>

```
Random random = new Random(); int numberBetween0and3 = random.Next(4); int numberBetween1and13 = random.Next(1, 14); int anyRandomInteger = random.Next();
```

<Parallel>
<template #en>

This tells Random to return a value at least 1 but under 14.

When you've got more than one way to call a method, it's called overloading. More on that later....

</template>
<template #vi>

Dòng này bảo Random trả giá trị ≥ 1 và < 14.

Khi một phương thức có nhiều cách gọi, gọi là nạp chồng (overloading). Sẽ nói kỹ sau....

</template>
</Parallel>

<figure id="fig-08-004" data-figs="8.4">
  <img src="/figs-vi/ch08/fig-08-004.jpg" alt="Fig. 8.4" />
  <figcaption><strong>Fig. 8.4</strong> Figure from Chapter 8: Enums and collections — Add a form button that pops up the name of a random card.<br><strong>Hình 8.4</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Thêm nút hiện tên một lá bài ngẫu nhiên.</figcaption>
</figure>

<Parallel>
<template #en>

Q: Hold on a second. When I was typing in that code, I noticed that an IntelliSense window popped up that said something about "3 of 3" when I used that Random.Next() method. What was that about?

A: What you saw was a method that was overloaded. When a class has a method that you can call more than one way, it's called overloading. When you're using a class with an overloaded method, the IDE lets you know all of the options that you have. In this case, the Random class has three possible Next() methods. As soon as you type "random.Next(" into the code window, the IDE pops up its IntelliSense box that shows the parameters for the different overloaded methods. The up and down arrows next to the "3 of 3" let you scroll between them. That's really useful when you're dealing with a method that has dozens of overloaded definitions. So when you're doing it, make sure you choose the right overloaded Next() method! But don't worry too much now-we'll talk a lot about overloading later on in the chapter.

</template>
<template #vi>

Hỏi: Khoan, khi gõ code mình thấy cửa sổ IntelliSense hiện "3 of 3" khi dùng Random.Next(). Chuyện gì vậy?

Đ: Đó là phương thức bị nạp chồng. Khi lớp có phương thức gọi được nhiều cách, gọi là overloading. IDE cho bạn biết các lựa chọn. Ở đây Random có ba Next(). Vừa gõ "random.Next(" là IntelliSense hiện tham số của từng bản, mũi tên lên/xuống cạnh "3 of 3" để chuyển. Rất hữu ích với phương thức có hàng chục bản nạp chồng. Nhớ chọn đúng Next()! Đừng lo lắm giờ — chương này sẽ nói nhiều về overloading.

</template>
</Parallel>

<figure id="fig-08-005" data-figs="8.5">
  <img src="/figs-vi/ch08/fig-08-005.jpg" alt="Fig. 8.5" />
  <figcaption><strong>Fig. 8.5</strong> Figure from Chapter 8: Enums and collections — Add a form button that pops up the name of a random card.<br><strong>Hình 8.5</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Thêm nút hiện tên một lá bài ngẫu nhiên.</figcaption>
</figure>

<figure id="fig-08-006" data-figs="8.6">
  <img src="/figs-vi/ch08/fig-08-006.jpg" alt="Fig. 8.6" />
  <figcaption><strong>Fig. 8.6</strong> Figure from Chapter 8: Enums and collections — Add a form button that pops up the name of a random card.<br><strong>Hình 8.6</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Thêm nút hiện tên một lá bài ngẫu nhiên.</figcaption>
</figure>

<figure id="fig-08-007" data-figs="8.7">
  <img src="/figs-vi/ch08/fig-08-007.jpg" alt="Fig. 8.7" />
  <figcaption><strong>Fig. 8.7</strong> Figure from Chapter 8: Enums and collections — Add a form button that pops up the name of a random card.<br><strong>Hình 8.7</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Thêm nút hiện tên một lá bài ngẫu nhiên.</figcaption>
</figure>

<h2><span class="hh-en">We could use an array to create a deck of cards…</span> <span class="hh-vi">Ta có thể dùng mảng để tạo bộ bài…</span></h2>

<Parallel>
<template #en>

What if you want to create a class to represent a deck of cards? It would need a way to keep track of every card in the deck, and it'd need to know what order they were in. A Card array would do the trick-the top card in the deck would be at value 0, the next card at value 1, etc. Here's a starting point-a Deck that starts out with a full deck of 52 cards.

</template>
<template #vi>

Muốn tạo lớp biểu diễn bộ bài thì sao? Cần theo dõi từng lá và thứ tự. Mảng Card làm được: lá đầu ở chỉ số 0, lá kế 1, v.v. Đây là khởi đầu — Deck bắt đầu với đủ 52 lá.

</template>
</Parallel>

```
class Deck { private Card[] cards = { new Card(Suits.Spades, Values.Ace), new Card(Suits.Spades, Values.Two), new Card(Suits.Spades, Values.Three), // ... new Card(Suits.Diamonds, Values.Queen), new Card(Suits.Diamonds, Values.King), }; public void PrintCards() { for (int i = 0; i < cards.Length; i++) Console.WriteLine(cards[i].Name()); } }
```

<h2><span class="hh-en">…but what if you wanted to do more?</span> <span class="hh-vi">…nhưng nếu muốn làm thêm nhiều hơn thì sao?</span></h2>

<Parallel>
<template #en>

Think of everything you might need to do with a deck of cards, though. If you're playing a card game, you routinely need to change the order of the cards, and add and remove cards from the deck. You just can't do that with an array very easily.

</template>
<template #vi>

Nhưng nghĩ mọi việc có thể làm với bộ bài: chơi bài thì thường xuyên đổi thứ tự, thêm bớt lá. Mảng khó làm mấy chuyện đó lắm.

</template>
</Parallel>

<figure id="fig-08-008" data-figs="8.8">
  <img src="/figs-vi/ch08/fig-08-008.jpg" alt="Fig. 8.8" />
  <figcaption><strong>Fig. 8.8</strong> Figure from Chapter 8: Enums and collections — …but what if you wanted to do more?<br><strong>Hình 8.8</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — …nhưng nếu muốn làm thêm nhiều hơn thì sao?</figcaption>
</figure>

<Parallel>
<template #en>

How would you add a Shuffle() method to the Deck class that rearranges the cards in random order? What about a method to deal the first card off the top of the deck? How would you add a card to the deck?

This array declaration would continue all the way through the deck. It's just abbreviated here to save space.

</template>
<template #vi>

Thêm Shuffle() vào Deck để xáo ngẫu nhiên thế nào? Phương thức chia lá đầu từ đỉnh? Thêm lá vào bộ?

Khai báo mảng này tiếp tục hết bộ bài, chỉ viết tắt cho gọn.

</template>
</Parallel>

<h2><span class="hh-en">Arrays are hard to work with</span> <span class="hh-vi">Mảng khó làm việc cùng</span></h2>

<Parallel>
<template #en>

An array is fine for storing a fixed list of values or references. But once you need to move array elements around, or add more elements than the array can hold, things start to get a little sticky.

Every array has a length, and you need to know the length to work with it. You could use null references to keep some array elements empty:

</template>
<template #vi>

Mảng ổn để lưu danh sách giá trị hay tham chiếu cố định. Nhưng khi cần dời phần tử hay thêm quá sức chứa, mọi thứ bắt đầu rắc rối.

Mỗi mảng có độ dài, và bạn cần biết độ dài để làm việc. Có thể dùng tham chiếu null để trống ô:

</template>
</Parallel>

<figure id="fig-08-009" data-figs="8.9">
  <img src="/figs-vi/ch08/fig-08-009.jpg" alt="Fig. 8.9" />
  <figcaption><strong>Fig. 8.9</strong> Figure from Chapter 8: Enums and collections — Arrays are hard to work with<br><strong>Hình 8.9</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Mảng khó làm việc cùng</figcaption>
</figure>

<Parallel>
<template #en>

You'd need to keep track of how many cards are being held. So you'd need an int field, which we could call topCard, that would hold the index of the last card in the array. So our three-card array would have a Length of 7, but we'd set topCard equal to 3.

</template>
<template #vi>

Bạn theo dõi số lá đang có, nên cần trường int topCard giữ chỉ số lá cuối. Mảng ba lá có Length = 7, nhưng đặt topCard = 3.

</template>
</Parallel>

<figure id="fig-08-010" data-figs="8.10">
  <img src="/figs-vi/ch08/fig-08-010.jpg" alt="Fig. 8.10" />
  <figcaption><strong>Fig. 8.10</strong> Figure from Chapter 8: Enums and collections — Arrays are hard to work with<br><strong>Hình 8.10</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Mảng khó làm việc cùng</figcaption>
</figure>

<Parallel>
<template #en>

But now things get complicated. It's easy enough to add a Peek() method that just returns a reference to the top card-so you can peek at the top of the deck. But what if you want to add a card? If topCard is less than the array's Length, you can just put your card in the array at that index and add 1 to topCard. But if the array's full, you'll need to create a new, bigger array and copy the existing cards to it. Removing a card is easy enough-but after you subtract 1 from topCard, you'll need to make sure to set the removed card's array index back to null. And what if you need to remove a card from the middle of the list? If you remove card 4, you'll need to move card 5 back to replace it, and then move 6 back, then 7 back…wow, what a mess!

</template>
<template #vi>

Nhưng giờ phức tạp. Thêm Peek() trả tham chiếu lá đầu thì dễ. Còn thêm lá? Nếu topCard < Length, đặt vào chỉ số đó rồi tăng topCard lên 1. Nhưng mảng đầy thì tạo mảng mới lớn hơn và chép lá cũ sang. Xóa lá thì giảm topCard rồi đặt ô vừa xóa về null. Và nếu xóa lá ở giữa? Xóa lá 4 thì dời lá 5 lên, rồi 6, rồi 7… ôi, rối quá!

</template>
</Parallel>

<h2><span class="hh-en">Lists make it easy to store collections of…anything</span> <span class="hh-vi">List giúp lưu tập hợp…bất cứ thứ gì dễ dàng</span></h2>

<Parallel>
<template #en>

The .NET Framework has a bunch of collection classes that handle all of those nasty issues that come up when you add and remove array elements. The most common sort of collection is a List&lt;T&gt;. Once you create a List&lt;T&gt; object, it's easy to add an item, remove an item from any location in the list, peek at an item, and even move an item from one place in the list to another. Here's how a list works:

</template>
<template #vi>

.NET Framework có nhiều lớp tập hợp lo hết mấy vấn đề khó chịu khi thêm/xóa phần tử mảng. Phổ biến nhất là List&lt;T&gt;. Tạo List&lt;T&gt; xong, thêm, xóa ở bất kỳ vị trí, xem trước, hay dời phần tử đều dễ. Đây là cách list hoạt động:

</template>
</Parallel>

<h2><span class="hh-en">First you create a new instance of List&lt;T&gt;.</span> <span class="hh-vi">Trước hết tạo instance mới của List&lt;T&gt;.</span></h2>

<Parallel>
<template #en>

Every array has a type-you don't just have an array, you have an int array, a Card array, etc. Lists are the same way. You need to specify the type of object or value that the list will hold by putting it in angle brackets &lt;&gt; when you use the new keyword to create it.

List&lt;Card&gt; cards = new List&lt;Card&gt;(); object

</template>
<template #vi>

Mỗi mảng có kiểu — không chỉ là mảng, mà là mảng int, mảng Card... List cũng vậy. Bạn chỉ định kiểu bằng dấu ngoặc nhọn <> khi dùng new: / List&lt;Card&gt; cards = new List&lt;Card&gt;(); object

</template>
</Parallel>

<figure id="fig-08-011" data-figs="8.11">
  <img src="/figs-vi/ch08/fig-08-011.jpg" alt="Fig. 8.11" />
  <figcaption><strong>Fig. 8.11</strong> Figure from Chapter 8: Enums and collections — First you create a new instance of List&lt;T&gt;.<br><strong>Hình 8.11</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Trước hết tạo instance mới của List&lt;T&gt;.</figcaption>
</figure>

<Parallel>
<template #en>

List&lt;Ca We'll sometimes leave the &lt;T&gt; off because it can make the book a little hard to read. When you see List, think List&lt;T&gt;!

The &lt;T&gt; at the end of List&lt;T&gt; means it's generic.

The T gets replaced with a type-so List&lt;int&gt; just means a List of ints.You'll get plenty of practice with generics over the next few pages.

You specified &lt;Card&gt; when you created the list, so now this list only holds references to Card objects.

</template>
<template #vi>

List<Ca Đôi khi ta bỏ &lt;T&gt; cho dễ đọc. Thấy List thì hiểu là List&lt;T&gt;! / &lt;T&gt; ở cuối nghĩa là generic. / T được thay bằng kiểu — List&lt;int&gt; là List các int. Mấy trang tới bạn luyện generic nhiều. / Vì khai báo &lt;Card&gt;, list này chỉ chứa tham chiếu tới đối tượng Card.

</template>
</Parallel>

<figure id="fig-08-012" data-figs="8.12">
  <img src="/figs-vi/ch08/fig-08-012.jpg" alt="Fig. 8.12" />
  <figcaption><strong>Fig. 8.12</strong> Figure from Chapter 8: Enums and collections — First you create a new instance of List&lt;T&gt;.<br><strong>Hình 8.12</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Trước hết tạo instance mới của List&lt;T&gt;.</figcaption>
</figure>

<figure id="fig-08-013" data-figs="8.13">
  <img src="/figs-vi/ch08/fig-08-013.jpg" alt="Fig. 8.13" />
  <figcaption><strong>Fig. 8.13</strong> Figure from Chapter 8: Enums and collections — First you create a new instance of List&lt;T&gt;.<br><strong>Hình 8.13</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Trước hết tạo instance mới của List&lt;T&gt;.</figcaption>
</figure>

<h2><span class="hh-en">Lists are more flexible than arrays</span> <span class="hh-vi">List linh hoạt hơn mảng</span></h2>

<Parallel>
<template #en>

The List class is built into the .NET Framework, and it lets you do a lot of things with objects that you can't do with a plain old array. Check out some of the things you can do with a List&lt;T&gt;.

</template>
<template #vi>

Lớp List có sẵn trong .NET Framework, cho làm nhiều việc với đối tượng mà mảng thường không được. Xem vài thứ làm được với List&lt;T&gt;:

</template>
</Parallel>

<figure id="fig-08-014" data-figs="8.14">
  <img src="/figs-vi/ch08/fig-08-014.jpg" alt="Fig. 8.14" />
  <figcaption><strong>Fig. 8.14</strong> Figure from Chapter 8: Enums and collections — Lists are more flexible than arrays<br><strong>Hình 8.14</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — List linh hoạt hơn mảng</figcaption>
</figure>

<figure id="fig-08-015" data-figs="8.15">
  <img src="/figs-vi/ch08/fig-08-015.jpg" alt="Fig. 8.15" />
  <figcaption><strong>Fig. 8.15</strong> Figure from Chapter 8: Enums and collections — Lists are more flexible than arrays<br><strong>Hình 8.15</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — List linh hoạt hơn mảng</figcaption>
</figure>

<Parallel>
<template #en>

Here are a few lines from the middle of a program. Assume these statements are all executed in order, one after another, and that variables were previously declared.

Fill in the rest of the table below by looking at the List code on the left and putting in what you think the code might be if it were using a regular array instead. We don't expect you to get all of them exactly right, so just make your best guess.

List We filled in a couple for you....

List&lt;String&gt; myList = new List &lt;String&gt;();

String a = "Yay!"; myList.Add(a);

String b = "Bummer"; myList.Add(b); int theSize = myList.Count;

Guy o = guys[1]; bool isIn = myList.Contains(b);

Hint: you'll need more than one line of code here.

</template>
<template #vi>

Đây là vài dòng giữa chương trình. Giả sử các lệnh chạy lần lượt, biến đã khai báo trước.

Điền tiếp bảng bên dưới bằng cách nhìn code List bên trái và đoán code tương đương nếu dùng mảng thường. Không bắt đúng hoàn toàn, cứ đoán tốt nhất.

List Chúng tôi điền sẵn vài dòng....

List&lt;String&gt; myList = new List &lt;String&gt;();

String a = "Yay!"; myList.Add(a);

String b = "Bummer"; myList.Add(b); int theSize = myList.Count;

Guy o = guys[1]; bool isIn = myList.Contains(b);

Gợi ý: chỗ này cần hơn một dòng.

</template>
</Parallel>

<h2><span class="hh-en">Regular array</span> <span class="hh-vi">Mảng thường</span></h2>

<Parallel>
<template #en>

String [] myList = new String[2];

String a = "Yay!";

String b = "Bummer";

</template>
<template #vi>

String [] myList = new String[2];

String a = "Yay!";

String b = "Bummer";

</template>
</Parallel>

<figure id="fig-08-016" data-figs="8.16">
  <img src="/figs-vi/ch08/fig-08-016.jpg" alt="Fig. 8.16" />
  <figcaption><strong>Fig. 8.16</strong> Figure from Chapter 8: Enums and collections — Regular array<br><strong>Hình 8.16</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Mảng thường</figcaption>
</figure>

<h2><span class="hh-en">List</span> <span class="hh-vi">List</span></h2>

<Parallel>
<template #en>

Your job was to fill in the rest of the table by looking at the List code on the left and putting in what you think the code might be if it were using a regular array instead.

</template>
<template #vi>

Nhiệm vụ điền tiếp bảng bằng cách nhìn code List bên trái đoán code mảng tương ứng.

</template>
</Parallel>

<h2><span class="hh-en">Regular array</span> <span class="hh-vi">Mảng thường</span></h2>

<Parallel>
<template #en>

| List&lt;String&gt; myList = new List &lt;String&gt;();   | String[] myList = new String[2];                                                                     |
|----------------------------------------------|------------------------------------------------------------------------------------------------------|
| String a = "Yay!"                            | String a = "Yay!";                                                                                   |
| myList.Add(a);                               | myList[0] = a;                                                                                       |
| String b = "Bummer";                         | String b = "Bummer";                                                                                 |
| myList.Add(b);                               | myList[1] = b;                                                                                       |
| int theSize = myList.Count;                  | int theSize = myList.Length;                                                                         |
| Guy o = guys[1];                             | Guy o = guys[1];                                                                                     |
| bool isIn = myList.Contains(b);              | bool isIn = false; for (int i = 0; i &lt; myList. Length; i++) { if (b == myList[i]) { isIn = true; } } |

</template>
<template #vi>

| List&lt;String&gt; myList = new List &lt;String&gt;();   | String[] myList = new String[2];                                                                     |
|------------------------------|------------------------------------------------------------------------------------------------------|
| String a = "Yay!"                            | String a = "Yay!";                                                                                   |
| myList.Add(a);                               | myList[0] = a;                                                                                       |
| String b = "Bummer";                         | String b = "Bummer";                                                                                 |
| myList.Add(b);                               | myList[1] = b;                                                                                       |
| int theSize = myList.Count;                  | int theSize = myList.Length;                                                                         |
| Guy o = guys[1];                             | Guy o = guys[1];                                                                                     |
| bool isIn = myList.Contains(b);              | bool isIn = false; for (int i = 0; i < myList. Length; i++) { if (b == myList[i]) { isIn = true; } } |

</template>
</Parallel>

<Parallel>
<template #en>

Lists are objects that use methods just like every other class you've used so far. You can see the list of methods available from within the IDE just by typing a . next to the List name, and you pass parameters to them just the same as you would for a class you created yourself.

With arrays you're a lot more limited. You need to set the size of the array when you create it, and any logic that'll need to be performed on it will need to be written on your own.

</template>
<template #vi>

List là đối tượng dùng phương thức như mọi lớp bạn từng dùng. Gõ "." sau tên List trong IDE để thấy phương thức, truyền tham số y như lớp tự viết.

Với mảng thì hạn chế hơn: phải đặt kích thước lúc tạo, và mọi thao tác tự viết hết.

</template>
</Parallel>

<figure id="fig-08-017" data-figs="8.17">
  <img src="/figs-vi/ch08/fig-08-017.jpg" alt="Fig. 8.17" />
  <figcaption><strong>Fig. 8.17</strong> Figure from Chapter 8: Enums and collections — Regular array<br><strong>Hình 8.17</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Mảng thường</figcaption>
</figure>

<Parallel>
<template #en>

The .NET Framework does have an Array class, which makes some of these things a little easier to do, but we're concentrating on List objects because they're a lot easier to use.

</template>
<template #vi>

.NET có lớp Array giúp vài việc dễ hơn, nhưng ta tập trung vào List vì dùng dễ hơn nhiều.

</template>
</Parallel>

<h2><span class="hh-en">Lists shrink and grow dynamically</span> <span class="hh-vi">List tự co giãn động</span></h2>

<Parallel>
<template #en>

The great thing about a List is that you don't need to know how long it'll be when you create it. A List automatically grows and shrinks to fit its contents. Here's an example of a few of the methods that make working with Lists a lot easier than arrays. Create a new Console Application and add this code to the Main() method. It won't print anything-use the debugger to step through the code and see what's going on.

</template>
<template #vi>

Điều tuyệt của List là lúc tạo không cần biết độ dài. List tự co giãn theo nội dung. Đây là vài phương thức làm List dễ hơn mảng. Tạo Console Application thêm code vào Main(). Chương trình không in gì — dùng debugger chạy từng bước xem.

</template>
</Parallel>

<figure id="fig-08-018" data-figs="8.18">
  <img src="/figs-vi/ch08/fig-08-018.jpg" alt="Fig. 8.18" />
  <figcaption><strong>Fig. 8.18</strong> Figure from Chapter 8: Enums and collections — Lists shrink and grow dynamically<br><strong>Hình 8.18</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — List tự co giãn động</figcaption>
</figure>

<Parallel>
<template #en>

We're declaring a List of Shoe objects called ShoeCloset.

You can use a new statement inside the List.Add() method. foreach is a special kind of loop for Lists. It will execute a statement for each object in the List. This loop creates an identifier called shoe. As the loop goes through the items, it sets shoe equal to the first item in the list, then the second, then the third, until the loop is done. foreach loops work on arrays, too! In fact, they work on any collection.

Here's the Shoe class we're using, and the Style enum it uses.

</template>
<template #vi>

Ta khai báo List đối tượng Shoe tên ShoeCloset.

Dùng lệnh new ngay trong List.Add() được. foreach là vòng lặp đặc biệt cho List, chạy một lệnh cho mỗi đối tượng. Vòng này tạo biến shoe, lần lượt gán bằng mục đầu, mục hai, mục ba... foreach cũng chạy trên mảng, thực ra là mọi tập hợp!

Đây là lớp Shoe và enum Style ta dùng.

</template>
</Parallel>

```
class Shoe { public Style Style; public string Color; } enum Style { Sneakers, Loafers, Sandals, Flipflops, Wingtips, Clogs, }
```

```
List<Shoe> shoeCloset = new List<Shoe>(); shoeCloset.Add(new Shoe() { Style = Style.Sneakers, Color = "Black" }); shoeCloset.Add(new Shoe() { Style = Style.Clogs, Color = "Brown" }); shoeCloset.Add(new Shoe() { Style = Style.Wingtips, Color = "Black" }); shoeCloset.Add(new Shoe() { Style = Style.Loafers, Color = "White" }); shoeCloset.Add(new Shoe() { Style = Style.Loafers, Color = "Red" }); shoeCloset.Add(new Shoe() { Style = Style.Sneakers, Color = "Green" }); int numberOfShoes = shoeCloset.Count; foreach (Shoe shoe in shoeCloset) { shoe.Style = Style.Flipflops; shoe.Color = "Orange"; } shoeCloset.RemoveAt(4); Shoe thirdShoe = shoeCloset[2]; Shoe secondShoe = shoeCloset[1]; shoeCloset.Clear(); shoeCloset.Add(thirdShoe); if (shoeCloset.Contains(secondShoe)) Console.WriteLine("That's surprising."); This returns the total number of Shoe objects in the List. The Remove() method will remove the object by its reference; RemoveAt() does it by index number. The Clear() method removes all of the objects in a List. This foreach loop goes through each of the shoes in the closet. We saved references to two shoes before we cleared the list. We added one back, but the other's still missing. This line will never run, because Contains() will return false. We only added thirdShoe into the cleared list, not secondShoe.
```

<h2><span class="hh-en">Generics can store any type</span> <span class="hh-vi">Generic lưu được mọi kiểu</span></h2>

<figure id="fig-08-019" data-figs="8.19">
  <img src="/figs-vi/ch08/fig-08-019.jpg" alt="Fig. 8.19" />
  <figcaption><strong>Fig. 8.19</strong> Figure from Chapter 8: Enums and collections — Generics can store any type<br><strong>Hình 8.19</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Generic lưu được mọi kiểu</figcaption>
</figure>

<Parallel>
<template #en>

- ¢ ¢ List is a class in the .NET Framework.

You've already seen that a List can store strings or Shoes. You could also make Lists of integers or any other object you can create. That makes a List a generic collection. When you create a new List object, you tie it to a specific type: you can have a List of ints, or strings, or Shoe objects. That makes working with Lists easy-once you've created your list, you always know the type of data that's inside it.

This doesn't actually mean that you add the letter T. It's a notation that you'll see whenever a class or interface works with all types. The &lt;T&gt; part means you can put a type in there, like List&lt;Shoe&gt;, which limits its members to that type.

</template>
<template #vi>

- ¢ ¢ List là lớp trong .NET Framework.

Bạn thấy List lưu chuỗi hay Shoe, cũng lưu được int hay bất kỳ đối tượng nào. Nên List là tập hợp generic. Khi tạo List, bạn gắn nó với kiểu cụ thể: List int, List chuỗi, List Shoe. Nhờ vậy làm việc dễ — biết chắc kiểu dữ liệu bên trong.

Đây không phải là thêm chữ T. Đó là ký hiệu cho lớp hay giao diện làm việc với mọi kiểu. &lt;T&gt; nghĩa là bạn điền kiểu vào, như List&lt;Shoe&gt;, giới hạn thành viên thuộc kiểu đó.

</template>
</Parallel>

<h2><span class="hh-en">List&lt;T&gt; name = new List&lt;T&gt;();</span> <span class="hh-vi">List&lt;T&gt; name = new List&lt;T&gt;();</span></h2>

<Parallel>
<template #en>

Lists can be either very flexible (allowing any type) or very restrictive. So they do what arrays do, and then quite a few things more.

The .NET Framework comes with some generic interfaces that let the collections you're building work with any and all types. The List class implement those interfaces, and that's why you could create a List of integers and work with it in pretty much the same way that you would work with a List of Shoe objects.

- Check it out for yourself. Type the word List into the IDE, and then right-click on it and select Go To Definition. That will take you to the declaration for the List class. It implements a few interfaces:
- ¢ ¢ A List resizes dynamically to whatever size is needed. It's got a certain capacityonce you add enough data to the list, it'll grow to accommodate it.

</template>
<template #vi>

List rất linh hoạt (nhận mọi kiểu) hay rất chặt chẽ. List làm được mọi thứ mảng làm, thêm nhiều thứ nữa.

.NET có sẵn giao diện generic để tập hợp làm việc với mọi kiểu. List triển khai các giao diện đó, nên List&lt;int&gt; thao tác gần như y hệt List&lt;Shoe&gt;.

- Tự kiểm chứng: gõ List vào IDE, nhấp chuột phải chọn Go To Definition để xem khai báo lớp List. Nó triển khai vài giao diện:
- ¢ ¢ List tự đổi kích thước động. Có dung lượng nhất định; thêm đủ dữ liệu là nó lớn thêm.

</template>
</Parallel>

<Parallel>
<template #en>

- ¢ ¢ To put something into a List, use Add(). To remove something from a List, use Remove().
- ¢ ¢ You can remove objects using their index number using RemoveAt().
- ¢ ¢ You declare the type of the List using a type argument, which is a type name in angle brackets. Example: List&lt;Frog&gt; means the List will be able to hold only objects of type Frog.
- ¢ ¢ To find out where something is (and if it is) in a List, use IndexOf().
- ¢ ¢ To get the number of elements in a List, use the Count property.
- ¢ ¢ You can use the Contains() method to find out if a particular object is in a List.
- ¢ ¢ foreach is a special kind of loop that will iterate through all of the elements in a List and execute code on it. The syntax for a foreach loop is foreach (string s in StringList). You don't have to tell the foreach loop to increment by one; it will go through the entire List all on its own.

</template>
<template #vi>

- ¢ ¢ Đưa vào List dùng Add(). Xóa dùng Remove().
- ¢ ¢ Xóa theo chỉ số dùng RemoveAt().
- ¢ ¢ Khai báo kiểu List bằng đối số kiểu trong ngoặc nhọn. Ví dụ List&lt;Frog&gt; chỉ chứa đối tượng Frog.
- ¢ ¢ Tìm vị trí (và có hay không) dùng IndexOf().
- ¢ ¢ Đếm phần tử dùng thuộc tính Count.
- ¢ ¢ Kiểm tra đối tượng có trong List không dùng Contains().
- ¢ ¢ foreach duyệt mọi phần tử List và chạy code. Cú pháp foreach (string s in StringList). Không cần bảo tăng chỉ số, tự duyệt hết.

</template>
</Parallel>

<figure id="fig-08-020" data-figs="8.20">
  <img src="/figs-vi/ch08/fig-08-020.jpg" alt="Fig. 8.20" />
  <figcaption><strong>Fig. 8.20</strong> Figure from Chapter 8: Enums and collections — List&lt;T&gt; name = new List&lt;T&gt;();<br><strong>Hình 8.20</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — List</figcaption>
</figure>

<figure id="fig-08-021" data-figs="8.21">
  <img src="/figs-vi/ch08/fig-08-021.jpg" alt="Fig. 8.21" />
  <figcaption><strong>Fig. 8.21</strong> Figure from Chapter 8: Enums and collections — List&lt;T&gt; name = new List&lt;T&gt;();<br><strong>Hình 8.21</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — List</figcaption>
</figure>

<Parallel>
<template #en>

You can't modify a collection while you're using foreach to iterate through it!

If you do, it will cause an error. Luckily, you can always make a copy of it. Every IEnumerable has a ToList() method that you can use to make a copy of it to safely iterate through.

</template>
<template #vi>

Không được sửa tập hợp trong lúc dùng foreach duyệt! / Nếu làm vậy sẽ lỗi. May là luôn có thể sao chép: mọi IEnumerable có ToList() để tạo bản sao duyệt an toàn.

</template>
</Parallel>

<figure id="fig-08-022" data-figs="8.22">
  <img src="/figs-vi/ch08/fig-08-022.jpg" alt="Fig. 8.22" />
  <figcaption><strong>Fig. 8.22</strong> Figure from Chapter 8: Enums and collections — List&lt;T&gt; name = new List&lt;T&gt;();<br><strong>Hình 8.22</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — List</figcaption>
</figure>

<figure id="fig-08-023" data-figs="8.23">
  <img src="/figs-vi/ch08/fig-08-023.jpg" alt="Fig. 8.23" />
  <figcaption><strong>Fig. 8.23</strong> Figure from Chapter 8: Enums and collections — List&lt;T&gt; name = new List&lt;T&gt;();<br><strong>Hình 8.23</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — List</figcaption>
</figure>

<Parallel>
<template #en>

Remember how we talked about using intuitive names back in Chapter 3? Well, that may make for good code, but it makes these puzzles way too easy. Just don't use cryptic names like printL() in real life!

</template>
<template #vi>

Nhớ lời khuyên về tên trực quan ở Chương 3 không? Tên tốt làm code hay, nhưng làm mấy câu đố này dễ quá. Đừng dùng tên khó hiểu như printL() ngoài đời thực nhé!

</template>
</Parallel>

<figure id="fig-08-024" data-figs="8.24">
  <img src="/figs-vi/ch08/fig-08-024.jpg" alt="Fig. 8.24" />
  <figcaption><strong>Fig. 8.24</strong> Figure from Chapter 8: Enums and collections — List&lt;T&gt; name = new List&lt;T&gt;();<br><strong>Hình 8.24</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — List</figcaption>
</figure>

<h2><span class="hh-en">Code Magnets Solution</span> <span class="hh-vi">Đáp án Code Magnets</span></h2>

<Parallel>
<template #en>

Q: So why would I ever use an enum instead of a List? Don't they solve the same problem?

A: Enums are a little different than Lists. First and foremost, enums are types, while Lists are objects.

You can think of enums as a handy way to store lists of constants so you can refer to them by name. They're great for keeping your code readable and making sure that you are always using the right variable names to access values that you use really frequently.

A List can store just about anything. Since it's a list of objects, each element in a list can have its own methods and properties. Enums, on the other hand, have to be assigned one of the value types in C# (like the ones on the first page of Chapter 4). So you can't store reference variables in them.

</template>
<template #vi>

Hỏi: Sao dùng enum thay vì List? Chẳng phải giải cùng bài toán à?

Đ: Enum khác List. Trước hết enum là KIỂU, còn List là ĐỐI TƯỢNG.

Nghĩ enum như cách lưu danh sách hằng số để gọi bằng tên. Rất hợp giữ code dễ đọc, đảm bảo dùng đúng tên khi truy cập giá trị hay dùng.

List lưu gần như mọi thứ. Vì là danh sách đối tượng, mỗi phần tử có phương thức và thuộc tính riêng. Enum thì phải gán một kiểu giá trị trong C# (như trang đầu Chương 4), nên không lưu được biến tham chiếu.

</template>
</Parallel>

<Parallel>
<template #en>

Enums can't dynamically change their size either. They can't implement interfaces or have methods, and you'll have to cast them to another type to store a value from an enum in another variable. Add all of that up and you've got some pretty big differences between the two ways of storing data. But both are really useful in their own right.

Q: OK, it sounds like Lists are pretty powerful. So why would I ever want to use an array?

A: If you know that you have a fixed number of items to work with, or if you want Arrays also take up less memory and CPU time for your programs, but that only accounts for a tiny performance boost. If you have to do the same thing, say, millions of times a second, you might want to use an array and not a list. But if your program is running slowly, it's pretty unlikely that switching from lists to arrays will fix the problem.

</template>
<template #vi>

Enum cũng không đổi kích thước động, không triển khai giao diện hay có phương thức, và phải ép kiểu mới lưu giá trị enum vào biến khác. Cộng lại là khác biệt khá lớn, nhưng cả hai đều hữu ích theo cách riêng.

Hỏi: Nghe List mạnh quá, vậy sao dùng mảng?

Đ: Nếu số mục cố định, hoặc muốn chuỗi giá trị cố định độ dài, mảng rất hợp. Mảng cũng tốn ít bộ nhớ và CPU hơn, nhưng chỉ tăng hiệu năng rất nhỏ. Nếu lặp hàng triệu lần mỗi giây thì cân nhắc mảng. Nhưng nếu chương trình chậm, đổi List sang mảng hiếm khi là lời giải.

</template>
</Parallel>

<Parallel>
<template #en>

a fixed sequence of values with a fixed length, then an array is perfect. Luckily, you can easily convert any list to an array using the ToArray() method…and you can convert an array to a list using one of the overloaded constructors for the List&lt;T&gt; object.

Q: I don't get the name "generic." Why is it called a generic collection? Why isn't an array generic?

A: A generic collection is a collection object (or a built-in object that lets you store and manage a bunch of other objects) that's been set up to store only one type (or more than one type, which you'll see in a minute).

Q: OK, that explains the "collection" part. But what makes it "generic"?

A: Supermarkets used to carry generic items that were packaged in big white packages with black type that just said the name of what was inside ("Potato Chips," "Cola," "Soap," etc.). The generic brand was all about what was inside the bag, and not about how it was displayed.

</template>
<template #vi>

một dãy giá trị cố định độ dài, thì mảng là hoàn hảo. May là chuyển list sang mảng bằng ToArray() dễ… và mảng sang list bằng một hàm khởi tạo nạp chồng của List&lt;T&gt;.

Hỏi: Không hiểu tên "generic". Sao gọi là tập hợp generic? Sao mảng không generic?

Đ: Tập hợp generic là đối tượng tập hợp được thiết lập chỉ lưu một kiểu (hoặc nhiều kiểu, sẽ nói sau).

Hỏi: Ừ, giải thích được chữ "collection". Còn "generic" là gì?

Đ: Xưa siêu thị bán hàng "generic" đóng gói hộp trắng chữ đen ghi tên món bên trong ("Khoai tây chiên", "Cola", "Xà phòng"...). Hàng generic nói về nội dung bên trong chứ không về cách trình bày.

</template>
</Parallel>

<Parallel>
<template #en>

The same thing happens with generic data types. Your List&lt;T&gt; will work exactly the same with whatever happens to be inside it. A list of Shoe objects, Card objects, ints, longs, or even other lists will still act at the container level. So you can always add, remove, insert, etc., no matter what's inside the list itself.

The term "generic" refers to the fact that even though a specific instance of List can only store one specific type, the List class in general works with any type.

Q: Can I have a list that doesn't have a type?

A: No. Every list-in fact, every generic collection (and you'll learn about the other generic collections in just a minute)-must have a type connected to it. C# does have nongeneric lists called ArrayLists that can store any kind of object. If you want to use an ArrayList, you need to include a using System. Collections; line in your code. But you really shouldn't ever need to do this, because a List&lt;object&gt; will work just fine!

</template>
<template #vi>

Cũng vậy với kiểu dữ liệu generic: List&lt;T&gt; hoạt động y hệt bất kể bên trong là gì. List Shoe, Card, int, long hay cả list khác đều hành xử như nhau ở mức chứa đựng. Luôn thêm, xóa, chèn được bất kể nội dung.

"Generic" chỉ việc dù một instance List cụ thể chỉ lưu một kiểu, lớp List nói chung làm việc với mọi kiểu.

Hỏi: Có thể có list không gắn kiểu không?

Đ: Không. Mọi list — thực ra mọi tập hợp generic — phải gắn một kiểu. C# có ArrayList phi generic lưu mọi đối tượng, cần using System.Collections;. Nhưng thật ra chẳng cần, vì List&lt;object&gt; làm tốt!

</template>
</Parallel>

<Parallel>
<template #en>

When you create a new List object, you always supply a type-that tells C# what type of data it'll store. A list can store a value type (like int, bool, or decimal) or a class.

That's what the &lt;T&gt; stuff is all about. It's the way that you tie a specific instance of a List to one type. But the List class as a whole is generic enough to work with ANY type. That's why generic collections are different from anything you've seen so far.

</template>
<template #vi>

Khi tạo List mới, luôn cung cấp kiểu — báo C# lưu kiểu gì. List lưu kiểu giá trị (int, bool, decimal) hoặc một lớp.

Đó là ý nghĩa của &lt;T&gt;: gắn instance List cụ thể với một kiểu. Còn lớp List nói chung generic đủ để làm với BẤT KỲ kiểu. Đó là lý do tập hợp generic khác mọi thứ bạn từng thấy.

</template>
</Parallel>

<h2><span class="hh-en">Collection initializers are similar to object initializers</span> <span class="hh-vi">Collection initializer giống object initializer</span></h2>

<Parallel>
<template #en>

C# gives you a nice bit of shorthand to cut down on typing when you need to create a list and immediately add a bunch of items to it. When you create a new List object, you can use a collection initializer to give it a starting list of items. It'll add them as soon as the list is created. compact by letting you combine creating a list with adding an initial set of items.

</template>
<template #vi>

C# cho lối tắt gọn để tạo list rồi thêm ngay loạt mục. Dùng collection initializer cấp danh sách ban đầu, thêm ngay lúc tạo. / compact by letting you combine creating a list with adding an initial set of items.

</template>
</Parallel>

```
List<Shoe> shoeCloset = new List<Shoe>(); shoeCloset.Add(new Shoe() { Style = Style.Sneakers, Color = "Black" }); shoeCloset.Add(new Shoe() { Style = Style.Clogs, Color = "Brown" }); shoeCloset.Add(new Shoe() { Style = Style.Wingtips, Color = "Black" }); shoeCloset.Add(new Shoe() { Style = Style.Loafers, Color = "White" }); shoeCloset.Add(new Shoe() { Style = Style.Loafers, Color = "Red" }); shoeCloset.Add(new Shoe() { Style = Style.Sneakers, Color = "Green" }); List<Shoe> shoeCloset = new List<Shoe>() { new Shoe() { Style = Style.Sneakers, Color = "Black" }, new Shoe() { Style = Style.Clogs, Color = "Brown" }, new Shoe() { Style = Style.Wingtips, Color = "Black" }, new Shoe() { Style = Style.Loafers, Color = "White" }, new Shoe() { Style = Style.Loafers, Color = "Red" }, new Shoe() { Style = Style.Sneakers, Color = "Green" }, }; The same code rewritten using a collection initializer You saw this code a few pages ago-it creates a new List<Shoe> and fills it with new Shoe objects. The statement to create the list is followed by curly brackets that contain separate "new" statements, separated by commas. You're not limited to using "new" statements in the initializer-you can include variables, too. A collection initializer makes your code more You can create a collection initializer by taking each item that was being added using Add() and adding it to the statement that creates the list. Notice how each Shoe object is initialized with its own object initializer? You can nest them inside a collection initializer, just like this.
```

<h2><span class="hh-en">Let's create a List of Ducks</span> <span class="hh-vi">Tạo một List các Duck</span></h2>

<figure id="fig-08-025" data-figs="8.25">
  <img src="/figs-vi/ch08/fig-08-025.jpg" alt="Fig. 8.25" />
  <figcaption><strong>Fig. 8.25</strong> Figure from Chapter 8: Enums and collections — Let's create a List of Ducks<br><strong>Hình 8.25</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Tạo một List các Duck</figcaption>
</figure>

<Parallel>
<template #en>

Here's a Duck class that keeps track of your extensive duck collection. (You do collect ducks, don't you?) Create a new Console Application and add a new Duck class and KindOfDuck enum.

</template>
<template #vi>

Đây là lớp Duck theo dõi bộ sưu tập vịt đông đảo của bạn. (Bạn sưu tầm vịt mà nhỉ?) Tạo Console Application, thêm lớp Duck và enum KindOfDuck.

</template>
</Parallel>

<figure id="fig-08-026" data-figs="8.26">
  <img src="/figs-vi/ch08/fig-08-026.jpg" alt="Fig. 8.26" />
  <figcaption><strong>Fig. 8.26</strong> Figure from Chapter 8: Enums and collections — Let's create a List of Ducks<br><strong>Hình 8.26</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Tạo một List các Duck</figcaption>
</figure>

<h2><span class="hh-en">Here's the initializer for your List of Ducks</span> <span class="hh-vi">Đây là initializer cho List Duck của bạn</span></h2>

<Parallel>
<template #en>

We've got six ducks, so we'll create a List&lt;Duck&gt; that has a collection initializer with six statements. Each statement in the initializer creates a new duck, using an object initializer to set each Duck object's Size and Kind field. Add this code to your Main() method in Program.cs:

</template>
<template #vi>

Có sáu con vịt, nên tạo List&lt;Duck&gt; với collection initializer gồm sáu lệnh. Mỗi lệnh tạo vịt mới, dùng object initializer đặt Size và Kind. Thêm vào Main() trong Program.cs:

</template>
</Parallel>

<figure id="fig-08-027" data-figs="8.27">
  <img src="/figs-vi/ch08/fig-08-027.jpg" alt="Fig. 8.27" />
  <figcaption><strong>Fig. 8.27</strong> Figure from Chapter 8: Enums and collections — Here's the initializer for your List of Ducks<br><strong>Hình 8.27</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Đây là initializer cho List Duck của bạn</figcaption>
</figure>

```
List<Duck> ducks = new List<Duck>() { new Duck() { Kind = KindOfDuck.Mallard, Size = 17 }, new Duck() { Kind = KindOfDuck.Muscovy, Size = 18 }, new Duck() { Kind = KindOfDuck.Decoy, Size = 14 }, new Duck() { Kind = KindOfDuck.Muscovy, Size = 11 }, new Duck() { Kind = KindOfDuck.Mallard, Size = 14 }, new Duck() { Kind = KindOfDuck.Decoy, Size = 13 }, };
```

<Parallel>
<template #en>

We'll use an enum called KindOfDuck to keep track of what sort of ducks are in your collection.

Add Duck and KindOfDuck to your project.

You'll be adding code to your Main() method to print to the console. Make sure you keep this line at the end so the program stays open until you hit a key.

// This keeps the output from disappearing before you can read it Console.ReadKey();

</template>
<template #vi>

Dùng enum KindOfDuck theo dõi loại vịt. / Thêm Duck và KindOfDuck vào dự án. / Bạn thêm code vào Main() in ra console. Giữ dòng này cuối để chương trình mở tới khi nhấn phím:

// Giữ output không biến mất trước khi kịp đọc Console.ReadKey();

</template>
</Parallel>

<figure id="fig-08-028" data-figs="8.28">
  <img src="/figs-vi/ch08/fig-08-028.jpg" alt="Fig. 8.28" />
  <figcaption><strong>Fig. 8.28</strong> Figure from Chapter 8: Enums and collections — Here's the initializer for your List of Ducks<br><strong>Hình 8.28</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Đây là initializer cho List Duck của bạn</figcaption>
</figure>

<figure id="fig-08-029" data-figs="8.29">
  <img src="/figs-vi/ch08/fig-08-029.jpg" alt="Fig. 8.29" />
  <figcaption><strong>Fig. 8.29</strong> Figure from Chapter 8: Enums and collections — Here's the initializer for your List of Ducks<br><strong>Hình 8.29</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Đây là initializer cho List Duck của bạn</figcaption>
</figure>

<h2><span class="hh-en">Lists are easy, but SORTING can be tricky</span> <span class="hh-vi">List thì dễ, nhưng SẮP XẾP có thể khó</span></h2>

<Parallel>
<template #en>

It's not hard to think about ways to sort numbers or letters. But what do you sort two objects on, especially if they have multiple fields? In some cases you might want to order objects by the value in the name field, while in other cases it might make sense to order objects based on height or date of birth. There are lots of ways you can order things, and lists support any of them.

</template>
<template #vi>

Sắp xếp số hay chữ thì dễ nghĩ. Nhưng sắp xếp hai đối tượng theo tiêu chí gì, nhất là khi có nhiều trường? Có lúc theo tên, lúc theo chiều cao hay ngày sinh. Nhiều cách sắp, và list hỗ trợ tất cả.

</template>
</Parallel>

<h2><span class="hh-en">You could sort a list of ducks by size…</span> <span class="hh-vi">Bạn sắp xếp list vịt theo kích cỡ…</span></h2>

<Parallel>
<template #en>

Sorted smallest to biggest....

</template>
<template #vi>

Sắp từ nhỏ đến lớn....

</template>
</Parallel>

<figure id="fig-08-030" data-figs="8.30">
  <img src="/figs-vi/ch08/fig-08-030.jpg" alt="Fig. 8.30" />
  <figcaption><strong>Fig. 8.30</strong> Figure from Chapter 8: Enums and collections — You could sort a list of ducks by size…<br><strong>Hình 8.30</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Bạn sắp xếp list vịt theo kích cỡ…</figcaption>
</figure>

<figure id="fig-08-031" data-figs="8.31">
  <img src="/figs-vi/ch08/fig-08-031.jpg" alt="Fig. 8.31" />
  <figcaption><strong>Fig. 8.31</strong> Figure from Chapter 8: Enums and collections — You could sort a list of ducks by size…<br><strong>Hình 8.31</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Bạn sắp xếp list vịt theo kích cỡ…</figcaption>
</figure>

<h2><span class="hh-en">Lists know how to sort themselves</span> <span class="hh-vi">List biết cách tự sắp xếp</span></h2>

<Parallel>
<template #en>

Every list comes with a Sort() method that rearranges all of the items in the list to put them in order. Lists already know how to sort most built-in types and classes, and it's easy to teach them how to sort your own classes.

Technically, it's not the List&lt;T&gt; that knows how to sort itself. It depends on an IComparer&lt;T&gt; object, which you'll learn about in a minute.

</template>
<template #vi>

Mỗi list có phương thức Sort() sắp xếp lại mục. List đã biết sắp hầu hết kiểu và lớp dựng sẵn, và dễ dạy sắp lớp của bạn.

Về mặt kỹ thuật, không phải List&lt;T&gt; tự biết sắp. Nó nhờ đối tượng IComparer&lt;T&gt;, sẽ học ngay sau.

</template>
</Parallel>

<figure id="fig-08-032" data-figs="8.32">
  <img src="/figs-vi/ch08/fig-08-032.jpg" alt="Fig. 8.32" />
  <figcaption><strong>Fig. 8.32</strong> Figure from Chapter 8: Enums and collections — Lists know how to sort themselves<br><strong>Hình 8.32</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — List biết cách tự sắp xếp</figcaption>
</figure>

<figure id="fig-08-033" data-figs="8.33">
  <img src="/figs-vi/ch08/fig-08-033.jpg" alt="Fig. 8.33" />
  <figcaption><strong>Fig. 8.33</strong> Figure from Chapter 8: Enums and collections — Lists know how to sort themselves<br><strong>Hình 8.33</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — List biết cách tự sắp xếp</figcaption>
</figure>

<figure id="fig-08-034" data-figs="8.34">
  <img src="/figs-vi/ch08/fig-08-034.jpg" alt="Fig. 8.34" />
  <figcaption><strong>Fig. 8.34</strong> Figure from Chapter 8: Enums and collections — Lists know how to sort themselves<br><strong>Hình 8.34</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — List biết cách tự sắp xếp</figcaption>
</figure>

<figure id="fig-08-035" data-figs="8.35">
  <img src="/figs-vi/ch08/fig-08-035.jpg" alt="Fig. 8.35" />
  <figcaption><strong>Fig. 8.35</strong> Figure from Chapter 8: Enums and collections — Lists know how to sort themselves<br><strong>Hình 8.35</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — List biết cách tự sắp xếp</figcaption>
</figure>

<h2><span class="hh-en">IComparable&lt;Duck&gt; helps your list sort its ducks</span> <span class="hh-vi">IComparable&lt;Duck&gt; giúp list sắp xếp vịt</span></h2>

<Parallel>
<template #en>

The List.Sort() method knows how to sort any type or class that implements the IComparable&lt;T&gt; interface. That interface has just one member-a method called CompareTo(). Sort() uses an object's CompareTo() method to compare it with other objects, and uses its return value (an int) to determine which comes first.

But sometimes you need to sort a list of objects that don't implement IComparable&lt;T&gt;, and .NET has another interface to help with that. You can pass Sort() an instance of a class that implements IComparer&lt;T&gt;. That interface also has one method. The List object's Sort() method uses the comparer object's Compare() method to compare pairs of objects, in order to figure out which one comes first in the sorted list.

</template>
<template #vi>

Sort() sắp được mọi kiểu hay lớp triển khai IComparable&lt;T&gt;. Giao diện này chỉ có một thành viên: CompareTo(). Sort() dùng CompareTo() để so sánh và dựa vào giá trị trả về (int) quyết định cái nào đứng trước.

Nhưng có lúc cần sắp đối tượng không triển khai IComparable&lt;T&gt;, .NET có giao diện khác: truyền cho Sort() instance của lớp triển khai IComparer&lt;T&gt;. Giao diện này cũng một phương thức. Sort() dùng Compare() để so sánh từng cặp.

</template>
</Parallel>

<h2><span class="hh-en">An object's CompareTo() method compares it to another object</span> <span class="hh-vi">CompareTo() so sánh đối tượng với đối tượng khác</span></h2>

<Parallel>
<template #en>

One way to give our List object the ability to sort is to modify the Duck class to implement IComparable&lt;Duck&gt;. To do that, we'd add a CompareTo() method that takes a Duck reference as a parameter. If the duck to compare should come after the current duck in the sorted list, CompareTo() returns a positive number.

Update your project's Duck class by implementing IComparable&lt;Duck&gt; so that it sorts itself based on duck size:

You can make any class work with the List's built-in Sort() method by having it implement IComparable&lt;T&gt; and adding a CompareTo() method.

When you implement IComparable&lt;T&gt;, you specify the type being compared when you

</template>
<template #vi>

Một cách cho List sắp được là sửa Duck triển khai IComparable&lt;Duck&gt;, thêm CompareTo() nhận tham chiếu Duck. Nếu vịt cần đứng sau vịt hiện tại, trả số dương.

Cập nhật Duck triển khai IComparable&lt;Duck&gt; để tự sắp theo kích cỡ:

Bất kỳ lớp nào cũng dùng được Sort() bằng cách triển khai IComparable&lt;T&gt; và thêm CompareTo().

Khi triển khai IComparable&lt;T&gt;, bạn chỉ định kiểu so sánh khi

</template>
</Parallel>

```
class Duck : IComparable<Duck> { public int Size; public KindOfDuck Kind; public int CompareTo(Duck duckToCompare) { if (this.Size > duckToCompare.Size) return 1; else if (this.Size < duckToCompare.Size) return -1; else return 0; } } have the class implement the interface. Most CompareTo() methods look a lot like this. This method first compares the Size field against the other duck's Size field. If this duck is bigger, it returns 1. If it's smaller, it returns -1. And if they're the same size, it returns zero. If you want to sort your list from smallest to biggest, have CompareTo() return a positive number if it's comparing to a smaller duck, and a negative number if it's comparing to a bigger one.
```

<Parallel>
<template #en>

Add this code to the end of your Main() method above the call to Console.ReadKey() to tell your list of ducks to sort itself. Use the debugger to see this at work by putting a breakpoint in the CompareTo() method. ducks.Sort();

</template>
<template #vi>

Thêm code này cuối Main() trước Console.ReadKey() để list vịt tự sắp. Đặt breakpoint trong CompareTo() dùng debugger xem: ducks.Sort();

</template>
</Parallel>

<figure id="fig-08-036" data-figs="8.36">
  <img src="/figs-vi/ch08/fig-08-036.jpg" alt="Fig. 8.36" />
  <figcaption><strong>Fig. 8.36</strong> Figure from Chapter 8: Enums and collections — An object's CompareTo() method compares it to another object<br><strong>Hình 8.36</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — CompareTo() so sánh đối tượng với đối tượng khác</figcaption>
</figure>

<figure id="fig-08-037" data-figs="8.37">
  <img src="/figs-vi/ch08/fig-08-037.jpg" alt="Fig. 8.37" />
  <figcaption><strong>Fig. 8.37</strong> Figure from Chapter 8: Enums and collections — An object's CompareTo() method compares it to another object<br><strong>Hình 8.37</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — CompareTo() so sánh đối tượng với đối tượng khác</figcaption>
</figure>

<figure id="fig-08-038" data-figs="8.38">
  <img src="/figs-vi/ch08/fig-08-038.jpg" alt="Fig. 8.38" />
  <figcaption><strong>Fig. 8.38</strong> Figure from Chapter 8: Enums and collections — An object's CompareTo() method compares it to another object<br><strong>Hình 8.38</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — CompareTo() so sánh đối tượng với đối tượng khác</figcaption>
</figure>

<h2><span class="hh-en">Use IComparer to tell your List how to sort</span> <span class="hh-vi">Dùng IComparer để bảo List cách sắp xếp</span></h2>

<Parallel>
<template #en>

Lists have a special interface built into the .NET Framework that lets you build a separate class to help the List&lt;T&gt; sort out its members. By implementing the IComparer&lt;T&gt; interface, you can tell your List exactly how you want it to sort your objects. You do that by implementing the Compare() method in the IComparer&lt;T&gt; interface. It takes two object parameters, x and y, and returns an int. If x is less than y, it should return a negative value. If they're equal, it should return zero. And if x is greater than y, it should return a positive value.

Here's an example of how you'd declare a comparer class to compare Duck objects by size. Add it to your project as a new class:

</template>
<template #vi>

List có giao diện đặc biệt trong .NET cho phép xây lớp riêng giúp List&lt;T&gt; sắp xếp. Triển khai IComparer&lt;T&gt; để bảo List cách sắp cụ thể, bằng Compare() nhận x, y trả int. x &lt; y trả âm, bằng nhau trả 0, x &gt; y trả dương.

Ví dụ khai báo lớp so sánh Duck theo kích cỡ, thêm như lớp mới:

</template>
</Parallel>

<Parallel>
<template #en>

This class implements IComparer, and specifies the type of object it Your List will sort differently depending on how you implement IComparer&lt;T&gt;.

</template>
<template #vi>

Lớp này triển khai IComparer và chỉ định kiểu đối tượng. List sắp khác đi tùy cách bạn triển khai IComparer&lt;T&gt;.

</template>
</Parallel>

<figure id="fig-08-039" data-figs="8.39">
  <img src="/figs-vi/ch08/fig-08-039.jpg" alt="Fig. 8.39" />
  <figcaption><strong>Fig. 8.39</strong> Figure from Chapter 8: Enums and collections — Use IComparer to tell your List how to sort<br><strong>Hình 8.39</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Dùng IComparer để bảo List cách sắp xếp</figcaption>
</figure>

<figure id="fig-08-040" data-figs="8.40">
  <img src="/figs-vi/ch08/fig-08-040.jpg" alt="Fig. 8.40" />
  <figcaption><strong>Fig. 8.40</strong> Figure from Chapter 8: Enums and collections — Use IComparer to tell your List how to sort<br><strong>Hình 8.40</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Dùng IComparer để bảo List cách sắp xếp</figcaption>
</figure>

<h2><span class="hh-en">Create an instance of your comparer object</span> <span class="hh-vi">Tạo instance của đối tượng so sánh</span></h2>

<Parallel>
<template #en>

When you want to sort using IComparer&lt;T&gt;, you need to create a new instance of the class that implements it. That object exists for one reasonto help List.Sort() figure out how to sort the array. But like any other (nonstatic) class, you need to instantiate it before you use it.

We left out the code you already saw a few pages ago to initialize the list. Make sure you initialize your list before you try to sort it! If you don't, you'll get a null pointer exception.

DuckComparerBySize sizeComparer = new DuckComparerBySize();

</template>
<template #vi>

Muốn sắp bằng IComparer&lt;T&gt;, tạo instance của lớp triển khai nó. Đối tượng này chỉ có một lý do tồn tại: giúp Sort() biết cách sắp. Nhưng như lớp thường, phải khởi tạo trước dùng.

Ta bỏ code khởi tạo list đã thấy vài trang trước. Nhớ khởi tạo trước khi sắp! Nếu không gặp null pointer exception.

DuckComparerBySize sizeComparer = new DuckComparerBySize();

</template>
</Parallel>

```
ducks.Sort(sizeComparer); PrintDucks(ducks);
```

<Parallel>
<template #en>

Add this code to your program's Main() method to see how the ducks get sorted.

You'll pass Sort() a reference to the new DuckComparerBySize object as its parameter.

Sorted smallest to biggest....

</template>
<template #vi>

Thêm code vào Main() xem vịt sắp thế nào. / Truyền Sort() tham chiếu tới DuckComparerBySize mới.

Sắp từ nhỏ đến lớn....

</template>
</Parallel>

<figure id="fig-08-041" data-figs="8.41">
  <img src="/figs-vi/ch08/fig-08-041.jpg" alt="Fig. 8.41" />
  <figcaption><strong>Fig. 8.41</strong> Figure from Chapter 8: Enums and collections — Create an instance of your comparer object<br><strong>Hình 8.41</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Tạo instance của đối tượng so sánh</figcaption>
</figure>

<h2><span class="hh-en">Multiple IComparer implementations, multiple ways to sort your objects</span> <span class="hh-vi">Nhiều IComparer, nhiều cách sắp xếp đối tượng</span></h2>

<Parallel>
<template #en>

You can create multiple IComparer&lt;Duck&gt; classes with different sorting logic to sort the ducks in different ways. Then you can use the comparer you want when you need to sort in that particular way. Here's another duck comparer implementation to add to your project: class DuckComparerByKind : IComparer&lt;Duck&gt; { public int Compare(Duck x, Duck y) {

</template>
<template #vi>

Bạn tạo nhiều lớp IComparer&lt;Duck&gt; với logic khác nhau để sắp khác cách, dùng cái phù hợp lúc cần. Đây là thêm một comparer: class DuckComparerByKind : IComparer&lt;Duck&gt; { public int Compare(Duck x, Duck y) {

</template>
</Parallel>

```
if (x.Kind < y.Kind) return -1; if (x.Kind > y.Kind) return 1; else return 0; }
```

<Parallel>
<template #en>

This comparer sorts by duck type. Remember, when you compare the enum Kind, you're comparing their index values.

We compared the ducks' Kind properties, so the ducks are sorted based on the index value of the Kind property, a KindOfDuck enum.

Notice how "greater than" and "less than" have a different meaning here. We used &lt; and &gt; to compare enum index values, which lets us put the ducks in order.

} So Mallard comes before Muscovy, which comes before Decoy.

Here's an example of how enums and Lists work together. Enums stand in for numbers, and are used in sorting of lists.

DuckComparerByKind kindComparer = new DuckComparerByKind(); ducks.Sort(kindComparer);

PrintDucks(ducks);

More duck sorting code for your Main() method.

Sorted by kind of duck...

</template>
<template #vi>

Comparer này sắp theo loại vịt. Nhớ khi so sánh enum Kind là so sánh chỉ số.

Ta so sánh Kind nên vịt sắp theo chỉ số của KindOfDuck.

Chú ý "lớn hơn" và "nhỏ hơn" ở đây khác: dùng &lt; và &gt; so sánh chỉ số enum để xếp thứ tự.

} Nên Mallard đứng trước Muscovy, trước Decoy.

Ví dụ enum và List phối hợp: enum thay số, dùng trong sắp xếp list.

DuckComparerByKind kindComparer = new DuckComparerByKind(); ducks.Sort(kindComparer);

PrintDucks(ducks);

Thêm code sắp cho Main().

Sắp theo loại vịt...

</template>
</Parallel>

<figure id="fig-08-042" data-figs="8.42">
  <img src="/figs-vi/ch08/fig-08-042.jpg" alt="Fig. 8.42" />
  <figcaption><strong>Fig. 8.42</strong> Figure from Chapter 8: Enums and collections — Multiple IComparer implementations, multiple ways to sort your objects<br><strong>Hình 8.42</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Nhiều IComparer, nhiều cách sắp xếp đối tượng</figcaption>
</figure>

<h2><span class="hh-en">IComparer can do complex comparisons</span> <span class="hh-vi">IComparer làm được phép so sánh phức tạp</span></h2>

<Parallel>
<template #en>

One advantage to creating a separate class for sorting your ducks is that you can build more complex logic into that class-and you can add members that help determine how the list gets sorted.

If you don't provide Sort() with an IComparer&lt;T&gt; object , it uses a default one that can sort value types or compare references. Flip to Leftover #6 in the Appendix to learn a little more about comparing objects.

Here's a more complex class to compare ducks. Its Compare() method takes the same parameters, but it looks at the public SortBy field to determine how to sort the ducks.

This if statement checks the SortBy field. If it's set to SizeThenKind, then it first sorts the ducks by size, and then within each size it'll sort the ducks by their kind.

</template>
<template #vi>

Lợi ích của lớp riêng để sắp là xây logic phức tạp hơn, thêm thành viên quyết định cách sắp.

Nếu không truyền IComparer&lt;T&gt; cho Sort(), nó dùng mặc định sắp kiểu giá trị hay so sánh tham chiếu. Xem Leftover #6 phụ lục để biết thêm về so sánh đối tượng.

Đây là lớp phức tạp hơn: Compare() cùng tham số, nhưng xem trường public SortBy để quyết định cách sắp.

Lệnh if kiểm tra SortBy. Nếu SizeThenKind, sắp theo kích cỡ trước, rồi trong mỗi cỡ sắp theo loại.

</template>
</Parallel>

<Parallel>
<template #en>

Instead of just returning 0 if the two ducks are the same size, the comparer checks their kind, and only returns 0 if the two ducks are both the same size and the same kind.

If SortBy isn't set to SizeThenKind, then the comparer first sorts by the kind of duck. If the two ducks are the same kind, then it compares their size.

</template>
<template #vi>

Thay vì trả 0 khi hai vịt cùng cỡ, comparer kiểm tra loại, chỉ trả 0 khi cùng cỡ VÀ cùng loại.

Nếu SortBy không phải SizeThenKind, sắp theo loại trước; cùng loại thì so sánh kích cỡ.

</template>
</Parallel>

<figure id="fig-08-043" data-figs="8.43">
  <img src="/figs-vi/ch08/fig-08-043.jpg" alt="Fig. 8.43" />
  <figcaption><strong>Fig. 8.43</strong> Figure from Chapter 8: Enums and collections — IComparer can do complex comparisons<br><strong>Hình 8.43</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — IComparer làm được phép so sánh phức tạp</figcaption>
</figure>

<Parallel>
<template #en>

Here's how we'd use this comparer object. First we'd instantiate it as usual. Then we can set the object's SortBy field before calling ducks.Sort(). Now you can change the way the list sorts its ducks just by changing one field in the object. Add this code to the end of your Main() method. Now it sorts and re-sorts the list a bunch of times!

</template>
<template #vi>

Cách dùng comparer này: khởi tạo như thường, đặt SortBy trước khi gọi ducks.Sort(). Chỉ đổi một trường mà đổi cả cách sắp. Thêm cuối Main(). Giờ sắp lại nhiều lần!

</template>
</Parallel>

```
enum SortCriteria { SizeThenKind, KindThenSize, } class DuckComparer : IComparer<Duck> { public SortCriteria SortBy = SortCriteria.SizeThenKind; public int Compare(Duck x, Duck y) { if (SortBy == SortCriteria.SizeThenKind) if (x.Size > y.Size) return 1; else if (x.Size < y.Size) return -1; else if (x.Kind > y.Kind) return 1; else if (x.Kind < y.Kind) return -1; else return 0; else if (x.Kind > y.Kind) return 1; else if (x.Kind < y.Kind) return -1; else if (x.Size > y.Size) return 1; else if (x.Size < y.Size) return -1; else return 0; } } DuckComparer comparer = new DuckComparer(); comparer.SortBy = SortCriteria.KindThenSize; ducks.Sort(comparer); PrintDucks(ducks); comparer.SortBy = SortCriteria.SizeThenKind; ducks.Sort(comparer); This enum tells the object which way to sort the ducks.
```

```
PrintDucks(ducks);
```

<figure id="fig-08-044" data-figs="8.44">
  <img src="/figs-vi/ch08/fig-08-044.jpg" alt="Fig. 8.44" />
  <figcaption><strong>Fig. 8.44</strong> Figure from Chapter 8: Enums and collections — IComparer can do complex comparisons<br><strong>Hình 8.44</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — IComparer làm được phép so sánh phức tạp</figcaption>
</figure>

<figure id="fig-08-045" data-figs="8.45">
  <img src="/figs-vi/ch08/fig-08-045.jpg" alt="Fig. 8.45" />
  <figcaption><strong>Fig. 8.45</strong> Figure from Chapter 8: Enums and collections — IComparer can do complex comparisons<br><strong>Hình 8.45</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — IComparer làm được phép so sánh phức tạp</figcaption>
</figure>

<h2><span class="hh-en">Overriding a ToString() method lets an object describe itself</span> <span class="hh-vi">Ghi đè ToString() để đối tượng tự mô tả</span></h2>

<Parallel>
<template #en>

Every .NET object has a method called ToString() that converts it to a string. By default, it just returns the name of your class (MyProject.Duck). The method is inherited from Object (remember, that's the base class for every object). This is a really useful method, and it's used a lot. For example, the + operator to concatenate strings automatically calls an object's ToString() method. And Console.WriteLine() or String.Format() will automatically call it when you pass objects to them, which can really come in handy when you want to turn an object into a string.

Go back to your duck sorting program. Put a breakpoint in the Main() method anywhere after the list is initialized and debug your program. Then hover over any ducks variable so it shows the value in a window. Any time you look at a variable in the debugger that's got a reference to a List, you can explore the contents of it by clicking the + button:

</template>
<template #vi>

Mọi đối tượng .NET có ToString() đổi thành chuỗi. Mặc định trả tên lớp (MyProject.Duck), kế thừa từ Object (lớp cơ sở của mọi đối tượng). Rất hữu ích, dùng nhiều: toán tử + nối chuỗi tự gọi ToString(), Console.WriteLine() hay String.Format() cũng tự gọi khi truyền đối tượng.

Về chương trình vịt: đặt breakpoint trong Main() sau khi khởi tạo list, debug, rê chuột lên biến ducks xem giá trị. Nhìn biến chứa tham chiếu List trong debugger, bấm + để mở nội dung:

</template>
</Parallel>

<figure id="fig-08-046" data-figs="8.46">
  <img src="/figs-vi/ch08/fig-08-046.jpg" alt="Fig. 8.46" />
  <figcaption><strong>Fig. 8.46</strong> Figure from Chapter 8: Enums and collections — Overriding a ToString() method lets an object describe itself<br><strong>Hình 8.46</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Ghi đè ToString() để đối tượng tự mô tả</figcaption>
</figure>

<Parallel>
<template #en>

Hmm, that's not as useful as we'd hoped. You can see that there are six Duck objects in the list ("MyProject" is the namespace we used). If you click the + button next to a duck, you can see its Kind and Size values. But wouldn't it be easier if you could see all of them at once?

So instead of passing a value to Console.WriteLine(), String.Format(), etc., you can pass an object-its ToString() method is called automatically. That also works with value types like ints and enums, too!

Luckily, ToString() is a virtual method on Object, the base class of every object. So all you need to do is override the ToString() method-and when you do, you'll see the results immediately in the IDE's Watch window! Open up your Duck class and start adding a new method by typing override. As soon as you press space, the IDE will show you the methods you can override:

Click on ToString() to tell the IDE to add a new ToString() method. Replace the contents so it looks like this:

</template>
<template #vi>

Hmm, chưa hữu ích lắm. Thấy sáu đối tượng Duck trong list ("MyProject" là namespace). Bấm + cạnh một vịt thấy Kind và Size. Nhưng xem hết cùng lúc tiện hơn phải không?

Nên thay vì truyền giá trị cho Console.WriteLine(), String.Format()..., truyền đối tượng — ToString() tự gọi. Cũng áp dụng cho kiểu giá trị như int, enum!

May là ToString() là virtual trên Object, nên chỉ cần ghi đè — kết quả hiện ngay trong Watch. Mở Duck gõ override, nhấn cách, IDE hiện phương thức ghi đè:

Nhấp ToString(), sửa nội dung:

</template>
</Parallel>

<figure id="fig-08-047" data-figs="8.47">
  <img src="/figs-vi/ch08/fig-08-047.jpg" alt="Fig. 8.47" />
  <figcaption><strong>Fig. 8.47</strong> Figure from Chapter 8: Enums and collections — Overriding a ToString() method lets an object describe itself<br><strong>Hình 8.47</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Ghi đè ToString() để đối tượng tự mô tả</figcaption>
</figure>

```
public override string ToString() { return "A " + Size + " inch " + Kind.ToString(); }
```

<Parallel>
<template #en>

Run your program and look at the list again. Now the IDE shows you the contents of your Duck objects!

When the IDE's debugger shows you an object, it calls the object's ToString() method and shows you its contents.

</template>
<template #vi>

Chạy lại xem list. Giờ IDE hiện nội dung đối tượng Duck! / Khi debugger hiển thị đối tượng, nó gọi ToString() và hiện kết quả.

</template>
</Parallel>

<figure id="fig-08-048" data-figs="8.48">
  <img src="/figs-vi/ch08/fig-08-048.jpg" alt="Fig. 8.48" />
  <figcaption><strong>Fig. 8.48</strong> Figure from Chapter 8: Enums and collections — Overriding a ToString() method lets an object describe itself<br><strong>Hình 8.48</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Ghi đè ToString() để đối tượng tự mô tả</figcaption>
</figure>

<h2><span class="hh-en">Update your foreach loops to let your Ducks and Cards print themselves</span> <span class="hh-vi">Cập nhật foreach để Duck và Card tự in ra</span></h2>

<Parallel>
<template #en>

You've seen two different examples of programs looping through a list of objects and calling Console. WriteLine() to print a line to the console for each object-like this foreach loop that prints every card in a List&lt;Card&gt;:

</template>
<template #vi>

Bạn thấy hai ví dụ lặp qua list đối tượng gọi Console.WriteLine() in từng dòng — như foreach này in mỗi lá trong List&lt;Card&gt;:

</template>
</Parallel>

```
foreach (Card card in cards) { Console.WriteLine(card.Name); } The PrintDucks() method did something similar for Duck objects in a List: This is a pretty common thing to do with objects. But now that your Duck has a ToString() method, your PrintDucks() method should take advantage of it: public static void PrintDucks(List<Duck> ducks) { foreach (Duck duck in ducks) { Console.WriteLine(duck); } Console.WriteLine("End of ducks!"); } foreach (Duck duck in ducks) { Console.WriteLine(duck.Size.ToString() + "-inch " + duck.Kind.ToString()); } If you pass Console.WriteLine() a reference to an object, it will call that object's ToString() method automatically. You can also leave off ".ToString()" and the + operator will call it automatically.
```

<Parallel>
<template #en>

Add this to your Ducks program and run it again. It prints the same output. And now if you want to add, say, a Gender property to your Duck object, you just have to update the ToString() method, and everything that uses it (including the PrintDucks() method) will reflect that change.

</template>
<template #vi>

Thêm vào chương trình Duck chạy lại, kết quả y hệt. Giờ muốn thêm thuộc tính Gender chẳng hạn, chỉ sửa ToString(), mọi thứ dùng nó (kể cả PrintDucks()) cập nhật theo.

</template>
</Parallel>

<h2><span class="hh-en">Add a ToString() method to your Card object, too</span> <span class="hh-vi">Thêm ToString() vào Card nữa</span></h2>

<Parallel>
<template #en>

Your Card object already has a Name property that returns the name of the card:

</template>
<template #vi>

Đối tượng Card đã có thuộc tính Name trả tên lá bài:

</template>
</Parallel>

```
public string Name { get { return Value.ToString() + " of " + Suit.ToString(); } }
```

<Parallel>
<template #en>

You're still allowed to call ToString() like this, but now you know it's not necessary in this case, because + calls it automatically.

That's exactly what its ToString() method should do. So add a ToString() method to the Card class:

</template>
<template #vi>

Vẫn gọi ToString() được, nhưng giờ biết không cần vì + tự gọi. / Đó đúng là việc ToString() nên làm. Thêm ToString() vào Card:

</template>
</Parallel>

```
public override string ToString() { return Name; }
```

<Parallel>
<template #en>

Now your programs that use Card objects will be easier to debug.

ToString() is useful for a lot more than just making your objects easier to identify in the IDE. Keep your eyes open over the next few chapters, and you'll see how useful it is for every object to have a way to convert itself to a string. That's why every object has a ToString() method.

</template>
<template #vi>

Giờ chương trình dùng Card dễ debug hơn.

ToString() còn hữu ích hơn nhiều việc nhận diện trong IDE. Mấy chương tới để ý xem tiện thế nào khi mỗi đối tượng biết tự chuyển thành chuỗi. Đó là lý do mọi đối tượng đều có ToString().

</template>
</Parallel>

<h2><span class="hh-en">When you write a foreach loop, you're using IEnumerable&lt;T&gt;</span> <span class="hh-vi">Khi viết foreach, bạn đang dùng IEnumerable&lt;T&gt;</span></h2>

<Parallel>
<template #en>

Go to the IDE, find a List&lt;Duck&gt; variable, and use IntelliSense to take a look at its GetEnumerator() method. Start typing ".GetEnumerator" and see what comes up: Add a line to create a new array of Duck objects: Duck[] duckArray = new Duck[6]; Then type duckArray.GetEnumerator-the array also has a GetEnumerator() method. That's because all Lists, and arrays implement an interface called IEnumerable&lt;T&gt;, which contains one method. That method, GetEnumerator(), returns an Enumerator object. It's the Enumerator object that provides the machinery that lets you loop through a list in order. Here's a foreach loop that loops through a List&lt;Duck&gt; with a variable called duck: foreach (Duck duck in ducks) { Console.WriteLine(duck); } And here's what that loop is actually doing behind the scenes: IEnumerator&lt;Duck&gt; enumerator = ducks.GetEnumerator(); while (enumerator.MoveNext()) { Duck duck = enumerator.Current; Console.WriteLine(duck); } IDisposable disposable = enumerator as IDisposable; if (disposable != null) disposable.Dispose(); (Don't worry about the last two lines for now. You'll learn about IDisposable in Chapter 9.) Those two loops print out the same ducks. You can see this for yourself by running both of them; they'll both have the same output. Here's what's going on. When you're looping through a list or array (or any other collection), the MoveNext() method returns true if there's another element in the list, or false if the enumerator has reached the end of the list. The Current property always returns a reference to the current element. Add it all together, and you get a foreach loop! What do you think would happen during a foreach loop if your ToString() When a collection implements IEnumerable&lt;T&gt;, it's giving you a way to write a loop that goes through its contents in order. Try experimenting with this by changing your Duck's ToString() to increment the Size property. Debug your program and hover over a Duck. Then do it again. Remember, each time you do it, the IDE calls its ToString() method. Collection initializers work with ANY IEnumerable&lt;T&gt; class-as long as it also has a method called Add(). Technically, there's a little more than this, but you get the idea.... method changes one of the object's fields?

</template>
<template #vi>

Vào IDE tìm biến List&lt;Duck&gt;, dùng IntelliSense xem GetEnumerator(). Gõ ".GetEnumerator" xem hiện gì: Thêm dòng tạo mảng Duck[] duckArray = new Duck[6]; Rồi gõ duckArray.GetEnumerator — mảng cũng có GetEnumerator() vì mọi List và mảng triển khai IEnumerable&lt;T&gt; với một phương thức GetEnumerator() trả Enumerator. Chính Enumerator cung cấp cơ chế duyệt tuần tự. Foreach: foreach (Duck duck in ducks) { Console.WriteLine(duck); } Thực tế ở phía sau: IEnumerator&lt;Duck&gt; enumerator = ducks.GetEnumerator(); while (enumerator.MoveNext()) { Duck duck = enumerator.Current; Console.WriteLine(duck); } IDisposable disposable = enumerator as IDisposable; if (disposable != null) disposable.Dispose(); (Đừng lo hai dòng cuối, học IDisposable ở Chương 9.) Hai vòng in cùng vịt. MoveNext() trả true nếu còn phần tử, false nếu hết. Current trả tham chiếu phần tử hiện tại. Ghép lại thành foreach! Khi collection triển khai IEnumerable&lt;T&gt;, nó cho cách duyệt tuần tự. Thử đổi ToString() của Duck để tăng Size, debug rê lên Duck rồi... (đã cắt bớt)

</template>
</Parallel>

<figure id="fig-08-049" data-figs="8.49">
  <img src="/figs-vi/ch08/fig-08-049.jpg" alt="Fig. 8.49" />
  <figcaption><strong>Fig. 8.49</strong> Figure from Chapter 8: Enums and collections — When you write a foreach loop, you're using IEnumerable&lt;T&gt;<br><strong>Hình 8.49</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Khi viết foreach, bạn đang dùng IEnumerable&lt;T&gt;</figcaption>
</figure>

<h2><span class="hh-en">You can upcast an entire list using IEnumerable</span> <span class="hh-vi">Ép lên cả danh sách qua IEnumerable</span></h2>

<Parallel>
<template #en>

Remember how you can upcast any object to its superclass? Well, when you've got a List of objects, you can upcast the entire list at once. It's called covariance, and all you need for it is an IEnumerable&lt;T&gt; interface reference.

Create a Console Application and add a base class, Bird (for Duck to extend), and a Penguin class. We'll use the ToString() method to make it easy to see which class is which.

</template>
<template #vi>

Nhớ ép lên mọi đối tượng về lớp cha? Với List, ép lên được cả danh sách một lúc. Gọi là covariance, chỉ cần tham chiếu giao diện IEnumerable&lt;T&gt;.

Tạo Console Application, thêm lớp cơ sở Bird (để Duck mở rộng) và lớp Penguin. Dùng ToString() để dễ phân biệt.

</template>
</Parallel>

```
class Bird { public string Name { get; set; } public virtual void Fly() { Console.WriteLine("Flap, flap"); } public override string ToString() { return "A bird named " + Name; } }
```

```
class Penguin : Bird { public override void Fly() { Console.WriteLine("Penguins can't fly!"); } public override string ToString() { return "A penguin named " + base.Name; } }
```

<figure id="fig-08-050" data-figs="8.50">
  <img src="/figs-vi/ch08/fig-08-050.jpg" alt="Fig. 8.50" />
  <figcaption><strong>Fig. 8.50</strong> Figure from Chapter 8: Enums and collections — You can upcast an entire list using IEnumerable<br><strong>Hình 8.50</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Ép lên cả danh sách qua IEnumerable</figcaption>
</figure>

<Parallel>
<template #en>

Here's a Bird class, and a Penguin class that inherits from it. Add them to a new Console Application project, then copy your existing Duck class into it. Just change its declaration so that it extends Bird.

</template>
<template #vi>

Đây là Bird và Penguin kế thừa từ nó. Thêm vào Console Application mới, chép Duck vào, đổi khai báo để mở rộng Bird.

</template>
</Parallel>

```
class Duck : Bird, IComparable<Duck> { // The rest of the class is the same }
```

<Parallel>
<template #en>

Copy the same collection initializer you've been using to initialize your List of ducks.

Here are the first few lines of your Main() method to initialize your list and then upcast it.

</template>
<template #vi>

Chép lại collection initializer để khởi tạo List vịt. / Đây là vài dòng đầu Main() khởi tạo rồi ép lên.

</template>
</Parallel>

```
List<Duck> ducks = new List<Duck>() { /* initialize your list as usual */ } IEnumerable<Bird> upcastDucks = ducks;
```

<Parallel>
<template #en>

Take a close look at that last line of code. You're taking a reference to your List&lt;Duck&gt; and assigning it to an IEnumerable&lt;Bird&gt; interface variable. Debug through it, and you'll see it's pointing to the same object.

</template>
<template #vi>

Nhìn kỹ dòng cuối: gán tham chiếu List&lt;Duck&gt; vào biến giao diện IEnumerable&lt;Bird&gt;. Debug sẽ thấy cùng trỏ một đối tượng.

</template>
</Parallel>

<h2><span class="hh-en">Combine your birds into a single list</span> <span class="hh-vi">Gộp các loài chim vào một danh sách</span></h2>

<Parallel>
<template #en>

Covariance is really useful when you want to take a collection of objects and add them to a more general list. Here's an example: if you have a list of Bird obects, you can add your Duck list to it in one easy step. Here's an example that uses the List.AddRange() method, which you can use to add the contents of one list into another.

</template>
<template #vi>

Covariance hữu ích khi lấy tập hợp thêm vào danh sách tổng quát hơn. Ví dụ có list Bird, thêm list Duck vào một bước bằng AddRange().

</template>
</Parallel>

```
380 Chapter 8 List<Bird> birds = new List<Bird>(); birds.Add(new Bird() { Name = "Feathers" }); birds.AddRange(upcastDucks); birds.Add(new Penguin() { Name = "George" }); foreach (Bird bird in birds) { Console.WriteLine(bird); } Once the ducks were upcast into an IEnumerable<Bird>, you could add them to a list of Bird objects.
```

<figure id="fig-08-051" data-figs="8.51">
  <img src="/figs-vi/ch08/fig-08-051.jpg" alt="Fig. 8.51" />
  <figcaption><strong>Fig. 8.51</strong> Figure from Chapter 8: Enums and collections — Combine your birds into a single list<br><strong>Hình 8.51</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Gộp các loài chim vào một danh sách</figcaption>
</figure>

<h2><span class="hh-en">You can build your own overloaded methods</span> <span class="hh-vi">Bạn tự xây phương thức nạp chồng được</span></h2>

<Parallel>
<template #en>

You've been using overloaded methods and even an overloaded constructor that were part of the built-in .NET Framework classes and objects, so you can already see how useful they are. Wouldn't it be cool if you could build overloaded methods into your own classes? Well, you can-and it's easy! All you need to do is write two or more methods that have the same name but take different parameters.

</template>
<template #vi>

Bạn đã dùng phương thức và hàm khởi tạo nạp chồng của .NET, thấy tiện rồi. Xây được trong lớp mình không? Có, dễ! Chỉ cần viết hai hay nhiều phương thức cùng tên nhưng tham số khác nhau.

</template>
</Parallel>

<Parallel>
<template #en>

You can also use a using statement instead of changing the namespace. If you want to learn more about namespaces, take a minute and flip to Leftover #3 in the appendix.

</template>
<template #vi>

Cũng dùng lệnh using thay đổi namespace. Muốn thêm về namespace, lật Leftover #3 phụ lục.

</template>
</Parallel>

<figure id="fig-08-052" data-figs="8.52">
  <img src="/figs-vi/ch08/fig-08-052.jpg" alt="Fig. 8.52" />
  <figcaption><strong>Fig. 8.52</strong> Figure from Chapter 8: Enums and collections — You can build your own overloaded methods<br><strong>Hình 8.52</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Bạn tự xây phương thức nạp chồng được</figcaption>
</figure>

<h2><span class="hh-en">Create a new Console Application project and add the Card class to it.</span> <span class="hh-vi">Tạo Console Application mới và thêm lớp Card.</span></h2>

<Parallel>
<template #en>

You can do this easily by right-clicking on the project in the Solution Explorer and selecting Existing Item from the Add menu. The IDE will make a copy of the class and add it to the project. The file will still have the namespace from the old project, so go to the top of the Card.cs file and change the namespace line to match the name of the new project you created. Then do the same for the Values and Suits enums.

</template>
<template #vi>

Chuột phải dự án trong Solution Explorer, Add→Existing Item. IDE chép lớp vào dự án. Tệp vẫn giữ namespace cũ, nên mở Card.cs đổi dòng namespace cho khớp dự án mới. Làm tương tự cho enum Values, Suits.

</template>
</Parallel>

<h2><span class="hh-en">Add some new overloaded methods to the Card class. 2</span> <span class="hh-vi">Thêm phương thức nạp chồng vào Card. 2</span></h2>

<Parallel>
<template #en>

If you don't do this, you'll only be able to access the Card class by specifying its namespace (like oldnamespace.Card).

Create two static DoesCardMatch() methods. The first one should check a card's suit. The second should check its value. Both return true only if the card matches.

</template>
<template #vi>

Nếu không, chỉ truy cập Card được bằng tên đầy đủ (oldnamespace.Card). / Tạo hai phương thức static DoesCardMatch(): một kiểm tra chất, một kiểm tra điểm. Chỉ trả true khi khớp.

</template>
</Parallel>

```
public static bool DoesCardMatch(Card cardToCheck, Suits suit) { if (cardToCheck.Suit == suit) { return true; } else { return false; } } public static bool DoesCardMatch(Card cardToCheck, Values value) { if (cardToCheck.Value == value) { return true; } else { return false; } } Overloaded methods don't have to be static, but it's good to get a little more practice writing static methods.
```

<h2><span class="hh-en">Add code to Main() to use the new methods. 3</span> <span class="hh-vi">Thêm code vào Main() dùng các phương thức mới. 3</span></h2>

<Parallel>
<template #en>

Add this code to the Main() method in Program.cs:

</template>
<template #vi>

Thêm code vào Main() trong Program.cs:

</template>
</Parallel>

```
Card cardToCheck = new Card(Suits.Clubs, Values.Three);
```

```
bool doesItMatch = Card.DoesCardMatch(cardToCheck, Suits.Hearts); Console.WriteLine(doesItMatch);
```

<Parallel>
<template #en>

As soon as you type DoesCardMatch( the IDE will show you that you really did build an overloaded method:

Take a minute and play around with the two methods so you can get used to overloading.

</template>
<template #vi>

Vừa gõ DoesCardMatch( IDE hiện bạn đã xây phương thức nạp chồng: / Dành chút chơi với hai phương thức để quen overloading.

</template>
</Parallel>

<figure id="fig-08-053" data-figs="8.53">
  <img src="/figs-vi/ch08/fig-08-053.jpg" alt="Fig. 8.53" />
  <figcaption><strong>Fig. 8.53</strong> Figure from Chapter 8: Enums and collections — Add code to Main() to use the new methods. 3<br><strong>Hình 8.53</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Thêm code vào Main() dùng các phương thức mới. 3</figcaption>
</figure>

<h2><span class="hh-en">Build the Deck class. 2</span> <span class="hh-vi">Xây lớp Deck. 2</span></h2>

<Parallel>
<template #en>

When you have the declarations for a class without the implementation, it's called a "skeleton."

Here's the skeleton for the Deck class. We've filled in several of the methods for you. You'll need to finish it by writing the Shuffle() and GetCardNames() methods, and you'll have to get the Sort() method to work. We also added two useful overloaded constructors: one that creates a complete deck of 52 cards, and another that takes an array of Card objects and loads them into the deck.

</template>
<template #vi>

Khai báo lớp mà không có triển khai gọi là "bộ khung" (skeleton). / Đây là skeleton của Deck, chúng tôi điền vài phương thức. Bạn hoàn thiện Shuffle() và GetCardNames(), làm Sort() chạy. Thêm hai hàm khởi tạo nạp chồng: một tạo bộ 52 lá, một nhận mảng Card nạp vào bộ.

</template>
</Parallel>

```
class Deck { private List<Card> cards; private Random random = new Random(); public Deck() { cards = new List<Card>(); for (int suit = 0; suit <= 3; suit++) for (int value = 1; value <= 13; value++) cards.Add(new Card((Suits)suit, (Values)value)); } public Deck(IEnumerable<Card> initialCards) { cards = new List<Card>(initialCards); } public int Count { get { return cards.Count; } } public void Add(Card cardToAdd) { cards.Add(cardToAdd); } public Card Deal(int index) { Card CardToDeal = cards[index]; cards.RemoveAt(index); return CardToDeal; } public void Shuffle() { // this method shuffles the cards by rearranging them in a random order } public IEnumerable<string> GetCardNames() { // this method returns a string array that contains each card's name } public void Sort() { cards.Sort(new CardComparer_bySuit()); } } Hint: the ListBox control's SelectedIndex property will be the same as the index of the card in the list. You can pass it directly to the Deal() method. If no card is selected, it'll be less than zero. In that case, the moveToDeck button should do nothing. Another hint: the form makes it really easy to test your Shuffle() method. Keep clicking the "Reset Deck #1" button until you get a three-card deck. That'll make it easy to see if your shuffling code works. Deck Count Add() Deal() GetCardNames() Shuffle() Sort() If you don't pass parameters into the constructor, it creates a complete deck of 52 cards. This overloaded constructor takes one parameter-an array of cards, which it loads as the initial deck. The Deck stores its cards in a List-but it keeps it private to make sure it's well encapsulated. The Deal method deals one card out of the deck-it removes the Card object from the deck and returns a reference to it. You can deal from the top of the deck by passing it 0, or deal from the middle by passing it the index of the card to deal. You'll need to write the Shuffle() method and the GetCardNames() method, and add a class that implements IComparer to make the Sort() method work. And you'll need to add the Card class you already wrote. If you use Add Existing Item to add it, don't forget to change its namespace. The parameter has the type IEnumerable<Card>, which lets you pass any collection into the constructor, not just a List<T> or an array. Again, even though GetCardNames() returns an array, we expose IEnumerable<string>.
```

<figure id="fig-08-054" data-figs="8.54">
  <img src="/figs-vi/ch08/fig-08-054.jpg" alt="Fig. 8.54" />
  <figcaption><strong>Fig. 8.54</strong> Figure from Chapter 8: Enums and collections — Build the Deck class. 2<br><strong>Hình 8.54</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Xây lớp Deck. 2</figcaption>
</figure>

<Parallel>
<template #en>

Build a class to store a deck of cards, along with a form that uses it.

</template>
<template #vi>

Xây lớp lưu bộ bài, cùng biểu mẫu dùng nó.

</template>
</Parallel>

```
class Deck { private List<Card> cards; private Random random = new Random(); public Deck() { cards = new List<Card>(); for (int suit = 0; suit <= 3; suit++) for (int value = 1; value <= 13; value++) cards.Add(new Card((Suits)suit, (Values)value)); } public Deck(IEnumerable<Card> initialCards) { cards = new List<Card>(initialCards); } public int Count { get { return cards.Count; } } public void Add(Card cardToAdd) { cards.Add(cardToAdd); } public Card Deal(int index) { Card CardToDeal = cards[index]; cards.RemoveAt(index); return CardToDeal; } public void Shuffle() { List<Card> newCards = new List<Card>(); while (cards.Count > 0) { int CardToMove = random.Next(cards.Count); newCards.Add(cards[CardToMove]); cards.RemoveAt(CardToMove); } cards = newCards; } public IEnumerable<string> GetCardNames() { string[] CardNames = new string[cards.Count]; for (int i = 0; i < cards.Count; i++) CardNames[i] = cards[i].Name; return CardNames; } public void Sort() { cards.Sort(new CardComparer_bySuit()); } } Here's the constructor that creates a complete deck of 52 cards. It uses a nested for loop. The outside one loops through the four suits. That means the inside loop that goes through the 13 values runs four separate times, once per suit. Here's the other constructor-this class has two overloaded constructors, each with different parameters. The Add and Deal methods are pretty straightforward-they use the methods for the Cards list. The Deal method removes a card from the list, and the Add method adds a card to the list. Your GetCardNames() method needs to create an array that's big enough to hold all the card names. This one uses a for loop, but it could also use foreach. The Shuffle() method creates a new instance of List<Card> called newCards. Then it pulls random cards out of the cards field and sticks them in newCards until cards is empty. Once it's done, it resets the cards field to point to the new instance. The old instance won't have any more references pointing to it, so it'll get collected by the garbage collector.
```

```
class CardComparer_bySuit : IComparer<Card> { public int Compare(Card x, Card y) { if (x.Suit > y.Suit) return 1; if (x.Suit < y.Suit) return -1; if (x.Value > y.Value) return 1; if (x.Value < y.Value) return -1; return 0; } } Deck deck1; Deck deck2; Random random = new Random(); public Form1() { InitializeComponent(); ResetDeck(1); ResetDeck(2); RedrawDeck(1); RedrawDeck(2); } private void ResetDeck(int deckNumber) { if (deckNumber == 1) { int numberOfCards = random.Next(1, 11); deck1 = new Deck(new Card[] { }); for (int i = 0; i < numberOfCards; i++) deck1.Add(new Card((Suits)random.Next(4), (Values)random.Next(1, 14))); deck1.Sort(); } else deck2 = new Deck(); } To reset deck #1, this method first uses random.Next() to pick how many cards will go into the deck, and then creates a new empty deck. It uses a for loop to add that many random cards. It finishes off by sorting the deck. Resetting deck #2 is easy-just create a new instance of Deck(). The form's constructor needs to reset the two decks, and then it draws them. Sorting by suit is a lot like sorting by value. The only difference is that in this case the suits are compared first, and then the values are compared only if the suits match. We're not done yet-flip the page! Instead of using if/else if, we used a series of if statements. This works because each if statement only executes if the previous one didn't-otherwise, the previous one would have returned. You've already got the RedrawDeck() method from the instructions.
```

<figure id="fig-08-055" data-figs="8.55">
  <img src="/figs-vi/ch08/fig-08-055.jpg" alt="Fig. 8.55" />
  <figcaption><strong>Fig. 8.55</strong> Figure from Chapter 8: Enums and collections — Build the Deck class. 2<br><strong>Hình 8.55</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Xây lớp Deck. 2</figcaption>
</figure>

<h2><span class="hh-en">Use a dictionary to store keys and values</span> <span class="hh-vi">Dùng dictionary lưu khóa và giá trị</span></h2>

<Parallel>
<template #en>

A list is like a big long page full of names. But what if you also want, for each name, an address? Or for every car in the garage list, you want details about that car? You need a dictionary. A dictionary lets you take a special value-the key-and associate that key with a bunch of data-the value. And one more thing: a specific key can only appear once in any dictionary.

Here's how you declare a Dictionary in C#:

</template>
<template #vi>

List như trang danh sách tên dài. Nhưng muốn mỗi tên có địa chỉ? Mỗi xe trong danh sách có chi tiết? Cần dictionary. Dictionary lấy một giá trị đặc biệt — khóa (key) — gắn với dữ liệu — giá trị (value). Một khóa chỉ xuất hiện một lần.

Khai báo Dictionary trong C#:

</template>
</Parallel>

<figure id="fig-08-056" data-figs="8.56">
  <img src="/figs-vi/ch08/fig-08-056.jpg" alt="Fig. 8.56" />
  <figcaption><strong>Fig. 8.56</strong> Figure from Chapter 8: Enums and collections — Use a dictionary to store keys and values<br><strong>Hình 8.56</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Dùng dictionary lưu khóa và giá trị</figcaption>
</figure>

<h2><span class="hh-en">Dictionary &lt;Tkey, TValue&gt; kv = new Dictionary &lt;TKey, TValue&gt;();</span> <span class="hh-vi">Dictionary &lt;Tkey, TValue&gt; kv = new Dictionary &lt;TKey, TValue&gt;();</span></h2>

<Parallel>
<template #en>

These are like List&lt;T&gt;. The &lt;T&gt; means one type for the key, and another type a type goes in there. So you can declare for the value.

And here's a Dictionary in action: private void button1\_Click(object sender, EventArgs e)

{ The Add() you add keys method is how and values to the dictionary.

} keys, and strings as the value. It's like a Dictionary&lt;string, string&gt; wordDefinition = new Dictionary&lt;string, string&gt;();

These represent types. The first type in the angle brackets is always the key, and the second is always the data.

This dictionary has string values for real dictionary: term, and definition. wordDefinition.Add ("Dictionary", "A book that lists the words of a "

</template>
<template #vi>

Giống List&lt;T&gt;. &lt;T&gt; có một kiểu cho khóa, một kiểu cho giá trị. / Ví dụ Dictionary thực tế: private void button1_Click(object sender, EventArgs e)

{ Add() thêm khóa và giá trị. / } khóa string, giá trị string. Dictionary&lt;string, string&gt; wordDefinition = new Dictionary&lt;string, string&gt;();

Đây là các kiểu: đầu tiên luôn là khóa, thứ hai là dữ liệu. / Như từ điển thật: term, definition. wordDefinition.Add ("Dictionary", "A book that lists the words of a "

</template>
</Parallel>

<Parallel>
<template #en>

+ "language in alphabetical order and gives their meaning"); wordDefinition.Add ("Key", "A thing that provides a means of gaining access to "

+ "our understanding something."); wordDefinition.Add ("Value", "A quantity, number, string, or reference."); if (wordDefinition.ContainsKey("Key")){ MessageBox.Show(wordDefinition["Key"]);

} Here's how you get the value for a key.

It looks kind of like an array index-get the value for the key at this index.

ContainsKey() tells you if a key is in Add() takes a the value. the dictionary. Handy, huh? key, and then

</template>
<template #vi>

+ "language in alphabetical order and gives their meaning"); wordDefinition.Add ("Key", "A thing that provides a means of gaining access to " / + "our understanding something."); wordDefinition.Add ("Value", "A quantity, number, string, or reference."); if (wordDefinition.ContainsKey("Key")){ MessageBox.Show(wordDefinition["Key"]);

} Lấy giá trị theo khóa. / Trông như chỉ số mảng — lấy giá trị tại khóa này. / ContainsKey() báo khóa có trong từ điển không. Add() nhận khóa rồi giá trị. Tiện nhỉ?

</template>
</Parallel>

<h2><span class="hh-en">The dictionary functionality rundown</span> <span class="hh-vi">Tổng quan chức năng dictionary</span></h2>

<Parallel>
<template #en>

Dictionaries are a lot like lists. Both types are flexible in letting you work with lots of data types, and also come with lots of built-in functionality. Here are the basic Dictionary methods:

</template>
<template #vi>

Dictionary giống List: linh hoạt với nhiều kiểu dữ liệu, kèm nhiều chức năng dựng sẵn. Đây là các phương thức cơ bản:

</template>
</Parallel>

<h2><span class="hh-en">±Add an item.</span> <span class="hh-vi">±Thêm một mục.</span></h2>

<Parallel>
<template #en>

You can add an item to a dictionary by passing a key and a value to its Add() method.

</template>
<template #vi>

Thêm mục bằng truyền khóa và giá trị vào Add().

</template>
</Parallel>

```
Dictionary<string, string> myDictionary = new Dictionary<string, string>(); myDictionary.Add("some key", "some value");
```

<h2><span class="hh-en">±Look up a value using its key.</span> <span class="hh-vi">±Tra cứu giá trị bằng khóa.</span></h2>

<Parallel>
<template #en>

The most important thing you'll do with a dictionary is look up values-which makes sense, because you stored those values in a dictionary so you could look them up using their unique keys. For this Dictionary&lt;string, string&gt;, you'll look up values using a string key, and it'll return a string.

</template>
<template #vi>

Việc quan trọng nhất là tra cứu giá trị — cũng lý do bạn lưu vào dictionary để tra bằng khóa duy nhất. Với Dictionary&lt;string, string&gt;, tra bằng khóa string, trả về string.

</template>
</Parallel>

```
string lookupValue = myDictionary["some key"];
```

<h2><span class="hh-en">±Remove an item.</span> <span class="hh-vi">±Xóa một mục.</span></h2>

<Parallel>
<template #en>

Just like a List, you can remove an item from a dictionary using the Remove() method. All you need to pass to the Remove method is the Key value to have both the key and the value removed.

</template>
<template #vi>

Như List, xóa mục bằng Remove(). Chỉ truyền Key, cả khóa và giá trị đều bị xóa.

</template>
</Parallel>

```
myDictionary.Remove("some key");
```

<h2><span class="hh-en">±Get a list of keys.</span> <span class="hh-vi">±Lấy danh sách khóa.</span></h2>

<figure id="fig-08-057" data-figs="8.57">
  <img src="/figs-vi/ch08/fig-08-057.jpg" alt="Fig. 8.57" />
  <figcaption><strong>Fig. 8.57</strong> Figure from Chapter 8: Enums and collections — ±Get a list of keys.<br><strong>Hình 8.57</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — ±Lấy danh sách khóa.</figcaption>
</figure>

<Parallel>
<template #en>

Keys are unique in a Dictionary; any key appears exactly once. Values can appear any number of times-two keys can have the same value. That way, when you look up or remove a key, the Dictionary knows what to remove.

You can get a list of all of the keys in a dictionary using its Keys property and loop through it using a foreach loop. Here's what that would look like: foreach (string key in myDictionary.Keys) { ... };

</template>
<template #vi>

Khóa là duy nhất, mỗi khóa chỉ một lần. Giá trị lặp bao nhiêu cũng được — hai khóa cùng giá trị. Nhờ vậy dictionary biết xóa cái gì. / Lấy danh sách khóa qua Keys, duyệt bằng foreach: foreach (string key in myDictionary.Keys) { ... };

</template>
</Parallel>

<h2><span class="hh-en">±Count the pairs in the dictionary.</span> <span class="hh-vi">±Đếm số cặp trong dictionary.</span></h2>

<Parallel>
<template #en>

The Count property returns the number of key-value pairs that are in the dictionary:

</template>
<template #vi>

Thuộc tính Count trả số cặp khóa-giá trị trong dictionary:

</template>
</Parallel>

```
int howMany = myDictionary.Count;
```

<h2><span class="hh-en">Your key and value can be different types</span> <span class="hh-vi">Khóa và giá trị có thể khác kiểu</span></h2>

<Parallel>
<template #en>

Dictionaries are really versatile and can hold just about anything, from strings to numbers and even objects. Here's an example of a dictionary that's storing an integer as a key and a Duck object reference as a value.

</template>
<template #vi>

Dictionary rất đa năng, chứa gần như mọi thứ từ chuỗi, số đến đối tượng. Đây là ví dụ dictionary dùng int làm khóa, tham chiếu Duck làm giá trị.

</template>
</Parallel>

```
Dictionary<int, Duck> duckDictionary = new Dictionary<int, Duck>(); duckDictionary.Add(376, new Duck() { Kind = KindOfDuck.Mallard, Size = 15 }); dictionary that maps integers to objects when you're assigning unique ID
```

```
It's common to see a numbers to objects.
```

<Parallel>
<template #en>

Keys is a property of your dictionary object. This particular dictionary has string keys, so Keys is a collection of strings.

</template>
<template #vi>

Keys là thuộc tính của dictionary. Dictionary này khóa string nên Keys là tập hợp chuỗi.

</template>
</Parallel>

<h2><span class="hh-en">Build a program that uses a dictionary</span> <span class="hh-vi">Xây chương trình dùng dictionary</span></h2>

<Parallel>
<template #en>

Here's a quick program that any New York baseball fan will like. When an important player retires, the team retires the player's jersey number. Let's build a program that looks up who wore famous numbers and when those numbers were retired. Here's a class to keep track of a jersey number:

</template>
<template #vi>

Chương trình nhanh mà fan bóng chày New York nào cũng thích. Khi cầu thủ quan trọng giải nghệ, đội treo số áo. Xây chương trình tra ai từng mặc số nổi tiếng và số được treo khi nào. Đây là lớp lưu số áo:

</template>
</Parallel>

```
class JerseyNumber { public string Player { get; private set; } public int YearRetired { get; private set; } public JerseyNumber(string player, int numberRetired) { Player = player; YearRetired = numberRetired; } }
```

<Parallel>
<template #en>

Here's the form:

And here's all of the code for the form:

</template>
<template #vi>

Đây là biểu mẫu: / Và toàn bộ code biểu mẫu:

</template>
</Parallel>

<figure id="fig-08-058" data-figs="8.58">
  <img src="/figs-vi/ch08/fig-08-058.jpg" alt="Fig. 8.58" />
  <figcaption><strong>Fig. 8.58</strong> Figure from Chapter 8: Enums and collections — Build a program that uses a dictionary<br><strong>Hình 8.58</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Xây chương trình dùng dictionary</figcaption>
</figure>

```
you are here 4 389 public partial class Form1 : Form { Dictionary<int, JerseyNumber> retiredNumbers = new Dictionary<int, JerseyNumber>() { {3, new JerseyNumber("Babe Ruth", 1948)}, {4, new JerseyNumber("Lou Gehrig", 1939)}, {5, new JerseyNumber("Joe DiMaggio", 1952)}, {7, new JerseyNumber("Mickey Mantle", 1969)}, {8, new JerseyNumber("Yogi Berra", 1972)}, {10, new JerseyNumber("Phil Rizzuto", 1985)}, {23, new JerseyNumber("Don Mattingly", 1997)}, {42, new JerseyNumber("Jackie Robinson", 1993)}, {44, new JerseyNumber("Reggie Jackson", 1993)}, }; public Form1() { InitializeComponent(); foreach (int key in retiredNumbers.Keys) { number.Items.Add(key); } } private void number_SelectedIndexChanged(object sender, EventArgs e) { JerseyNumber jerseyNumber = retiredNumbers[(int)number.SelectedItem]; nameLabel.Text = jerseyNumber.Player; yearLabel.Text = jerseyNumber.YearRetired.ToString(); } } Use a collection initializer to populate your Dictionary with JerseyNumber objects. Add each key from the dictionary to the ComboBox's Items collection. Use the ComboBox's SelectedIndexChanged event to update the two labels on the form with the values from the JerseyNumber object retrieved from the Dictionary. The ComboBox's SelectedItem property is an Object. Since the Dictionary key is an int, we need to cast it to an int value before doing the lookup in the Dictionary.
```

<figure id="fig-08-059" data-figs="8.59">
  <img src="/figs-vi/ch08/fig-08-059.jpg" alt="Fig. 8.59" />
  <figcaption><strong>Fig. 8.59</strong> Figure from Chapter 8: Enums and collections — Build a program that uses a dictionary<br><strong>Hình 8.59</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Xây chương trình dùng dictionary</figcaption>
</figure>

<Parallel>
<template #en>

Yogi Berra was #8 for one team and Cal Ripken, Jr., was #8 for another. But in a dictionary only one key can map to a single value, so we'll only include numbers from one team here. Can you think of a way to store retired numbers for multiple teams?

Build a game of Go Fish! that you can play against the computer.

</template>
<template #vi>

Yogi Berra mang #8 một đội, Cal Ripken, Jr. #8 đội khác. Nhưng dictionary chỉ một khóa tới một giá trị, nên ở đây chỉ lấy số của một đội. Bạn có nghĩ ra cách lưu số treo cho nhiều đội không? / Xây trò Go Fish! chơi với máy.

</template>
</Parallel>

<figure id="fig-08-060" data-figs="8.60">
  <img src="/figs-vi/ch08/fig-08-060.jpg" alt="Fig. 8.60" />
  <figcaption><strong>Fig. 8.60</strong> Figure from Chapter 8: Enums and collections — Build a program that uses a dictionary<br><strong>Hình 8.60</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Xây chương trình dùng dictionary</figcaption>
</figure>

<h2><span class="hh-en">This exercise is a little different....</span> <span class="hh-vi">Bài tập này hơi khác một chút....</span></h2>

<Parallel>
<template #en>

There's a good chance that you're learning C# because you want a job as a professional developer. That's why we modeled this exercise after a professional assignment. When you're working as a programmer on a team, you don't usually build a complete program from start to finish. Instead, you'll build a piece of a bigger program. So we're going to give you a puzzle that's got some of the pieces already filled in. The code for the form is given to you in step #3. You just have to type it in-which may seem like a great head start, but it means that your classes have to work with that code. And that can be a challenge!

</template>
<template #vi>

Nhiều khả năng bạn học C# để làm lập trình viên chuyên nghiệp. Nên bài tập này mô phỏng một công việc thực tế. Khi làm việc nhóm, bạn hiếm khi xây trọn chương trình từ đầu mà làm một phần của chương trình lớn hơn. Nên chúng tôi đưa câu đố đã điền sẵn vài mảnh. Code biểu mẫu cho ở bước #3, bạn chỉ gõ lại — tưởng dễ, nhưng lớp của bạn phải khớp với code ấy. Đó mới là thách thức!

</template>
</Parallel>

<h2><span class="hh-en">Start with the spec. 1</span> <span class="hh-vi">Bắt đầu từ đặc tả. 1</span></h2>

<Parallel>
<template #en>

Many professional software projects start with a specification, and this one is no exception. You'll be building a game of the classic card game Go Fish! Different people play the game by slightly different rules, so here's a recap of the rules you'll be using:

- ≥ ≥ The game starts with a deck of 52 cards. Five cards are dealt to each player. The pile of cards that's left after everyone's dealt a hand is called the stock. Each player takes turns asking for a value ("Do you have any sevens?"). Any other player holding cards with that value must hand them over. If nobody has a card with that value, then the player must "go fish" by taking a card from the stock.
- ≥ ≥ The goal of the game is to make books, where a book is the complete set of all four cards that have the same value. The player with the most books at the end of the game is the winner. As soon as a player collects a book, he places it faceup on the table so all the other players can see what books everyone else has.

</template>
<template #vi>

Nhiều dự án phần mềm bắt đầu bằng đặc tả, cái này cũng vậy. Bạn xây trò bài Go Fish! cổ điển. Luật chơi hơi khác mỗi nơi, nên tóm tắt luật dùng ở đây:

- ≥ ≥ Bắt đầu với bộ 52 lá, chia mỗi người 5. Chồng còn lại gọi là stock. Lượt người chơi xin điểm ("Có bảy không?"). Ai có lá điểm đó phải đưa. Không ai có thì "go fish" — rút một lá từ stock.
- ≥ ≥ Mục tiêu là tạo book: đủ cả bốn lá cùng điểm. Người có nhiều book nhất thắng. Vừa gom đủ book phải úp lên bàn cho mọi người thấy.

</template>
</Parallel>

<Parallel>
<template #en>

- ≥ ≥ When placing a book on the table causes a player to run out of cards, then he has to draw five more cards from the stock. If there are fewer than five cards left in the stock, he takes all of them. The game is over as soon as the stock is out of cards. The winner is then chosen based on whoever has the most books.
- ≥ ≥ For this computer version of Go Fish, there are two computer players and one human player. Every round starts with the human player selecting one of the cards in his hand, which is displayed at all times. He does this by choosing one of the cards and indicating that he will ask for a card. Then the two computer players will ask for their cards. The results of each round will be displayed. This will repeat until there's a winner.

</template>
<template #vi>

- ≥ ≥ Khi úp book làm hết bài, rút thêm 5 lá từ stock (nếu ít hơn 5 thì lấy hết). Hết stock là kết thúc, người nhiều book nhất thắng.
- ≥ ≥ Phiên bản máy có hai người chơi máy và một người thật. Mỗi vòng người thật chọn một lá trong tay (luôn hiện ra) rồi báo xin điểm. Hai máy lần lượt xin. Hiện kết quả từng vòng, lặp tới khi có người thắng.

</template>
</Parallel>

<Parallel>
<template #en>

- ≥ ≥ The game will take care of all of the trading of cards and pulling out of books automatically. Once there's a winner, the game is over. The game displays the name of the winner (or winners, in case of a tie). No other action can be taken-the player will have to restart the program in order to start a new game.

If you don't know what you're building before you start, then how would you know when you're done? That's why many professional software projects start with a specification that tells you what you're going to build.

</template>
<template #vi>

- ≥ ≥ Trò chơi tự lo việc trao lá và tách book. Có người thắng là xong, hiện tên người thắng (hoặc các người thắng nếu hòa). Không thao tác thêm — phải khởi động lại để chơi ván mới.

Nếu không biết đang xây cái gì từ đầu thì làm sao biết khi nào xong? Đó là lý do nhiều dự án bắt đầu bằng đặc tả.

</template>
</Parallel>

<figure id="fig-08-061" data-figs="8.61">
  <img src="/figs-vi/ch08/fig-08-061.jpg" alt="Fig. 8.61" />
  <figcaption><strong>Fig. 8.61</strong> Figure from Chapter 8: Enums and collections — Start with the spec. 1<br><strong>Hình 8.61</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Bắt đầu từ đặc tả. 1</figcaption>
</figure>

<figure id="fig-08-062" data-figs="8.62">
  <img src="/figs-vi/ch08/fig-08-062.jpg" alt="Fig. 8.62" />
  <figcaption><strong>Fig. 8.62</strong> Figure from Chapter 8: Enums and collections — Start with the spec. 1<br><strong>Hình 8.62</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Bắt đầu từ đặc tả. 1</figcaption>
</figure>

<h2><span class="hh-en">(continued)</span> <span class="hh-vi">(tiếp theo)</span></h2>

<h2><span class="hh-en">Here's the code for the form.</span> <span class="hh-vi">Đây là code của biểu mẫu.</span></h2>

<Parallel>
<template #en>

Enter it exactly like you see here. The rest of the code that you write will have to work with it.

</template>
<template #vi>

Gõ đúng y như thế này. Code bạn viết sau phải khớp với nó.

</template>
</Parallel>

```
public partial class Form1 : Form { public Form1() { InitializeComponent(); } private Game game; private void buttonStart_Click(object sender, EventArgs e) { if (String.IsNullOrEmpty(textName.Text)){ MessageBox.Show("Please enter your name", "Can't start the game yet"); return; } game = new Game(textName.Text, new List<string> { "Joe", "Bob" }, textProgress); buttonStart.Enabled = false; textName.Enabled = false; buttonAsk.Enabled = true; UpdateForm(); } private void UpdateForm() { listHand.Items.Clear(); foreach (String cardName in game.GetPlayerCardNames()) listHand.Items.Add(cardName); textBooks.Text = game.DescribeBooks(); textProgress.Text += game.DescribePlayerHands(); textProgress.SelectionStart = textProgress.Text.Length; textProgress.ScrollToCaret(); } private void buttonAsk_Click(object sender, EventArgs e) { textProgress.Text = ""; if (listHand.SelectedIndex < 0) { MessageBox.Show("Please select a card"); return; } if (game.PlayOneRound(listHand.SelectedIndex)) { textProgress.Text += "The winner is... " + game.GetWinnerName(); textBooks.Text = game.DescribeBooks(); buttonAsk.Enabled = false; } else UpdateForm(); } } This is the only class that the form interacts with. It runs the whole game. When you start a new game, it creates a new instance of the Game class, enables the Ask button, disables the Start Game button, and then redraws the form. This method clears and repopulates the ListBox that holds the player's hand, and then updates the text boxes. Using SelectionStart and ScrollToCaret() like this scrolls the text box to the end, so if there's too much text to display at once it scrolls down to the bottom. The player selects one of the cards and clicks the Ask button to see if any of the other players have a card that matches its value. The Game class plays a round using the PlayOneRound() method. The Enabled property enables or disables a control on the form. The SelectionStart line moves the flashing text box cursor to the end, and once it's moved, the ScrollToCaret() method scrolls the text box down to the cursor.
```

<h2><span class="hh-en">You'll need this code, too. 4</span> <span class="hh-vi">Bạn cũng cần đoạn code này. 4</span></h2>

```
You'll need the code you wrote before for the Card class, the Suits and Values enums, the Deck class, and the CardComparer_byValue class. But you'll need to add a few more methods to the Deck class…and you'll need to understand them in order to use them. public Card Peek(int cardNumber) { return cards[cardNumber]; } public Card Deal() { return Deal(0); } public bool ContainsValue(Values value) { foreach (Card card in cards) if (card.Value == value) return true; return false; } public Deck PullOutValues(Values value) { Deck deckToReturn = new Deck(new Card[] { }); for (int i = cards.Count - 1; i >= 0; i--) if (cards[i].Value == value) deckToReturn.Add(Deal(i)); return deckToReturn; } public bool HasBook(Values value) { int NumberOfCards = 0; foreach (Card card in cards) if (card.Value == value) NumberOfCards++; if (NumberOfCards == 4) return true; else return false; } public void SortByValue() { cards.Sort(new CardComparer_byValue()); } The Peek() method lets you take a peek at one of the cards in the deck without dealing it. Someone overloaded Deal() to make it a little easier to read. If you don't pass it any parameters, it deals a card off the top of the deck. The ContainsValue() method searches through the entire deck for cards with a certain value, and returns true if it finds any. Can you guess how you'll use this in the Go Fish game? You'll use the PullOutValues() method when you build the code to get a book of cards from the deck. It looks for any cards that match a value, pulls them out of the deck, and returns a new deck with those cards in it. The HasBook() method checks a deck to see if it contains a book of four cards of whatever value was passed as the parameter. It returns true if there's a book in the deck, false otherwise. The SortByValue() method sorts the deck using a CardComparer_byValue object.
```

<Parallel>
<template #en>

Still not done-flip the page!

</template>
<template #vi>

Chưa xong — lật trang!

</template>
</Parallel>

<figure id="fig-08-063" data-figs="8.63">
  <img src="/figs-vi/ch08/fig-08-063.jpg" alt="Fig. 8.63" />
  <figcaption><strong>Fig. 8.63</strong> Figure from Chapter 8: Enums and collections — You'll need this code, too. 4<br><strong>Hình 8.63</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Bạn cũng cần đoạn code này. 4</figcaption>
</figure>

<h2><span class="hh-en">(continued)</span> <span class="hh-vi">(tiếp theo)</span></h2>

<h2><span class="hh-en">Now comes the HARD part: Build the Player class.</span> <span class="hh-vi">Giờ đến phần KHÓ: Xây lớp Player.</span></h2>

<Parallel>
<template #en>

There's an instance of the Player class for each of the three players in the game. They get created by the buttonStart button's event handler.

</template>
<template #vi>

Có một instance Player cho mỗi trong ba người chơi, tạo bởi trình xử lý nút buttonStart.

</template>
</Parallel>

```
class Player { private string name; public string Name { get { return name; } } private Random random; private Deck cards; private TextBox textBoxOnForm; public Player(String name, Random random, TextBox textBoxOnForm) { // The constructor for the Player class initializes four private fields, and then // adds a line to the TextBox control on the form that says, "Joe has just // joined the game"-but use the name in the private field, and don't forget to // add a line break at the end of every line you add to the TextBox. } public IEnumerable<Values> PullOutBooks() { } // see the facing page for the code public Values GetRandomValue() { // This method gets a random value-but it has to be a value that's in the deck! } public Deck DoYouHaveAny(Values value) { // This is where an opponent asks if I have any cards of a certain value // Use Deck.PullOutValues() to pull out the values. Add a line to the TextBox // that says, "Joe has 3 sixes"-use the new Card.Plural() static method } public void AskForACard(List<Player> players, int myIndex, Deck stock) { // Here's an overloaded version of AskForACard()-choose a random value // from the deck using GetRandomValue() and ask for it using AskForACard() } public void AskForACard(List<Player> players, int myIndex, Deck stock, Values value) { // Ask the other players for a value. First add a line to the TextBox: "Joe asks // if anyone has a Queen". Then go through the list of players that was passed in // as a parameter and ask each player if he has any of the value (using his // DoYouHaveAny() method). He'll pass you a deck of cards-add them to my deck. // Keep track of how many cards were added. If there weren't any, you'll need // to deal yourself a card from the stock (which was also passed as a parameter), // and you'll have to add a line to the TextBox: "Joe had to draw from the stock" } // Here's a property and a few short methods that were already written for you public int CardCount { get { return cards.Count; } } public void TakeCard(Card card) { cards.Add(card); } public IEnumerable<string> GetCardNames() { return cards.GetCardNames(); } public Card Peek(int cardNumber) { return cards.Peek(cardNumber); } public void SortHand() { cards.SortByValue(); } } Look closely at each of the comments-they tell you what the methods are supposed to do. Your job is to fill in the methods. There's a rare case when an opponent's last card was taken by another player, so he has no cards left when AskForACard() is called. Can you figure out how to deal with this case?
```

<h2><span class="hh-en">You'll need to add this method to the Player class.</span> <span class="hh-vi">Bạn cần thêm phương thức này vào Player.</span></h2>

<Parallel>
<template #en>

Here's the PullOutBooks() method for the Player class. It loops through each of the 13 card values. For each of the values, it counts all of the cards in the player's cards field that match the value. If the player has all four cards with that value, that's a complete book-it adds the value to the books variable to be returned, and it removes the book from the player's cards.

</template>
<template #vi>

Đây là PullOutBooks() của Player. Duyệt 13 điểm, đếm số lá trong cards khớp điểm. Đủ bốn lá là một book — thêm điểm vào biến books trả về, xóa book khỏi cards.

</template>
</Parallel>

```
public IEnumerable<Values> PullOutBooks() { List<Values> books = new List<Values>(); for (int i = 1; i <= 13; i++) { Values value = (Values)i; int howMany = 0; for (int card = 0; card < cards.Count; card++) if (cards.Peek(card).Value == value) howMany++; if (howMany == 4) { books.Add(value); cards.PullOutValues(value); } } return books; }
```

<figure id="fig-08-064" data-figs="8.64">
  <img src="/figs-vi/ch08/fig-08-064.jpg" alt="Fig. 8.64" />
  <figcaption><strong>Fig. 8.64</strong> Figure from Chapter 8: Enums and collections — You'll need to add this method to the Player class.<br><strong>Hình 8.64</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Bạn cần thêm phương thức này vào Player.</figcaption>
</figure>

<Parallel>
<template #en>

That Peek() method we added to the Deck class will come in handy. It lets the program look at one of the cards in the deck by giving its index number, but unlike Deal() it doesn't remove the card.

And you'll have to build TWO overloaded versions of theAskForACard() method. The first one is used by the opponents when they ask for cards-it'll look through their hands and find a card to ask for. The second one is used when the player asks for the card. Both of them ask EVERY other player (both computer and human) for any cards that match the value.

</template>
<template #vi>

Peek() thêm vào Deck sẽ có ích: xem một lá theo chỉ số, không xóa như Deal(). / Bạn xây HAI bản nạp chồng AskForACard(): một cho máy khi xin bài (tìm lá trong tay để xin), một cho người chơi. Cả hai xin MỌI người chơi khác (máy lẫn người) lá cùng điểm.

</template>
</Parallel>

<h2><span class="hh-en">You'll need to add this method to the Card class.</span> <span class="hh-vi">Bạn cần thêm phương thức này vào Card.</span></h2>

<Parallel>
<template #en>

It's a static method to take a value and return its plural-that way a 10 will return "Tens" but a 6 will return "Sixes" (with "es" on the end). Since it's static, you call it with the class name-Card.Plural()-and not from an instance.

</template>
<template #vi>

Phương thức static nhận điểm trả số nhiều — 10 thành "Tens", 6 thành "Sixes" (thêm "es"). Vì static, gọi bằng tên lớp Card.Plural(), không phải instance.

</template>
</Parallel>

```
public partial class Card { public static string Plural(Values value) { if (value == Values.Six) return "Sixes"; else return value.ToString() + "s";
```

<Parallel>
<template #en>

} } Once you build the "Ask for a card" button's event handler, you can also hook the ListBox's DoubleClick event up to it so you can also double-click on a card to ask for it.

</template>
<template #vi>

} } Xây xong trình xử lý nút "Ask for a card", bạn nối luôn sự kiện DoubleClick của ListBox vào đó để nhấp đúp lá bài cũng xin được.

</template>
</Parallel>

<figure id="fig-08-065" data-figs="8.65">
  <img src="/figs-vi/ch08/fig-08-065.jpg" alt="Fig. 8.65" />
  <figcaption><strong>Fig. 8.65</strong> Figure from Chapter 8: Enums and collections — You'll need to add this method to the Card class.<br><strong>Hình 8.65</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Bạn cần thêm phương thức này vào Card.</figcaption>
</figure>

<Parallel>
<template #en>

We used a partial class to add this static method to Card to make it easy for you to see what's going on. But you don't need to use a partial class-if you want, you can just add it straight into the existing Card class.

Nearly there-keep flipping!

</template>
<template #vi>

Dùng partial class thêm static method vào Card cho dễ nhìn. Không nhất thiết — muốn thì thêm thẳng vào lớp Card có sẵn. / Gần xong rồi — cứ lật tiếp!

</template>
</Parallel>

<figure id="fig-08-066" data-figs="8.66">
  <img src="/figs-vi/ch08/fig-08-066.jpg" alt="Fig. 8.66" />
  <figcaption><strong>Fig. 8.66</strong> Figure from Chapter 8: Enums and collections — You'll need to add this method to the Card class.<br><strong>Hình 8.66</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Bạn cần thêm phương thức này vào Card.</figcaption>
</figure>

<Parallel>
<template #en>

Here's a hint for writing the GetWinnerName() method: you'll need to create a new Dictionary&lt;string, int&gt; called winners at the top of the method. The winners dictionary will let you use each player's name to look up the number of books he made during the game. First you'll use a foreach loop to go through the books that the players made and build the dictionary. Then you'll use another foreach loop to find the highest number of books associated with any player. But there might be a tie-more than one player might have the most books! So you'll need one more foreach loop to look for all the players in winners that have the number of books that you found in the second loop and build a string that says who won.

</template>
<template #vi>

Gợi ý viết GetWinnerName(): đầu phương thức tạo Dictionary&lt;string, int&gt; winners. Dùng tên người chơi tra số book họ có. Dùng foreach duyệt book của các người chơi nạp vào dictionary. Rồi foreach nữa tìm số book cao nhất. Nhưng có thể hòa — nên cần foreach thứ ba tìm mọi người có số book bằng mức đó và ghép chuỗi biết ai thắng.

</template>
</Parallel>

```
public string GetWinnerName() { // This method is called at the end of the game. It uses its own dictionary // (Dictionary<string, int> winners) to keep track of how many books each player // ended up with in the books dictionary. First it uses a foreach loop // on books.Keys-foreach (Values value in books.Keys)-to populate // its winners dictionary with the number of books each player ended up with. // Then it loops through that dictionary to find the largest number of books // any winner has. And finally it makes one last pass through winners to come // up with a list of winners in a string ("Joe and Ed"). If there's one winner, // it returns a string like this: "Ed with 3 books". Otherwise, it returns a // string like this: "A tie between Joe and Bob with 2 books." } // Here are a couple of short methods that were already written for you: public IEnumerable<string> GetPlayerCardNames() { return players[0].GetCardNames(); } public string DescribePlayerHands() { string description = ""; for (int i = 0; i < players.Count; i++) { description += players[i].Name + " has " + players[i].CardCount; if (players[i].CardCount == 1) description += " card." + Environment.NewLine; else description += " cards." + Environment.NewLine; } description += "The stock has " + stock.Count + " cards left."; return description; } Go to the Watch window and type (int)'\r' to cast the character \r to a number. It turns into 13. '\n' turns into 10. Every char turns into its own unique number called its Unicode value. You'll learn more about that in the next chapter.
```

<h2><span class="hh-en">Use Envrionment.NewLine to add line breaks</span> <span class="hh-vi">Dùng Environment.NewLine để xuống dòng</span></h2>

<Parallel>
<template #en>

you are here 4 397 You've been using \n throughout the book to add line breaks to message boxes. .NET also gives you a convenient constant for adding line breaks: Environment.NewLine. It always contains the constant value "\r\n". If you actually look at the characters that make up a Windows-formatted text file, at the end of every line you'll see two characters: '\r' and '\n'. Other operating systems (like Unix) only use a '\n' to indicate the end of each line. The MessageBox.Show() method is smart enough to automatically convert '\n' characters to line breaks, but your code can be easier to read if you use Environment.NewLine instead of escape characters. Also, Environment.NewLine is what gets appended to the end of each line when you use Console.WriteLine().

Here are the filled-in methods in the Game class.

</template>
<template #vi>

you are here 4 397 Bạn dùng 
 xuyên suốt sách để xuống dòng trong hộp thông báo. .NET cũng có hằng tiện lợi Environment.NewLine, luôn là "\r\n". Nhìn ký tự tệp văn bản Windows, cuối mỗi dòng có '' và '
'. Hệ khác (Unix) chỉ '
'. MessageBox.Show() tự đổi '
' thành xuống dòng, nhưng code dễ đọc hơn với Environment.NewLine. Console.WriteLine() cũng nối Environment.NewLine cuối dòng.

Đây là các phương thức đã điền trong Game.

</template>
</Parallel>

<figure id="fig-08-067" data-figs="8.67">
  <img src="/figs-vi/ch08/fig-08-067.jpg" alt="Fig. 8.67" />
  <figcaption><strong>Fig. 8.67</strong> Figure from Chapter 8: Enums and collections — Use Envrionment.NewLine to add line breaks<br><strong>Hình 8.67</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Dùng Environment.NewLine để xuống dòng</figcaption>
</figure>

```
private void Deal() { stock.Shuffle(); for (int i = 0; i < 5; i++) foreach (Player player in players) player.TakeCard(stock.Deal()); foreach (Player player in players) PullOutBooks(player); } public bool PlayOneRound(int selectedPlayerCard) { Values cardToAskFor = players[0].Peek(selectedPlayerCard).Value; for (int i = 0; i < players.Count; i++) { if (i == 0) players[0].AskForACard(players, 0, stock, cardToAskFor); else players[i].AskForACard(players, i, stock); if (PullOutBooks(players[i])) { textBoxOnForm.Text += players[i].Name + " drew a new hand" + Environment.NewLine; int card = 1; while (card <= 5 && stock.Count > 0) { players[i].TakeCard(stock.Deal()); card++; } } players[0].SortHand(); if (stock.Count == 0) { textBoxOnForm.Text = "The stock is out of cards. Game over!" + Environment.NewLine; return true; } } return false; } public bool PullOutBooks(Player player) { IEnumerable<Values> booksPulled = player.PullOutBooks(); foreach (Values value in booksPulled) books.Add(value, player); if (player.CardCount == 0) return true; return false; } The Deal() method gets called when the game first starts-it shuffles the deck and then deals five cards to each player. Then it pulls out any books that the players happened to have been dealt. As soon as the player clicks the "Ask for a card" button, the game calls AskForACard() with that card. Then it calls AskForACard() for each opponent. After the player or opponent asks for a card, the game pulls out any books that he made. If a player's out of cards, he draws a new hand by dealing up to 5 cards from the stock. After the round is played, the game sorts the player's hand to make sure it's displayed in order on the form. Then it checks to see if the game's over. If it is, PlayOneRound() returns true. PullOutBooks() looks through a player's cards to see if he's got four cards with the same value. If he does, they get added to his books dictionary. And if he's got no cards left afterward, it returns true.
```

```
public string DescribeBooks() { string whoHasWhichBooks = ""; foreach (Values value in books.Keys) whoHasWhichBooks += books[value].Name + " has a book of " + Card.Plural(value) + Environment.NewLine; return whoHasWhichBooks; } public string GetWinnerName() { Dictionary<string, int> winners = new Dictionary<string, int>(); foreach (Values value in books.Keys) { string name = books[value].Name; if (winners.ContainsKey(name)) winners[name]++; else winners.Add(name, 1); } int mostBooks = 0; foreach (string name in winners.Keys) if (winners[name] > mostBooks) mostBooks = winners[name]; bool tie = false; string winnerList = ""; foreach (string name in winners.Keys) if (winners[name] == mostBooks) { if (!String.IsNullOrEmpty(winnerList)) { winnerList += " and "; tie = true; } winnerList += name; } winnerList += " with " + mostBooks + " books"; if (tie) return "A tie between " + winnerList; else return winnerList; } The form needs to display a list of books, so it uses DescribeBooks() to turn the player's books dictionary into words. Once the last card's been picked up, the game needs to figure out who won. That's what the GetWinnerName() does. And it'll use a dictionary called winners to do it. Each player's name is a key in the dictionary; its value is the number of books that player got during the game. Next the game looks through the dictionary to figure the number of books that the player with the most books has. It puts that value in a variable called mostBooks. Now that we know which player has the most books, the method can come up with a string that lists the winner (or winners).
```

<Parallel>
<template #en>

We're not done yet-flip the page!

</template>
<template #vi>

Chưa xong — lật trang!

</template>
</Parallel>

<figure id="fig-08-068" data-figs="8.68">
  <img src="/figs-vi/ch08/fig-08-068.jpg" alt="Fig. 8.68" />
  <figcaption><strong>Fig. 8.68</strong> Figure from Chapter 8: Enums and collections — Use Envrionment.NewLine to add line breaks<br><strong>Hình 8.68</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Dùng Environment.NewLine để xuống dòng</figcaption>
</figure>

<h2><span class="hh-en">Here are the filled-in methods in the Player class.</span> <span class="hh-vi">Đây là các phương thức đã điền trong Player.</span></h2>

```
public Player(String name, Random random, TextBox textBoxOnForm) { this.name = name; this.random = random; this.textBoxOnForm = textBoxOnForm; this.cards = new Deck( new Card[] {} ); textBoxOnForm.Text += name + " has just joined the game" + Environment.NewLine; } public Values GetRandomValue() { Card randomCard = cards.Peek(random.Next(cards.Count)); return randomCard.Value; } public Deck DoYouHaveAny(Values value) { Deck cardsIHave = cards.PullOutValues(value); textBoxOnForm.Text += Name + " has " + cardsIHave.Count + " " + Card.Plural(value) + Environment.NewLine; return cardsIHave; } public void AskForACard(List<Player> players, int myIndex, Deck stock) { if (stock.Count > 0) { if (cards.Count == 0) cards.Add(stock.Deal()); Values randomValue = GetRandomValue(); AskForACard(players, myIndex, stock, randomValue); } } public void AskForACard(List<Player> players, int myIndex, Deck stock, Values value) { textBoxOnForm.Text += Name + " asks if anyone has a " + value + Environment.NewLine; int totalCardsGiven = 0; for (int i = 0; i < players.Count; i++) { if (i != myIndex) { Player player = players[i]; Deck CardsGiven = player.DoYouHaveAny(value); totalCardsGiven += CardsGiven.Count; while (CardsGiven.Count > 0) cards.Add(CardsGiven.Deal()); } } if (totalCardsGiven == 0 && stock.Count > 0) { textBoxOnForm.Text += Name + " must draw from the stock." + Environment.NewLine; cards.Add(stock.Deal()); } } Here's the constructor for the Player class. It sets its private fields and adds a line to the progress text box saying who joined. The GetRandomValue() method uses Peek() to look at a random card in the player's hand. DoYouHaveAny() uses the PullOutValues() method to pull out and return all cards that match the parameter. There are two overloaded AskForACard() methods. The first one is used by the opponents-it gets a random card from the hand and calls the other AskForACard(). This AskForACard() method looks through every player (except for the one asking), calls its DoYouHaveAny() method, and adds any cards handed over to the hand. If no cards were handed over, the player draws from the stock using its Deal() method. If an opponent gave up his last card, GetRandomValue() will try to call Deal() on an empty deck. These if statements prevent that from happening.
```

<Parallel>
<template #en>

Chapter 8 Bonus mini-exercise: Can you figure out a way to improve encapsulation and design in your Player class by replacing List&lt;Player&gt; with IEnumerable&lt;Player&gt; in the two AskForACard() methods without changing the way the software works? Flip to Leftover #8 in the Appendix for a useful tool to help with that.

</template>
<template #vi>

Bài tập thưởng Chương 8: Bạn có nghĩ ra cách cải thiện đóng gói và thiết kế trong Player bằng cách thay List&lt;Player&gt; bằng IEnumerable&lt;Player&gt; trong hai AskForACard() mà không đổi cách chương trình chạy không? Xem Leftover #8 phụ lục cho công cụ hữu ích.

</template>
</Parallel>

<h2><span class="hh-en">And yet MORE collection types…</span> <span class="hh-vi">Và còn THÊM kiểu tập hợp nữa…</span></h2>

<Parallel>
<template #en>

List and Dictionary objects are two of the built-in generic collections that are part of the .NET Framework. Lists and dictionaries are very flexible-you can access any of the data in them in any order. But sometimes you need to restrict how your program works with the data because the thing that you're representing inside your program works like that in the real world. For situations like this, you'll use a Queue or a Stack. Those are generic collections like List&lt;T&gt;, but they're especially good at making sure that your data is processed in a certain order.

</template>
<template #vi>

List và Dictionary là hai tập hợp generic dựng sẵn của .NET. Rất linh hoạt — truy cập dữ liệu thứ tự nào cũng được. Nhưng đôi khi cần hạn chế cách xử lý vì sự vật mô phỏng ngoài đời vận hành như thế. Khi đó dùng Queue hoặc Stack. Cũng là tập hợp generic như List&lt;T&gt;, nhưng chuyên đảm bảo dữ liệu được xử lý theo thứ tự nhất định.

</template>
</Parallel>

<h2><span class="hh-en">Use a Queue when the first object you store will be the first one you'll use, like:</span> <span class="hh-vi">Dùng Queue khi đối tượng vào trước sẽ ra trước, như:</span></h2>

<Parallel>
<template #en>

- ≥ ≥ Cars moving down a one-way street
- ≥ ≥ People standing in line
- ≥ ≥ Customers on hold for a customer service support line
- ≥ ≥ Anything else that's handled on a first-come, first-served basis

A queue is first-in first-out, which means that the first object that you put into the queue is the first one you pull out of it to use.

There are other types of collections, too-but these are the ones that you're most likely to come in contact with.

</template>
<template #vi>

- ≥ ≥ Xe chạy trên đường một chiều
- ≥ ≥ Người xếp hàng
- ≥ ≥ Khách chờ tổng đài chăm sóc
- ≥ ≥ Bất cứ thứ giải quyết theo thứ tự đến trước được trước

Queue là first-in first-out: đối tượng đưa vào đầu tiên là đối tượng lấy ra đầu tiên.

Còn kiểu tập hợp khác nữa — nhưng đây là mấy cái bạn sẽ gặp nhiều nhất.

</template>
</Parallel>

<h2><span class="hh-en">Use a Stack when you always want to use the object you stored most recently, like:</span> <span class="hh-vi">Dùng Stack khi luôn muốn dùng đối tượng vừa đưa vào gần nhất, như:</span></h2>

<Parallel>
<template #en>

- ≥ ≥ Furniture loaded into the back of a moving truck
- ≥ ≥ A stack of books where you want to read the most recently added one first
- ≥ ≥ People boarding or leaving a plane
- ≥ ≥ A pyramid of cheerleaders, where the ones on top have to dismount first… imagine the mess if the one on the bottom walked away first!

The stack is last-in, first-out: the first object that goes into the stack is the last one that comes out of it.

</template>
<template #vi>

- ≥ ≥ Đồ đạc xếp vào sau xe tải chuyển nhà
- ≥ ≥ Chồng sách bạn muốn đọc cuốn mới nhất trước
- ≥ ≥ Người lên/xuống máy bay
- ≥ ≥ Kim tự tháp cổ vũ viên, người trên cùng phải xuống trước… tưởng tượng hỗn loạn nếu người dưới cùng bỏ đi trước!

Stack là last-in, first-out: đối tượng vào đầu tiên là đối tượng ra cuối cùng.

</template>
</Parallel>

<h2><span class="hh-en">Generic collections are an important part of the .NET Framework</span> <span class="hh-vi">Tập hợp generic là phần quan trọng của .NET Framework</span></h2>

<Parallel>
<template #en>

They're really useful-so much that the IDE automatically adds this statement to the top of every class you add to your project: using System.Collections.Generic;

Almost every large project that you'll work on will include some sort of generic collection, because your programs need to store data. And when you're dealing with groups of similar things in the real world, they almost always naturally fall into a category that corresponds pretty well to one of these kinds of collections.

You can, however, use foreach to enumerate through a stack or queue, because they implement IEnumerable!

</template>
<template #vi>

Chúng rất hữu ích — đến mức IDE tự thêm dòng này vào đầu mọi lớp bạn thêm: using System.Collections.Generic;

Gần như dự án lớn nào cũng có tập hợp generic, vì chương trình cần lưu dữ liệu. Khi xử lý nhóm sự vật giống nhau ngoài đời, chúng thường xếp khớp vào một trong các loại tập hợp này.

Tuy vậy bạn dùng foreach duyệt được stack hay queue, vì chúng triển khai IEnumerable!

</template>
</Parallel>

<figure id="fig-08-069" data-figs="8.69">
  <img src="/figs-vi/ch08/fig-08-069.jpg" alt="Fig. 8.69" />
  <figcaption><strong>Fig. 8.69</strong> Figure from Chapter 8: Enums and collections — Generic collections are an important part of the .NET Framework<br><strong>Hình 8.69</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Tập hợp generic là phần quan trọng của .NET Framework</figcaption>
</figure>

<Parallel>
<template #en>

A queue is like a list that lets you put objects on the end of the list and use the ones in the front. A stack only lets you access the last object you put into it.

</template>
<template #vi>

Queue giống list cho phép đưa đối tượng vào cuối và lấy ở đầu. Stack chỉ cho truy cập đối tượng cuối cùng bạn đưa vào.

</template>
</Parallel>

<h2><span class="hh-en">A queue is FIFO-First In, First Out</span> <span class="hh-vi">Queue là FIFO — Vào trước, Ra trước</span></h2>

<Parallel>
<template #en>

A queue is a lot like a list, except that you can't just add or remove items at any index. To add an object to a queue, you enqueue it. That adds the object to the end of the queue. You can dequeue the first object from the front of the queue. When you do that, the object is removed from the queue, and the rest of the objects in the queue move up a position.

</template>
<template #vi>

Queue giống list, nhưng không thêm/xóa tùy chỉ số. Đưa đối tượng vào queue gọi là enqueue — thêm vào cuối. Lấy đối tượng đầu tiên ở đầu gọi là dequeue: đối tượng bị xóa, các đối tượng còn lại dời lên một vị trí.

</template>
</Parallel>

<figure id="fig-08-070" data-figs="8.70">
  <img src="/figs-vi/ch08/fig-08-070.jpg" alt="Fig. 8.70" />
  <figcaption><strong>Fig. 8.70</strong> Figure from Chapter 8: Enums and collections — A queue is FIFO-First In, First Out<br><strong>Hình 8.70</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Queue là FIFO — Vào trước, Ra trước</figcaption>
</figure>

<figure id="fig-08-071" data-figs="8.71">
  <img src="/figs-vi/ch08/fig-08-071.jpg" alt="Fig. 8.71" />
  <figcaption><strong>Fig. 8.71</strong> Figure from Chapter 8: Enums and collections — A queue is FIFO-First In, First Out<br><strong>Hình 8.71</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Queue là FIFO — Vào trước, Ra trước</figcaption>
</figure>

<figure id="fig-08-072" data-figs="8.72">
  <img src="/figs-vi/ch08/fig-08-072.jpg" alt="Fig. 8.72" />
  <figcaption><strong>Fig. 8.72</strong> Figure from Chapter 8: Enums and collections — A queue is FIFO-First In, First Out<br><strong>Hình 8.72</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Queue là FIFO — Vào trước, Ra trước</figcaption>
</figure>

<h2><span class="hh-en">A stack is LIFO-Last In, First Out</span> <span class="hh-vi">Stack là LIFO — Vào sau, Ra trước</span></h2>

<Parallel>
<template #en>

A stack is really similar to a queue-with one big difference. You push each item onto a stack, and when you want to take an item from the stack, you pop one off of it. When you pop an item off of a stack, you end up with the most recent item that you pushed onto it. It's just like a stack of plates, magazines, or anything elseyou can drop something onto the top of the stack, but you need to take it off before you can get to whatever's underneath it.

When you push an item onto a stack, it pushes the other items back one notch and sits on top.

Creating a stack is just like creating any other generic collection.

</template>
<template #vi>

Stack rất giống queue — khác một điểm lớn. Đưa mục vào stack là push, lấy ra là pop. Pop lấy mục bạn đưa vào gần nhất. Như chồng đĩa, tạp chí: đặt lên trên được, nhưng phải lấy nó đi mới tới cái bên dưới.

Push đẩy các mục khác lùi một nấc và ngồi lên trên.

Tạo stack cũng như tạo tập hợp generic khác.

</template>
</Parallel>

```
Stack<string> myStack = new Stack<string>(); myStack.Push("first in line"); myStack.Push("second in line"); myStack.Push("third in line"); myStack.Push("last in line"); string takeALook = myStack.Peek(); string getFirst = myStack.Pop(); string getNext = myStack.Pop(); int howMany = myStack.Count; myStack.Clear(); MessageBox.Show("Peek() returned: " + takeALook + "\n" + "The first Pop() returned: " + getFirst + "\n" + "The second Pop() returned: " + getNext + "\n" + "Count before Clear() was " + howMany + "\n" + "Count after Clear() is now " + myStack.Count); 4 5 3 2 1 When you pop an item off the stack, you get the most recent item that was added.
```

<figure id="fig-08-073" data-figs="8.73">
  <img src="/figs-vi/ch08/fig-08-073.jpg" alt="Fig. 8.73" />
  <figcaption><strong>Fig. 8.73</strong> Figure from Chapter 8: Enums and collections — A stack is LIFO-Last In, First Out<br><strong>Hình 8.73</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Stack là LIFO — Vào sau, Ra trước</figcaption>
</figure>

<Parallel>
<template #en>

You can also use Environment. NewLine instead of \n here, but we wanted the code to be easier to read.

</template>
<template #vi>

Cũng dùng Environment.NewLine thay 
 ở đây, nhưng muốn code dễ đọc hơn.

</template>
</Parallel>

<figure id="fig-08-074" data-figs="8.74">
  <img src="/figs-vi/ch08/fig-08-074.jpg" alt="Fig. 8.74" />
  <figcaption><strong>Fig. 8.74</strong> Figure from Chapter 8: Enums and collections — A stack is LIFO-Last In, First Out<br><strong>Hình 8.74</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Stack là LIFO — Vào sau, Ra trước</figcaption>
</figure>

<figure id="fig-08-075" data-figs="8.75">
  <img src="/figs-vi/ch08/fig-08-075.jpg" alt="Fig. 8.75" />
  <figcaption><strong>Fig. 8.75</strong> Figure from Chapter 8: Enums and collections — A stack is LIFO-Last In, First Out<br><strong>Hình 8.75</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Stack là LIFO — Vào sau, Ra trước</figcaption>
</figure>

<Parallel>
<template #en>

Let's set up a stack with four items-in this case, a stack of strings.

Wait a minute, something's bugging me. You haven't shown me anything I can do with a stack or a queue that I can't do with a list-they just save me a couple of lines of code. But I can't get at the items in the middle of a stack or a queue. I can do that with a list pretty easily! So why would I give that up just for a little convenience?

</template>
<template #vi>

Ta thiết lập stack bốn mục — ở đây stack chuỗi.

Khoan, có gì làm mình băn khoăn. Bạn chưa chỉ mình việc gì làm được với stack hay queue mà list không làm được — chỉ tiết kiệm vài dòng code. Mình không lấy được mục ở giữa stack hay queue, trong khi list dễ! Vậy sao bỏ cái đó chỉ để tiện một chút?

</template>
</Parallel>

<h2><span class="hh-en">Don't worry-you don't give up anything when you use a queue or a stack.</span> <span class="hh-vi">Đừng lo — dùng queue hay stack bạn không mất đi gì cả.</span></h2>

<Parallel>
<template #en>

It's really easy to copy a Queue object to a List object. And it's just as easy to copy a List to a Queue, a Queue to a Stack…in fact, you can create a List, Queue, or Stack from any other object that implements the IEnumerable interface. All you have to do is use the overloaded constructor that lets you pass the collection you want to copy from as a parameter. That means you have the flexibility and convenience of representing your data with the collection that best matches the way you need it to be used. (But remember, you're making a copy, which means you're creating a whole new object and adding it to the heap.)

</template>
<template #vi>

Rất dễ chép Queue sang List, cũng dễ chép List sang Queue, Queue sang Stack… thực ra tạo được List, Queue hay Stack từ bất kỳ đối tượng nào triển khai IEnumerable. Chỉ cần dùng hàm khởi tạo nạp chồng nhận tập hợp nguồn. Nhờ vậy bạn chọn tập hợp phù hợp nhất với cách dùng dữ liệu. (Nhớ là đang sao chép, tức tạo đối tượng hoàn toàn mới trên heap.)

</template>
</Parallel>

```
Stack<string> myStack = new Stack<string>(); myStack.Push("first in line"); myStack.Push("second in line"); myStack.Push("third in line"); myStack.Push("last in line"); Queue<string> myQueue = new Queue<string>(myStack); List<string> myList = new List<string>(myQueue); Stack<string> anotherStack = new Stack<string>(myList); MessageBox.Show("myQueue has " + myQueue.Count + " items\n" + "myList has " + myList.Count + " items\n" + "anotherStack has " + anotherStack.Count + " items\n"); It's easy to convert that stack to a queue, then copy the queue to a list, and then copy the list to another stack.
```

<Parallel>
<template #en>

All four items were copied into the new collections.

…and you can always use a foreach loop to access all of the members in a stack or a queue!

</template>
<template #vi>

Cả bốn mục được chép vào tập hợp mới.

…và luôn dùng foreach truy cập mọi thành viên trong stack hay queue!

</template>
</Parallel>

<figure id="fig-08-076" data-figs="8.76">
  <img src="/figs-vi/ch08/fig-08-076.jpg" alt="Fig. 8.76" />
  <figcaption><strong>Fig. 8.76</strong> Figure from Chapter 8: Enums and collections — Don't worry-you don't give up anything when you use a queue or a stack.<br><strong>Hình 8.76</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Đừng lo — dùng queue hay stack bạn không mất đi gì cả.</figcaption>
</figure>

<figure id="fig-08-077" data-figs="8.77">
  <img src="/figs-vi/ch08/fig-08-077.jpg" alt="Fig. 8.77" />
  <figcaption><strong>Fig. 8.77</strong> Figure from Chapter 8: Enums and collections — Don't worry-you don't give up anything when you use a queue or a stack.<br><strong>Hình 8.77</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Đừng lo — dùng queue hay stack bạn không mất đi gì cả.</figcaption>
</figure>

```
class Lumberjack { private string name; public string Name { get { return name; } } private Stack<Flapjack> meal; public Lumberjack(string name) { this.name = name; meal = new Stack<Flapjack>(); } public int FlapjackCount { get { // return the count } } public void TakeFlapjacks(Flapjack food, int howMany) { // Add some number of flapjacks to the Meal stack } public void EatFlapjacks() { // Write this output to the console } } Here's the Lumberjack class. Fill in the get accessor for FlapjackCount and the TakeFlapjacks and EatFlapjacks methods. 1
```

<Parallel>
<template #en>

Write a program to help a cafeteria full of lumberjacks eat some flapjacks. Start with the Lumberjack class, filling in the missing code. Then design the form, and add the button event handlers to it.

</template>
<template #vi>

Viết chương trình giúp nhà ăn đầy thợ gỗ ăn bánh kếp. Bắt đầu từ lớp Lumberjack điền code thiếu. Rồi thiết kế biểu mẫu, thêm trình xử lý nút.

</template>
</Parallel>

```
enum Flapjack { Crispy, Soggy, Browned, Banana }
```

<Parallel>
<template #en>

- Build this form. It lets you enter the names of lumberjacks into a text box so they get in the breakfast line. You can give the lumberjack at the front of the line a plate of flapjacks, and then tell him to move on to eat them using the "Next lumberjack" button. We've given you the click event handler for the "Add flapjacks" button. Use a queue called breakfastLine to keep track of the lumberjacks. 2

This program just prints lines to the console, so you need to open the Output window in the IDE to see the output.

</template>
<template #vi>

- Xây biểu mẫu này. Nhập tên thợ gỗ vào hộp để xếp vào hàng ăn sáng. Phát đĩa bánh cho người đầu hàng, rồi bảo đi ăn bằng nút "Next lumberjack". Chúng tôi đưa sẵn click handler của "Add flapjacks". Dùng queue breakfastLine theo dõi hàng.

2

Chương trình chỉ in dòng ra console, nên mở cửa sổ Output trong IDE để xem.

</template>
</Parallel>

<figure id="fig-08-078" data-figs="8.78">
  <img src="/figs-vi/ch08/fig-08-078.jpg" alt="Fig. 8.78" />
  <figcaption><strong>Fig. 8.78</strong> Figure from Chapter 8: Enums and collections — Don't worry-you don't give up anything when you use a queue or a stack.<br><strong>Hình 8.78</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Đừng lo — dùng queue hay stack bạn không mất đi gì cả.</figcaption>
</figure>

<figure id="fig-08-079" data-figs="8.79">
  <img src="/figs-vi/ch08/fig-08-079.jpg" alt="Fig. 8.79" />
  <figcaption><strong>Fig. 8.79</strong> Figure from Chapter 8: Enums and collections — Don't worry-you don't give up anything when you use a queue or a stack.<br><strong>Hình 8.79</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Đừng lo — dùng queue hay stack bạn không mất đi gì cả.</figcaption>
</figure>

```
A private Queue<Lumberjack> breakfastLine = new Queue<Lumberjack>(); private void addLumberjack_Click(object sender, EventArgs e) { if (String.IsNullOrEmpty(name.Text)) return; breakfastLine.Enqueue(new Lumberjack(name.Text)); name.Text = ""; RedrawList(); } private void RedrawList() { int number = 1; line.Items.Clear(); foreach (Lumberjack lumberjack in breakfastLine) { line.Items.Add(number + ". " + lumberjack.Name); number++; } if (breakfastLine.Count == 0) { groupBox1.Enabled = false; nextInLine.Text = ""; } else { groupBox1.Enabled = true; Lumberjack currentLumberjack = breakfastLine.Peek(); nextInLine.Text = currentLumberjack.Name + " has " + currentLumberjack.FlapjackCount + " flapjacks"; } } private void nextLumberjack_Click(object sender, EventArgs e) { if (breakfastLine.Count == 0) return; Lumberjack nextLumberjack = breakfastLine.Dequeue(); nextLumberjack.EatFlapjacks(); nextInLine.Text = ""; RedrawList(); } class Lumberjack { private string name; public string Name { get { return name; } } private Stack<Flapjack> meal; public Lumberjack(string name) { this.name = name; meal = new Stack<Flapjack>(); } public int FlapjackCount { get { return meal.Count; } } public void TakeFlapjacks(Flapjack food, int howMany) { for (int i = 0; i < howMany; i++) { meal.Push(food); } } public void EatFlapjacks() { Console.WriteLine(name + "'s eating flapjacks"); while (meal.Count > 0) { Console.WriteLine(name + " ate a " + meal.Pop().ToString().ToLower() + " flapjack"); } } } The RedrawList() method uses a foreach loop to pull the lumberjacks out of their queue and add each of them to the list box. We called the list box "line", and the label between the two buttons "nextInLine". This if statement updates the label with information about the first lumberjack in the queue. The TakeFlapjacks method updates the meal stack. The EatFlapjacks method uses a while loop to print out the lumberjack's meal. meal.Pop() returns an enum, whose ToString() method is called to return a string object, whose ToLower() method is called to return another string object. Here's where the Flapjack enum is made lowercase. Take a minute and figure out what's going on.
```

<h2><span class="hh-en">Across</span> <span class="hh-vi">Ngang</span></h2>

<figure id="fig-08-080" data-figs="8.80">
  <img src="/figs-vi/ch08/fig-08-080.jpg" alt="Fig. 8.80" />
  <figcaption><strong>Fig. 8.80</strong> Figure from Chapter 8: Enums and collections — Across<br><strong>Hình 8.80</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Ngang</figcaption>
</figure>

<h2><span class="hh-en">Collectioncross</span> <span class="hh-vi">Collectioncross</span></h2>

<figure id="fig-08-081" data-figs="8.81">
  <img src="/figs-vi/ch08/fig-08-081.jpg" alt="Fig. 8.81" />
  <figcaption><strong>Fig. 8.81</strong> Figure from Chapter 8: Enums and collections — Collectioncross<br><strong>Hình 8.81</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Collectioncross</figcaption>
</figure>

<Parallel>
<template #en>

- Across 3. An instance of a \_\_\_\_\_\_\_\_\_\_\_\_\_\_ collection only works with one specific type. 3. An instance of a \_\_\_\_\_\_\_\_\_\_\_\_\_\_ collection only works with one specific type

6. A special kind of loop that only works on collections 6. A special kind of loop that works on IEnumerable&lt;T&gt;

9. The name of the method you use to send a string to the output 10. How you remove something from a stack 9. The name of the method you use to send a string to the output 11. An object that's like an array but more flexible 10. How you remove something from a stack 13. Two methods in a class with the same name but 11. An object that's like an array but more flexible

- different parameters are... 15. A method to figure out if a certain object is in a collection 13. Two methods in a class with the same name but different parameters are \_\_\_\_\_\_\_\_\_\_\_\_\_\_

19. An easy way to keep track of categories 15. A method to figure out if a certain object is in a collection

</template>
<template #vi>

- Ngang 3. Instance của tập hợp ______________ chỉ làm việc với một kiểu cụ thể. 3. Instance của tập hợp ______________ chỉ làm việc với một kiểu cụ thể

6. Vòng lặp đặc biệt chỉ làm việc trên tập hợp 6. Vòng lặp đặc biệt làm việc trên IEnumerable&lt;T&gt;

9. Tên phương thức gửi chuỗi ra output 10. Cách xóa mục khỏi stack 9. Tên phương thức gửi chuỗi ra output 11. Đối tượng như mảng nhưng linh hoạt hơn 10. Cách xóa mục khỏi stack 13. Hai phương thức cùng tên nhưng

- tham số khác nhau là... 15. Phương thức kiểm tra đối tượng có trong tập hợp không 13. Hai phương thức cùng tên nhưng tham số khác nhau là ______________ / 19. Cách dễ theo dõi danh mục 15. Phương thức kiểm tra đối tượng có trong tập hợp không

</template>
</Parallel>

<Parallel>
<template #en>

20. All generic collections implement this interface 21. How you remove something from a queue 19. An easy way to keep track of categories 20. All generic collections implement this interface 21. How you remove something from a queue

</template>
<template #vi>

20. Mọi tập hợp generic triển khai giao diện này 21. Cách xóa mục khỏi queue 19. Cách dễ theo dõi danh mục 20. Mọi tập hợp generic triển khai giao diện này 21. Cách xóa mục khỏi queue

</template>
</Parallel>

<h2><span class="hh-en">Down</span> <span class="hh-vi">Dọc</span></h2>

<Parallel>
<template #en>

- values 2. This collection is first-in, first-out
- Down 1. The generic collection that lets you map keys to 1. The generic collection that lets you map keys to values

2. This collection is first-in, first-out 4. The built-in class that lets your program write text 4. The built-in class that lets your program write text to the output

- to the output 5. A method to find out how many things are in a 5. A method to find out how many things are in a collection
- collection 7. The only method in the IComparable interface

7. The only method in the IComparable interface 8. Most professional projects start with this 8. Most professional projects start with this 12. An object that implements this interface helps your list sort its contents 12. An object that implements this interface helps your list sort its contents 14. How you add something to a queue 16. This collection is first-in, last-out 14. How you add something to a queue 17. How you add something to a stack 16. This collection is first-in, last-out

</template>
<template #vi>

- values 2. Tập hợp này vào trước ra trước / - Dọc 1. Tập hợp generic ánh xạ khóa tới / 1. Tập hợp generic ánh xạ khóa tới giá trị / 2. Tập hợp này vào trước ra trước 4. Lớp dựng sẵn cho chương trình ghi chữ / 4. Lớp dựng sẵn cho chương trình ghi chữ ra output / - ra output 5. Phương thức biết có bao nhiêu mục trong / 5. Phương thức biết có bao nhiêu mục trong tập hợp / - tập hợp 7. Phương thức duy nhất trong IComparable / 7. Phương thức duy nhất trong IComparable 8. Hầu hết dự án chuyên nghiệp bắt đầu bằng cái này 8. Hầu hết dự án chuyên nghiệp bắt đầu bằng cái này 12. Đối tượng triển khai giao diện này giúp list sắp xếp 12. Đối tượng triển khai giao diện này giúp list sắp xếp nội dung 14. Cách thêm mục vào queue 16. Tập hợp này vào trước ra sau 14. Cách thêm mục vào queue 17. Cách thêm mục vào stack 16. Tập hợp này vào trước ra sau

</template>
</Parallel>

<Parallel>
<template #en>

18. This method returns the next object to come off of 17. How you add something to a stack

- a stack or queue 18. This method returns the next object to come off of a stack or queue

</template>
<template #vi>

18. Phương thức trả đối tượng tiếp theo lấy ra từ / 17. Cách thêm mục vào stack / - stack hay queue 18. Phương thức trả đối tượng tiếp theo lấy ra từ stack hay queue

</template>
</Parallel>

<figure id="fig-08-082" data-figs="8.82">
  <img src="/figs-vi/ch08/fig-08-082.jpg" alt="Fig. 8.82" />
  <figcaption><strong>Fig. 8.82</strong> Figure from Chapter 8: Enums and collections — Down<br><strong>Hình 8.82</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Dọc</figcaption>
</figure>

<h2><span class="hh-en">Collectioncross solution</span> <span class="hh-vi">Đáp án Collectioncross</span></h2>

<figure id="fig-08-083" data-figs="8.83">
  <img src="/figs-vi/ch08/fig-08-083.jpg" alt="Fig. 8.83" />
  <figcaption><strong>Fig. 8.83</strong> Figure from Chapter 8: Enums and collections — Collectioncross solution<br><strong>Hình 8.83</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Đáp án Collectioncross</figcaption>
</figure>

<Parallel>
<template #en>

Across 3. An instance of a \_\_\_\_\_\_\_\_\_\_\_\_\_\_ collection only works with one specific type. [generic]

6. A special kind of loop that only works on collections [foreach]

9. The name of the method you use to send a string to the output [writeline]

10. How you remove something from a stack [pop]

[list]

13. Two methods in a class with the same name but Down 1. The generic collection that lets you map keys to values [dictionary]

2. This collection is first-in, first-out [queue]

4. The built-in class that lets your program write text to the output [console]

5. A method to find out how many things are in a collection [count]

7. The only method in the IComparable interface [CompareTo]

8. Most professional projects start with this

</template>
<template #vi>

Ngang 3. Instance của tập hợp ______________ chỉ làm việc với một kiểu cụ thể. [generic] /  / 6. Vòng lặp đặc biệt chỉ làm việc trên tập hợp [foreach] /  / 9. Tên phương thức gửi chuỗi ra output [writeline] /  / 10. Cách xóa mục khỏi stack [pop] /  / [list] /  / 13. Hai phương thức cùng tên nhưng Dọc 1. Tập hợp generic ánh xạ khóa tới giá trị [dictionary] /  / 2. Tập hợp này vào trước ra trước [queue] /  / 4. Lớp dựng sẵn cho chương trình ghi chữ ra output [console] /  / 5. Phương thức biết có bao nhiêu mục trong tập hợp [count] /  / 7. Phương thức duy nhất trong IComparable [CompareTo] /  / 8. Hầu hết dự án chuyên nghiệp bắt đầu bằng cái này

</template>
</Parallel>

<figure id="fig-08-084" data-figs="8.84">
  <img src="/figs-vi/ch08/fig-08-084.jpg" alt="Fig. 8.84" />
  <figcaption><strong>Fig. 8.84</strong> Figure from Chapter 8: Enums and collections — Collectioncross solution<br><strong>Hình 8.84</strong> Hình từ Chương 8: Kiểu liệt kê và Tập hợp — Đáp án Collectioncross</figcaption>
</figure>
