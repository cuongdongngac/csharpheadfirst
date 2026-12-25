---
title: "Chapter 15: Events and delegates"
description: "Chương 15: Sự kiện và Ủy quyền"
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 14: Truy vấn dữ liệu và Xây dựng ứng dụng với LINQ</span><span class=\"nav-en\">Chapter 14: Querying data and building apps with LINQ</span></span>"
  link: "/ch14/querying-data-with-linq"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 16: Kiến trúc ứng dụng với mẫu MVVM</span><span class=\"nav-en\">Chapter 16: Architecting apps with the MVVM pattern</span></span>"
  link: "/ch16/architecting-apps-with-mvvm"
---

<h1><span class="hh-en">Chapter 15: Events and delegates</span> <span class="hh-vi">Chương 15: Sự kiện và Ủy quyền</span></h1>

<h2><span class="hh-en">What your code does when you're not looking</span> <span class="hh-vi">Những gì code làm khi bạn không chú ý</span></h2>

<figure id="fig-15-001" data-figs="15.1">
  <img src="/figs-vi/ch15/fig-15-001.jpg" alt="Fig. 15.1" />
  <figcaption><strong>Fig. 15.1</strong> Figure from Chapter 15: Events and delegates — What your code does when you're not looking<br><strong>Hình 15.1</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Những gì code làm khi bạn không chú ý</figcaption>
</figure>

<h2><span class="hh-en">Your objects are starting to think for themselves.</span> <span class="hh-vi">Đối tượng của bạn bắt đầu tự suy nghĩ.</span></h2>

<Parallel>
<template #en>

You can't always control what your objects are doing. Sometimes things…happen. And when they do, you want your objects to be smart enough to respond to anything that pops up. And that's what events are all about. One object publishes an event, other objects subscribe, and everyone works together to keep things moving. Which is great, until you want your object to take control over who can listen. That's when callbacks will come in handy.

</template>
<template #vi>

Bạn không lúc nào kiểm soát được đối tượng đang làm gì. Đôi khi chuyện... xảy ra. Khi đó bạn muốn đối tượng đủ thông minh phản ứng với mọi thứ phát sinh. Đó là ý nghĩa của sự kiện (event): một đối tượng phát sự kiện, đối tượng khác đăng ký, mọi phối hợp nhịp nhàng. Tuyệt — cho tới khi bạn muốn kiểm soát ai được nghe. Lúc đó callback lên tiếng.

</template>
</Parallel>

<h2><span class="hh-en">Ever wish your objects could think for themselves?</span> <span class="hh-vi">Bạn có từng muốn đối tượng tự biết nghĩ không?</span></h2>

<Parallel>
<template #en>

Suppose you're writing a baseball simulator. You're going to model a game, sell the software to the Yankees (they've got deep pockets, right?), and make a million bucks. You create your Ball, Pitcher, Umpire, and Fan objects, and a whole lot more. You even write code so that the Pitcher object can catch a ball.

Now you just need to connect everything together. You add an OnBallInPlay() method to Ball, and now you want your Pitcher object to respond with its event handler method. Once the methods are written, you just need to tie the separate methods together:

</template>
<template #vi>

Giả sử viết mô phỏng bóng chày, bán cho Yankees (giàu có, đúng không?), kiếm triệu đô. Tạo Ball, Pitcher, Umpire, Fan... Thậm chí code Pitcher bắt bóng.

Giờ chỉ cần nối mọi thứ: thêm OnBallInPlay() vào Ball, muốn Pitcher phản ứng bằng handler. Xong thì nối phương thức lại:

</template>
</Parallel>

<figure id="fig-15-002" data-figs="15.2">
  <img src="/figs-vi/ch15/fig-15-002.jpg" alt="Fig. 15.2" />
  <figcaption><strong>Fig. 15.2</strong> Figure from Chapter 15: Events and delegates — Ever wish your objects could think for themselves?<br><strong>Hình 15.2</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Bạn có từng muốn đối tượng tự biết nghĩ không?</figcaption>
</figure>

<h2><span class="hh-en">But how does an object KNOW to respond?</span> <span class="hh-vi">Nhưng đối tượng BIẾT phản ứng thế nào?</span></h2>

<Parallel>
<template #en>

Here's the problem. You really want your Ball object to only worry about getting hit, and your Pitcher object to only worry about catching balls that come its way. In other words, you really don't want the Ball telling the Pitcher, "I'm coming to you."

</template>
<template #vi>

Vấn đề là bạn muốn Ball chỉ lo việc bị đánh, Pitcher chỉ lo bắt bóng tới. Nói cách khác, không muốn Ball bảo Pitcher "Tôi đang bay tới anh đấy!"

</template>
</Parallel>

<figure id="fig-15-003" data-figs="15.3">
  <img src="/figs-vi/ch15/fig-15-003.jpg" alt="Fig. 15.3" />
  <figcaption><strong>Fig. 15.3</strong> Figure from Chapter 15: Events and delegates — But how does an object KNOW to respond?<br><strong>Hình 15.3</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Nhưng đối tượng BIẾT phản ứng thế nào?</figcaption>
</figure>

<Parallel>
<template #en>

That's a commonly used way of naming methods-we'll talk more about it later.

You want an object to worry about itself, not other objects. You're separating the concerns of each object.

</template>
<template #vi>

Cách đặt tên hay dùng — sẽ nói sau. / Bạn muốn đối tượng lo cho chính nó, không lo đối tượng khác. Đó là tách biệt trách nhiệm từng đối tượng.

</template>
</Parallel>

<h2><span class="hh-en">When an EVENT occurs…objects listen</span> <span class="hh-vi">Khi một SỰ KIỆN xảy ra… đối tượng lắng nghe</span></h2>

<Parallel>
<template #en>

What you need to do when the ball is hit is to use an event. An event is simply something that's happened in your program. Then, other objects can respond to that event-like our Pitcher object.

Even better, more than one object can listen for events. So the Pitcher could listen for a ball-being-hit event, as well as a Catcher, a ThirdBaseman, an Umpire, even a Fan. And each object can respond to the event differently.

So what we want is a Ball object that can raise an event. Then, we want to have other objects to subscribe to that particular type of event-that just means to listen for it, and to get notified when that event occurs. event, noun. a thing that happens, especially something of importance. The solar eclipse was an amazing event to behold.

</template>
<template #vi>

Cần dùng sự kiện khi bóng bị đánh. Sự kiện đơn giản là chuyện đã xảy ra trong chương trình. Đối tượng khác phản ứng — như Pitcher.

Hay hơn: nhiều đối tượng cùng nghe. Pitcher, Catcher, ThirdBaseman, Umpire, cả Fan cùng nghe "bóng bị đánh", mỗi cái phản ứng khác nhau.

Nên ta cần Ball ném được sự kiện, rồi đối tượng khác đăng ký (subscribe) — lắng nghe, được báo khi xảy ra. event, danh từ. sự việc xảy ra, nhất là quan trọng. Nhật thực là sự kiện kinh ngạc.

</template>
</Parallel>

<figure id="fig-15-004" data-figs="15.4">
  <img src="/figs-vi/ch15/fig-15-004.jpg" alt="Fig. 15.4" />
  <figcaption><strong>Fig. 15.4</strong> Figure from Chapter 15: Events and delegates — When an EVENT occurs…objects listen<br><strong>Hình 15.4</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Khi một SỰ KIỆN xảy ra… đối tượng lắng nghe</figcaption>
</figure>

<h2><span class="hh-en">Want to DO SOMETHING with an event? You need an event handler</span> <span class="hh-vi">Muốn LÀM GÌ ĐÓ với sự kiện? Cần trình xử lý sự kiện</span></h2>

<Parallel>
<template #en>

Once your object "hears" about an event, you can set up some code to run. That code is called an event handler. An event handler gets information about the event, and runs every time that event occurs.

Remember, all this happens without your intervention at runtime. So you write code to raise an event, and then you write code to handle those events, and fire up your application. Then, whenever an event is raised, your handler kicks into action…without you doing anything. And, best of all, your objects have separate concerns. They're worrying about themselves, not other objects.

</template>
<template #vi>

Nghe được sự kiện rồi, bạn đặt code chạy — gọi là trình xử lý sự kiện (event handler). Handler nhận thông tin sự kiện, chạy mỗi lần sự kiện phát sinh.

Mọi thứ tự động lúc chạy, không cần bạn can thiệp. Viết code ném, code xử lý, chạy app: hễ sự kiện phát là handler tự hoạt động. Và các đối tượng vẫn tách biệt trách nhiệm, lo cho mình.

</template>
</Parallel>

<figure id="fig-15-005" data-figs="15.5">
  <img src="/figs-vi/ch15/fig-15-005.jpg" alt="Fig. 15.5" />
  <figcaption><strong>Fig. 15.5</strong> Figure from Chapter 15: Events and delegates — Want to DO SOMETHING with an event? You need an event handler<br><strong>Hình 15.5</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Muốn LÀM GÌ ĐÓ với sự kiện? Cần trình xử lý sự kiện</figcaption>
</figure>

<h2><span class="hh-en">One object raises its event, others listen for it…</span> <span class="hh-vi">Một đối tượng ném sự kiện, các đối tượng khác lắng nghe…</span></h2>

<Parallel>
<template #en>

An event has a publisher and can have multiple subscribers. Let's take a look at how events, event handlers, and subscriptions work in C#:

</template>
<template #vi>

Sự kiện có một người phát (publisher), có nhiều người đăng ký (subscriber). Xem event, handler, subscription trong C#:

</template>
</Parallel>

<figure id="fig-15-006" data-figs="15.6">
  <img src="/figs-vi/ch15/fig-15-006.jpg" alt="Fig. 15.6" />
  <figcaption><strong>Fig. 15.6</strong> Figure from Chapter 15: Events and delegates — One object raises its event, others listen for it…<br><strong>Hình 15.6</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Một đối tượng ném sự kiện, các đối tượng khác lắng nghe…</figcaption>
</figure>

<h2><span class="hh-en">2</span> <span class="hh-vi">2</span></h2>

<Parallel>
<template #en>

- Something triggers an event.

The ball gets hit. It's time for the Ball object to raise a new event.

</template>
<template #vi>

- Có thứ kích hoạt sự kiện. / Bóng bị đánh. Đến lúc Ball ném sự kiện mới.

</template>
</Parallel>

<figure id="fig-15-007" data-figs="15.7">
  <img src="/figs-vi/ch15/fig-15-007.jpg" alt="Fig. 15.7" />
  <figcaption><strong>Fig. 15.7</strong> Figure from Chapter 15: Events and delegates — 2<br><strong>Hình 15.7</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — 2</figcaption>
</figure>

<h2><span class="hh-en">The ball raises an event. 3</span> <span class="hh-vi">Quả bóng ném sự kiện. 3</span></h2>

<Parallel>
<template #en>

A new event gets raised (we'll talk about exactly how that works in just a minute). That event also has some arguments, like the velocity of the ball, as well as its trajectory. Those arguments are attached to the event as an instance of an EventArgs object, and then the event is sent off, available to anyone listening for it.

Sometimes we'll talk about raising an event, or firing it, or invoking it-they're all the same thing. People just use different names for it.

</template>
<template #vi>

Sự kiện mới được ném (sẽ nói kỹ sau), kèm đối số như vận tốc, quỹ đạo bóng. Đối số đính kèm dạng instance EventArgs, rồi gửi đi cho mọi người đang nghe.

Có lúc nói ném (raise), bắn (fire), gọi (invoke) sự kiện — đều một ý, chỉ khác tên gọi.

</template>
</Parallel>

<figure id="fig-15-008" data-figs="15.8">
  <img src="/figs-vi/ch15/fig-15-008.jpg" alt="Fig. 15.8" />
  <figcaption><strong>Fig. 15.8</strong> Figure from Chapter 15: Events and delegates — The ball raises an event. 3<br><strong>Hình 15.8</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Quả bóng ném sự kiện. 3</figcaption>
</figure>

<h2><span class="hh-en">Then, the other objects handle the event</span> <span class="hh-vi">Rồi các đối tượng khác xử lý sự kiện</span></h2>

<Parallel>
<template #en>

Once an event is raised, all the objects subscribed to that event get notification, and can do something:

</template>
<template #vi>

Sự kiện ném xong, mọi đối tượng đăng ký nhận báo và làm việc:

</template>
</Parallel>

<figure id="fig-15-009" data-figs="15.9">
  <img src="/figs-vi/ch15/fig-15-009.jpg" alt="Fig. 15.9" />
  <figcaption><strong>Fig. 15.9</strong> Figure from Chapter 15: Events and delegates — Then, the other objects handle the event<br><strong>Hình 15.9</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Rồi các đối tượng khác xử lý sự kiện</figcaption>
</figure>

<h2><span class="hh-en">Connecting the dots</span> <span class="hh-vi">Nối các điểm lại</span></h2>

<figure id="fig-15-010" data-figs="15.10">
  <img src="/figs-vi/ch15/fig-15-010.jpg" alt="Fig. 15.10" />
  <figcaption><strong>Fig. 15.10</strong> Figure from Chapter 15: Events and delegates — Connecting the dots<br><strong>Hình 15.10</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Nối các điểm lại</figcaption>
</figure>

<Parallel>
<template #en>

- 2
- Next we'll need to define the event in the class that'll raise it. The ball class will have a line with the event keyword-this is how it informs other

objects about the event, so they can subscribe to it. This line can be anywhere in the class-it's usually near the property declarations. But as long as it's in the Ball class, other objects can subscribe to a ball's event. You saw the event keyword when you fired PropertyChanged events. Here's the BallInPlay event declaration:

</template>
<template #vi>

- 2 / Tiếp định nghĩa sự kiện trong lớp sẽ ném. Lớp Ball có dòng dùng event keyword — báo cho đối tượng khác đăng ký. Dòng này ở đâu cũng được, thường gần khai báo thuộc tính. Miễn trong Ball là đăng ký được. Bạn thấy event khi bắn PropertyChanged. Khai báo BallInPlay:

</template>
</Parallel>

<h2><span class="hh-en">public event EventHandler BallInPlay;</span> <span class="hh-vi">public event EventHandler BallInPlay;</span></h2>

<Parallel>
<template #en>

Events are usually public. This event is defined in the Ball class, but we'll want Pitcher, Umpire, etc., to be able to reference it. You could make it private if you only wanted other instances of the same class to subscribe to it.

After the event keyword comes EventHandler. That's not a reserved C# keyword-it's defined as part of .NET. The reason you need it is to tell the objects subscribing to the event what their event handler methods should look like.

</template>
<template #vi>

Sự kiện thường public để Pitcher, Umpire... tham chiếu. Muốn chỉ instance cùng lớp đăng ký thì private.

Sau event là EventHandler — không phải từ khóa C#, được định nghĩa trong .NET. Dùng để báo cho subscriber biết handler phải có dạng thế nào.

</template>
</Parallel>

<Parallel>
<template #en>

When you use EventHandler, you're telling other methods that their event handlers need to take two parameters: an object named sender and an EventArgs reference named e. sender is a reference to the object that raised the event, and e is a reference to an EventArgs object.

</template>
<template #vi>

Dùng EventHandler báo handler nhận hai tham số: object sender, EventArgs e. sender là đối tượng ném sự kiện, e chứa thông tin.

</template>
</Parallel>

<h2><span class="hh-en">The subscribing classes need event handler methods. 3</span> <span class="hh-vi">Lớp đăng ký cần phương thức xử lý sự kiện. 3</span></h2>

<Parallel>
<template #en>

Every object that has to subscribe to the Ball's BallInPlay event needs to have an event handler. You already know how event handlers work-every time you added a method to handle a button's Click event or a NumericUpDown's ValueChanged event, the IDE added an event handler method to your class. The Ball's BallInPlay event is no different, and an event handler for it should look pretty familiar:

</template>
<template #vi>

Mọi đối tượng đăng ký BallInPlay cần handler. Như đã làm với Click của Button, ValueChanged của NumericUpDown, IDE thêm handler. BallInPlay cũng vậy:

</template>
</Parallel>

<h2><span class="hh-en">void ball\_BallInPlay(object sender, EventArgs e)</span> <span class="hh-vi">void ball_BallInPlay(object sender, EventArgs e)</span></h2>

<Parallel>
<template #en>

There's no C# rule that says your event handlers need to be named a certain way, but there's a pretty standard naming convention: the name of the object reference, followed by an underscore, followed by the name of the event.

The class that has this particular event handler method has a Ball reference variable called ball, so its BallInPlay event handler starts with "ball\_", followed by the name of the event being handled, "BallInPlay".

</template>
<template #vi>

Không có luật đặt tên handler, nhưng quy ước phổ biến: tên biến tham chiếu + dấu gạch dưới + tên sự kiện.

Lớp này có biến Ball tên ball, nên handler là "ball_" + "BallInPlay".

</template>
</Parallel>

<h2><span class="hh-en">4</span> <span class="hh-vi">4</span></h2>

<Parallel>
<template #en>

- Each individual object subscribes to the event.

Once we've got the event handler set up, the various Pitcher, Umpire, ThirdBaseman, and Fan objects need to hook up their own event handlers. Each one of them will have its own specific ball\_BallInPlay method that responds differently to the event. So if there's a Ball object reference variable or field called ball, then the += operator will hook up the event handler:

</template>
<template #vi>

- Từng đối tượng tự đăng ký. / Pitcher, Umpire, ThirdBaseman, Fan nối handler riêng, mỗi cái ball_BallInPlay phản ứng khác. Nếu có biến/trường ball, toán tử += nối:

</template>
</Parallel>

<h2><span class="hh-en">ball.BallInPlay += new EventHandler(ball\_BallInPlay);</span> <span class="hh-vi">ball.BallInPlay += new EventHandler(ball_BallInPlay);</span></h2>

<Parallel>
<template #en>

This tells C# to hook the event handler up to the BallInPlay event of whatever object the ball reference is pointing to.

The += operator tells C# to subscribe an event handler to an event.

This part specifies which event handler method to subscribe to the event.

The event handler method's signature (its parameters and return value) has to match the one defined by EventHandler or the program won't compile.

Turn the page; there's a little more....

The BallInPlay event declaration listed its event type as EventHandler, which means that it needs to take two parameters-an object called sender and an EventArgs called e-and have no return value.

</template>
<template #vi>

Báo C# nối handler vào BallInPlay của đối tượng ball trỏ tới. / += nối handler vào sự kiện. / Chỉ phương thức nào đăng ký. / Chữ ký (tham số, giá trị trả) phải khớp EventHandler nếu không không biên dịch. / Lật trang còn chút nữa.... / BallInPlay dùng EventHandler nên cần hai tham số (object sender, EventArgs e), không trả về.

</template>
</Parallel>

<figure id="fig-15-011" data-figs="15.11">
  <img src="/figs-vi/ch15/fig-15-011.jpg" alt="Fig. 15.11" />
  <figcaption><strong>Fig. 15.11</strong> Figure from Chapter 15: Events and delegates — ball.BallInPlay += new EventHandler(ball\_BallInPlay);<br><strong>Hình 15.11</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — ball.BallInPlay += new EventHandler(ball_BallInPlay);</figcaption>
</figure>

<h2><span class="hh-en">Use a standard name when you add a method to raise an event</span> <span class="hh-vi">Dùng tên chuẩn cho phương thức ném sự kiện</span></h2>

<Parallel>
<template #en>

Take a minute and go to the code for any page in a Windows Store app, and type the keyword override any place you'd declare a method. As soon as you press space, an IntelliSense window pops up:

</template>
<template #vi>

Thử vào code trang Windows Store gõ override ở chỗ khai báo phương thức, nhấn cách, IntelliSense hiện:

</template>
</Parallel>

<figure id="fig-15-012" data-figs="15.12">
  <img src="/figs-vi/ch15/fig-15-012.jpg" alt="Fig. 15.12" />
  <figcaption><strong>Fig. 15.12</strong> Figure from Chapter 15: Events and delegates — Use a standard name when you add a method to raise an event<br><strong>Hình 15.12</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Dùng tên chuẩn cho phương thức ném sự kiện</figcaption>
</figure>

<Parallel>
<template #en>

There are a huge number of events that a XAML Page object can raise, and every one of them has its own method that raises it. The page's OnDoubleTapped() raises the DoubleTappedEvent event (which it inherits from a superclass called UIElement), and that's the whole reason it's there. So the Ball event will follow the same convention: we'll make sure it has a method called OnBallInPlay that takes a BallEventArgs object as a parameter. The baseball simulator will call that method any time it needs the ball to raise its BallInPlay event-so when the simulator detects that the bat hit the ball, it'll create a new instance of BallEventArgs with the ball's trajectory and distance and pass it to OnBallInPlay().

</template>
<template #vi>

Đối tượng Page XAML ném vô số sự kiện, mỗi cái có phương thức ném riêng. OnDoubleTapped() ném DoubleTappedEvent (kế thừa từ UIElement). Ball cũng theo quy ước: có OnBallInPlay nhận BallEventArgs. simulator gọi phương thức này khi phát gậy chạm bóng, tạo BallEventArgs quỹ đạo, khoảng cách truyền vào.

</template>
</Parallel>

<Parallel>
<template #en>

Q: Why do I need to include the word EventHandler when I declare an event? I thought the event handler was what the other objects used to subscribe to the events.

A: That's true-when you need to subscribe to an event, you write a method called an event handler. But did you notice how we used EventHandler in the event declaration (step #2) and in the line to subscribe the event handler to it (step #4)? What EventHandler does is define the signature of the event-it tells the objects subscribing to the event exactly how they need to define their event handler methods. Specifically, it says that if you want to subscribe a method to this event, it needs to take two parameters (an object and an EventArgs reference) and have a void return value.

</template>
<template #vi>

Hỏi: Sao khai báo sự kiện phải có EventHandler? Tưởng handler là cái đối tượng khác dùng để đăng ký?

Đ: Đúng, để đăng ký bạn viết handler. Nhưng EventHandler xuất hiện cả ở khai báo (bước #2) lẫn dòng đăng ký (#4). EventHandler định nghĩa chữ ký sự kiện: báo subscriber handler phải nhận hai tham số (object, EventArgs) và trả void.

</template>
</Parallel>

<Parallel>
<template #en>

Q: What happens if I try to use a method that doesn't match the ones that are defined by EventHandler?

A: Then your program won't compile. The compiler will make sure that you don't ever accidentally subscribe an incompatible event handler method to an event. That's why the standard event handler, EventHandler, is so useful-as soon as you see it, you know exactly what your event handler method needs to look like.

- Q:Wait, "standard" event handler? There are other kinds of event handlers?

A:Yes! Your events don't have to send an object and an EventArgs.

In fact, they can send anything at all-or nothing at all! Look at the IntelliSense window at the bottom of the facing page. Notice how the OnDragEnter method takes a DragEventArgs reference instead of an EventArgs reference? DragEventArgs inherits from EventArgs, just like BallEventArgs does. The page's DragDrop event doesn't use EventHandler. It uses something else, DragEventHandler, and if you want to handle it, your event handler method needs to take an object and a DragEventArgs reference.

</template>
<template #vi>

Hỏi: Dùng phương thức không khớp EventHandler thì sao?

Đ: Không biên dịch. Trình biên dịch ngừa đăng ký sai. Nhờ EventHandler chuẩn, nhìn vào là biết handler phải thế nào.

- Hỏi: Handler "chuẩn"? Có loại khác à?

Đ: Có! Sự kiện không nhất thiết gửi object, EventArgs, thậm chí gửi gì cũng được.

OnDragEnter nhận DragEventArgs thay EventArgs, kế thừa EventArgs như BallEventArgs. DragDrop dùng DragEventHandler, handler nhận object, DragEventArgs.

</template>
</Parallel>

<Parallel>
<template #en>

The parameters of the event are defined by a delegate-EventHandler and DragEventHandler are two examples of delegates. But we'll talk more about that in a minute.

Q: So I can probably have my event handlers return something other than void, too, right?

A: Well, you can, but it's often a bad idea. If you don't return void from your handler, you can't chain event handlers. That means you can't connect more than one handler to each event. Since chaining is a handy feature, you'd do best to always return void from your event handlers.

- Q:Chaining? What's that?

A: It's how more than one object can subscribe to the same event-they chain their event handlers onto the event, one after another. We'll talk a lot more about that in a minute, too.

</template>
<template #vi>

Tham số sự kiện do delegate định nghĩa — EventHandler, DragEventHandler là hai ví dụ (sẽ nói kỹ).

Hỏi: Handler trả về gì đó khác void được không?

Đ: Được nhưng thường tệ. Không trả void thì không nối chuỗi handler được, tức không gắn nhiều handler vào một sự kiện. Nên luôn void.

- Hỏi: Nối chuỗi là gì?

Đ: Nhiều đối tượng đăng ký cùng sự kiện, nối handler nối tiếp nhau. Sẽ nói kỹ sau.

</template>
</Parallel>

<Parallel>
<template #en>

Q: Is that why I used += when when I added my event handler? Like I'm somehow adding a new handler to existing handlers?

A: Exactly! Any time you add an event handler, you want to use +=. That way, your handler doesn't replace existing handlers. It just becomes one in what may be a very long chain of other event handlers, all of which are listening to the same event.

Q:Why does the ball use "this" when it raises the BallInPlay() event?

A:Because that's the first parameter of the standard event handler. Have you noticed how every Click event handler method has a parameter "object sender"? That parameter is a reference to the object that's raising the event. So if you're handling a button click, sender points to the button that was clicked. And if you're handling a BallInPlay event, sender will point to the Ball object that's in play-and the ball sets that parameter to this when it raises the event. A SINGLE event is always raised by a SINGLE object.

But a SINGLE event can be responded to by MULTIPLE objects.

</template>
<template #vi>

Hỏi: Đó là lý do dùng += khi thêm handler? Như thêm handler mới vào mấy handler có sẵn?

Đ: Đúng! Luôn dùng += để không thay handler cũ mà nối thêm vào chuỗi.

Hỏi: Sao Ball dùng "this" khi ném BallInPlay?

Đ: Vì đó là tham số đầu handler chuẩn. Mọi Click handler có "object sender" — tham chiếu đối tượng ném sự kiện. Với BallInPlay, sender trỏ Ball đang chơi, ball gán this. MỘT sự kiện luôn do MỘT đối tượng ném.

Nhưng MỘT sự kiện có NHIỀU đối tượng phản ứng.

</template>
</Parallel>

<h2><span class="hh-en">The IDE generates event handlers for you automatically</span> <span class="hh-vi">IDE tự sinh trình xử lý sự kiện</span></h2>

<Parallel>
<template #en>

Many programmers follow the same convention for naming their event handlers. If there's a Ball object that has a BallInPlay event and the name of the reference holding the object is called ball, then the event handler would typically be named ball\_BallInPlay(). That's not a hard-and-fast rule, but if you write your code like that, it'll be a lot easier for other programmers to read.

Luckily, the IDE makes it really easy to name your event handlers this way. It has a feature that automatically adds event handler methods for you when you're working with a class that raises an event. It shouldn't be too surprising that the IDE can do this for you-after all, this is exactly what it does when you double-click on a button in the designer. (This may seem familiar because you've done it in earlier chapters.)

</template>
<template #vi>

Nhiều dev theo quy ước: Ball có BallInPlay, biến ball → handler ball_BallInPlay(). Không bắt buộc nhưng dễ đọc.

IDE hỗ trợ đặt tên này tự động khi làm việc với lớp ném sự kiện — như nhấp đúp nút trong designer.

</template>
</Parallel>

<figure id="fig-15-013" data-figs="15.13">
  <img src="/figs-vi/ch15/fig-15-013.jpg" alt="Fig. 15.13" />
  <figcaption><strong>Fig. 15.13</strong> Figure from Chapter 15: Events and delegates — The IDE generates event handlers for you automatically<br><strong>Hình 15.13</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — IDE tự sinh trình xử lý sự kiện</figcaption>
</figure>

<h2><span class="hh-en">Start a new blank Windows Store app and add the Ball and BallEventArgs.</span> <span class="hh-vi">Tạo Blank App thêm Ball, BallEventArgs.</span></h2>

```
Here's the Ball class: class Ball { public event EventHandler BallInPlay; public void OnBallInPlay(BallEventArgs e) { EventHandler ballInPlay = BallInPlay; if (ballInPlay != null) ballInPlay(this, e); } } And here's the BallEventArgs class: class BallEventArgs : EventArgs { public int Trajectory { get; private set; } public int Distance { get; private set; } public BallEventArgs(int trajectory, int distance) { this.Trajectory = trajectory; this.Distance = distance; } }
```

<h2><span class="hh-en">Start adding the Pitcher's constructor. 2</span> <span class="hh-vi">Bắt đầu hàm khởi tạo Pitcher. 2</span></h2>

<Parallel>
<template #en>

Add a new Pitcher class to your project. Then give it a constructor that takes a Ball reference called ball as a parameter. There will be one line of code in the constructor to add its event handler to ball.BallInPlay. Start typing the statement, but don't type += yet.

</template>
<template #vi>

Thêm lớp Pitcher, hàm khởi tạo nhận Ball ball. Một dòng nối handler vào ball.BallInPlay. Gõ bắt đầu, chưa gõ +=.

</template>
</Parallel>

```
public Pitcher(Ball ball) { ball.BallInPlay }
```

<h2><span class="hh-en">Type += and the IDE will finish the statement for you. 3</span> <span class="hh-vi">Gõ += IDE hoàn thiện lệnh. 3</span></h2>

<Parallel>
<template #en>

As soon as you type += in the statement, the IDE displays a very useful little box:

</template>
<template #vi>

Vừa gõ +=, IDE bật hộp nhỏ rất hữu ích:

</template>
</Parallel>

```
public Pitcher(Ball ball) { ball.BallInPlay += }
```

<Parallel>
<template #en>

When you press the Tab key, the IDE will finish the statement for you. It'll look like this:

</template>
<template #vi>

Nhấn Tab, IDE hoàn thiện lệnh:

</template>
</Parallel>

```
public Pitcher(Ball ball) { ball.BallInPlay += ball_BallInPlay; }
```

<h2><span class="hh-en">The IDE will add your event handler, too. 4</span> <span class="hh-vi">IDE cũng thêm handler. 4</span></h2>

<Parallel>
<template #en>

You're not done-you still need to add a method to chain onto the event. Luckily, the IDE takes care of that for you, too. After the IDE finishes the statement, it shows you another box:

</template>
<template #vi>

Chưa xong — cần thêm phương thức nối vào sự kiện. IDE lo luôn, hiện hộp:

</template>
</Parallel>

```
ball.BallInPlay +=
```

<Parallel>
<template #en>

Hit the Tab key again to make the IDE add this event handler method to your Pitcher class. The IDE will always follow the objectName\_HandlerName() convention:

</template>
<template #vi>

Nhấn Tab nữa IDE thêm handler vào Pitcher theo quy ước objectName_HandlerName():

</template>
</Parallel>

<figure id="fig-15-014" data-figs="15.14">
  <img src="/figs-vi/ch15/fig-15-014.jpg" alt="Fig. 15.14" />
  <figcaption><strong>Fig. 15.14</strong> Figure from Chapter 15: Events and delegates — The IDE will add your event handler, too. 4<br><strong>Hình 15.14</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — IDE cũng thêm handler. 4</figcaption>
</figure>

```
void ball_BallInPlay(object sender, EventArgs e) { throw new NotImplementedException(); } The IDE always fills in this NotImplementedException() as a placeholder, so if you run the code it'll throw an exception that tells you that you still need to implement something it filled in automatically.
```

<h2><span class="hh-en">Finish the pitcher's event handler. 5</span> <span class="hh-vi">Hoàn thiện handler Pitcher. 5</span></h2>

<Parallel>
<template #en>

Now that you've got the event handler's skeleton added to your class, fill in the rest of its code. The pitcher should catch any low balls; otherwise, he covers first base.

</template>
<template #vi>

Có khung handler, điền code: Pitcher bắt bóng thấp, nếu không thì chạy phủ base một.

</template>
</Parallel>

```
void ball_BallInPlay(object sender, EventArgs e) { if (e is BallEventArgs) { BallEventArgs ballEventArgs = e as BallEventArgs; if ((ballEventArgs.Distance < 95) && (ballEventArgs.Trajectory < 60)) CatchBall(); else CoverFirstBase(); } } You'll add these methods in a minute.
```

<Parallel>
<template #en>

Since BallEventArgs is a subclass of EventArgs, we'll downcast it using the as keyword so we can use its properties.

</template>
<template #vi>

Vì BallEventArgs là lớp con EventArgs, ép xuống bằng as để dùng thuộc tính.

</template>
</Parallel>

<figure id="fig-15-015" data-figs="15.15">
  <img src="/figs-vi/ch15/fig-15-015.jpg" alt="Fig. 15.15" />
  <figcaption><strong>Fig. 15.15</strong> Figure from Chapter 15: Events and delegates — Finish the pitcher's event handler. 5<br><strong>Hình 15.15</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Hoàn thiện handler Pitcher. 5</figcaption>
</figure>

<Parallel>
<template #en>

It's time to put what you've learned so far into practice. Your job is to complete the Ball and Pitcher classes, add a Fan class, and make sure they all work together with a very basic version of your baseball simulator.

</template>
<template #vi>

Đưa vào thực hành: hoàn thiện Ball, Pitcher, thêm Fan, phối hợp bằng phiên bản mô phỏng cơ bản.

</template>
</Parallel>

<h2><span class="hh-en">Complete the Pitcher class. 1</span> <span class="hh-vi">Hoàn thiện lớp Pitcher. 1</span></h2>

<Parallel>
<template #en>

Below is what we've got for Pitcher. Add the CatchBall() and CoverFirstBase() methods. Both should create a string saying that the catcher has either caught the ball or run to first base, and add that string to a public ObservableCollection&lt;string&gt; called PitcherSays.

</template>
<template #vi>

Dưới đây là Pitcher. Thêm CatchBall(), CoverFirstBase(): tạo chuỗi báo bắt được bóng hay chạy base một, thêm vào ObservableCollection&lt;string&gt; public PitcherSays.

</template>
</Parallel>

```
class Pitcher { public Pitcher(Ball ball) { ball.BallInPlay += new EventHandler(ball_BallInPlay); } void ball_BallInPlay(object sender, EventArgs e) { if (e is BallEventArgs){ BallEventArgs ballEventArgs = e as BallEventArgs; if ((ballEventArgs.Distance < 95) && (ballEventArgs.Trajectory < 60)) CatchBall(); else CoverFirstBase(); } } } You'll need to implement these two methods to add a string to the PitcherSays ObservableCollection.
```

<h2><span class="hh-en">2</span> <span class="hh-vi">2</span></h2>

<Parallel>
<template #en>

- Write a Fan class.

Create another class called Fan. Fan should also subscribe to the BallInPlay event in its constructor. The fan's event handler should see if the distance is greater than 400 feet and the trajectory is greater than 30 (a home run), and grab for a glove to try to catch the ball if it is. If not, the fan should scream and yell. Everything that the fan screams and yells should be added to an ObservableCollection&lt;string&gt; called FanSays.

</template>
<template #vi>

- Viết lớp Fan. / Fan cũng đăng ký BallInPlay trong hàm khởi tạo. Handler kiểm tra khoảng cách >400 feet và quỹ đạo >30 (home run) thì với tay bắt, không thì hét lên. Mọi tiếng hét thêm vào ObservableCollection&lt;string&gt; FanSays.

</template>
</Parallel>

<figure id="fig-15-016" data-figs="15.16">
  <img src="/figs-vi/ch15/fig-15-016.jpg" alt="Fig. 15.16" />
  <figcaption><strong>Fig. 15.16</strong> Figure from Chapter 15: Events and delegates — 2<br><strong>Hình 15.16</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — 2</figcaption>
</figure>

<figure id="fig-15-017" data-figs="15.17">
  <img src="/figs-vi/ch15/fig-15-017.jpg" alt="Fig. 15.17" />
  <figcaption><strong>Fig. 15.17</strong> Figure from Chapter 15: Events and delegates — 2<br><strong>Hình 15.17</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — 2</figcaption>
</figure>

<figure id="fig-15-018" data-figs="15.18">
  <img src="/figs-vi/ch15/fig-15-018.jpg" alt="Fig. 15.18" />
  <figcaption><strong>Fig. 15.18</strong> Figure from Chapter 15: Events and delegates — 2<br><strong>Hình 15.18</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — 2</figcaption>
</figure>

<Parallel>
<template #en>

object

</template>
<template #vi>

object

</template>
</Parallel>

<h2><span class="hh-en">Build a very simple simulator. 3</span> <span class="hh-vi">Xây simulator rất đơn giản. 3</span></h2>

<Parallel>
<template #en>

If you didn't do it already, create a new Windows Store Blank App, replace MainPage.xaml with a Basic Page, and add the following BaseballSimulator class. Then add it as a static resource to the page.

</template>
<template #vi>

Nếu chưa, tạo Blank App thay MainPage bằng Basic Page, thêm BaseballSimulator, đưa làm static resource.

</template>
</Parallel>

```
using System.Collections.ObjectModel; class BaseballSimulator { private Ball ball = new Ball(); private Pitcher pitcher; private Fan fan; public ObservableCollection<string> FanSays { get { return fan.FanSays; } } public ObservableCollection<string> PitcherSays { get { return pitcher.PitcherSays; } } public int Trajectory { get; set; } public int Distance { get; set; } public BaseballSimulator() { pitcher = new Pitcher(ball); fan = new Fan(ball); } public void PlayBall() { BallEventArgs ballEventArgs = new BallEventArgs(Trajectory, Distance); ball.OnBallInPlay(ballEventArgs); } }
```

<h2><span class="hh-en">Build the main page. 4</span> <span class="hh-vi">Xây trang chính. 4</span></h2>

<Parallel>
<template #en>

Can you come up with the XAML just from looking at the screenshot to the right? The two TextBox controls are bound to the Trajectory and Distance properties of the BaseballSimulator static resource, and the pitcher and fan chatter are ListView controls bound to the two ObservableCollections.

See if you can make your simulator generate the above fan and pitcher chatter with three successive balls put into play. Write down the values you used to get the result below:

</template>
<template #vi>

Chỉ nhìn ảnh chụp đoán XAML? Hai TextBox liên kết Trajectory, Distance của static resource; lời Pitcher, Fan là ListView liên kết hai ObservableCollection.

Thử tạo ba bóng liên tiếp ra output như trên. Ghi giá trị dùng:

</template>
</Parallel>

<figure id="fig-15-019" data-figs="15.19">
  <img src="/figs-vi/ch15/fig-15-019.jpg" alt="Fig. 15.19" />
  <figcaption><strong>Fig. 15.19</strong> Figure from Chapter 15: Events and delegates — Build the main page. 4<br><strong>Hình 15.19</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Xây trang chính. 4</figcaption>
</figure>

<h2><span class="hh-en">Ball 1:</span> <span class="hh-vi">Bóng 1:</span></h2>

<Parallel>
<template #en>

Trajectory:

Distance:

</template>
<template #vi>

Quỹ đạo: / Khoảng cách:

</template>
</Parallel>

<h2><span class="hh-en">Ball 2:</span> <span class="hh-vi">Bóng 2:</span></h2>

<Parallel>
<template #en>

Trajectory:

Distance:

</template>
<template #vi>

Quỹ đạo: / Khoảng cách:

</template>
</Parallel>

<h2><span class="hh-en">Ball 3:</span> <span class="hh-vi">Bóng 3:</span></h2>

<Parallel>
<template #en>

Trajectory:

Distance:

It's time to put what you've learned so far into practice. Your job is to complete the Ball and Pitcher classes, add a Fan class, and make sure they all work together with a very basic version of your baseball simulator.

Here are the Ball and BallEventArgs from earlier, and the new Fan class that needed to be added:

</template>
<template #vi>

Quỹ đạo: / Khoảng cách: / Đưa vào thực hành: hoàn thiện Ball, Pitcher, thêm Fan, phối hợp mô phỏng. / Ball, BallEventArgs trước đó và Fan mới:

</template>
</Parallel>

<figure id="fig-15-020" data-figs="15.20">
  <img src="/figs-vi/ch15/fig-15-020.jpg" alt="Fig. 15.20" />
  <figcaption><strong>Fig. 15.20</strong> Figure from Chapter 15: Events and delegates — Ball 3:<br><strong>Hình 15.20</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Bóng 3:</figcaption>
</figure>

```
class Ball { public event EventHandler BallInPlay; public void OnBallInPlay(BallEventArgs e) { EventHandler ballInPlay = BallInPlay; if (ballInPlay != null) ballInPlay(this, e); } } class BallEventArgs : EventArgs { public int Trajectory { get; private set; } public int Distance { get; private set; } public BallEventArgs(int trajectory, int distance) { this.Trajectory = trajectory; this.Distance = distance; } } using System.Collections.ObjectModel; class Fan { public ObservableCollection<string> FanSays = new ObservableCollection<string>(); private int pitchNumber = 0; public Fan(Ball ball) { ball.BallInPlay += new EventHandler(ball_BallInPlay); } void ball_BallInPlay(object sender, EventArgs e) { pitchNumber++; if (e is BallEventArgs) { BallEventArgs ballEventArgs = e as BallEventArgs; if (ballEventArgs.Distance > 400 && ballEventArgs.Trajectory > 30) FanSays.Add("Pitch #" + pitchNumber + ": Home run! I'm going for the ball!"); else FanSays.Add("Pitch #" + pitchNumber + ": Woo-hoo! Yeah!"); } } } The only code-behind that the page needs is this Button_Click() event handler method: private void Button_Click(object sender, RoutedEventArgs e) { baseballSimulator.PlayBall(); } Read-only automatic properties work really well in event arguments because the event handlers only read the data passed to them. The OnBallInPlay() method just raises the BallInPlay event-but it has to check to make sure it's not null; otherwise, it'll throw an exception. The Fan object's constructor chains its event handler onto the BallInPlay event. The fan's BallInPlay event handler looks for any ball that's high and long.
```

<figure id="fig-15-021" data-figs="15.21">
  <img src="/figs-vi/ch15/fig-15-021.jpg" alt="Fig. 15.21" />
  <figcaption><strong>Fig. 15.21</strong> Figure from Chapter 15: Events and delegates — Ball 3:<br><strong>Hình 15.21</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Bóng 3:</figcaption>
</figure>

```
75 105 48 80 Here are the values we used to get the output. Yours might be a little different. Ball 3: Trajectory: Distance: Ball 2: Trajectory: Distance: Ball 1: Trajectory: Distance: 40 435 Here's the XAML for the page. It also needs: <local:BaseballSimulator x:Name="baseballSimulator"/> <Grid Grid.Row="1" Margin="120,0" DataContext="{StaticResource ResourceKey=baseballSimulator}"> <Grid.ColumnDefinitions> <ColumnDefinition Width="200" /> <ColumnDefinition/> </Grid.ColumnDefinitions> <StackPanel Margin="0,0,40,0"> <TextBlock Text="Trajectory" Style="{StaticResource GroupHeaderTextStyle}" Margin="0,0,0,20"/> <TextBox Text="{Binding Trajectory, Mode=TwoWay}" Margin="0,0,0,20"/> <TextBlock Text="Distance" Style="{StaticResource GroupHeaderTextStyle}" Margin="0,0,0,20"/> <TextBox Text="{Binding Distance, Mode=TwoWay}" Margin="0,0,0,20"/> <Button Content="Play ball!" Click="Button_Click"/> </StackPanel> <StackPanel Grid.Column="1"> <TextBlock Text="Pitcher says" Style="{StaticResource GroupHeaderTextStyle}" Margin="0,0,0,20"/> <ListView ItemsSource="{Binding PitcherSays}" Height="150"/> <TextBlock Text="Fan says" Style="{StaticResource GroupHeaderTextStyle}" Margin="0,0,0,20"/> <ListView ItemsSource="{Binding FanSays}" Height="150"/> </StackPanel> </Grid> And here's the Pitcher class (it needs using System.Collections.ObjectModel; at the top): class Pitcher { public ObservableCollection<string> PitcherSays = new ObservableCollection<string>(); private int pitchNumber = 0; public Pitcher(Ball ball) { ball.BallInPlay += ball_BallInPlay; } void ball_BallInPlay(object sender, EventArgs e) { pitchNumber++; if (e is BallEventArgs) { BallEventArgs ballEventArgs = e as BallEventArgs; if ((ballEventArgs.Distance < 95) && (ballEventArgs.Trajectory < 60)) CatchBall(); else CoverFirstBase(); } } private void CatchBall() { PitcherSays.Add("Pitch #" + pitchNumber + ": I caught the ball"); } private void CoverFirstBase() { PitcherSays.Add("Pitch #" + pitchNumber + ": I covered first base"); } } We gave you the pitcher's BallInPlay event handler. It looks for any low balls.
```

<h2><span class="hh-en">Generic EventHandlers let you define your own event types</span> <span class="hh-vi">EventHandler generic cho định nghĩa kiểu sự kiện riêng</span></h2>

```
Take a look at the event declaration in your Ball class: public event EventHandler BallInPlay;
```

<Parallel>
<template #en>

Now open up any Windows Forms app and take a look at the Click event declaration from a button form, and most of the other controls you used in the first part of this book:

</template>
<template #vi>

Giờ mở bất kỳ WinForms, nhìn khai báo Click của nút cùng hầu hết điều khiển chương đầu sách:

</template>
</Parallel>

```
public event EventHandler Click;
```

<Parallel>
<template #en>

Notice anything? They have different names, but they're declared exactly the same way. And while that works just fine, someone looking at your class declaration doesn't necessarily know that the BallEventHandler will always pass it a BallEventArgs when the event is fired. Luckily, .NET gives us a great tool to communicate that information very easily: a generic EventHandler. Change your ball's BallInPlay event handler so it looks like this:

The generic argument to EventHandler has to be a subclass of EventArgs.

</template>
<template #vi>

Thấy gì? Tên khác nhau nhưng khai báo y hệt. Nhưng người đọc không biết BallEventHandler luôn chuyển BallEventArgs. .NET có công cụ: EventHandler generic. Đổi BallInPlay:

</template>
</Parallel>

<h2><span class="hh-en">public event EventHandler&lt;BallEventArgs&gt; BallInPlay;</span> <span class="hh-vi">public event EventHandler&lt;BallEventArgs&gt; BallInPlay;</span></h2>

<Parallel>
<template #en>

You'll also need to change the OnBallInPlay method to replace EventHandler with EventHandler&lt;BallEventArgs&gt;. Now rebuild your code. You should see this error:

</template>
<template #vi>

Cũng đổi OnBallInPlay thay EventHandler bằng EventHandler&lt;BallEventArgs&gt;. Rebuild gặp lỗi:

</template>
</Parallel>

<figure id="fig-15-022" data-figs="15.22">
  <img src="/figs-vi/ch15/fig-15-022.jpg" alt="Fig. 15.22" />
  <figcaption><strong>Fig. 15.22</strong> Figure from Chapter 15: Events and delegates — public event EventHandler&lt;BallEventArgs&gt; BallInPlay;<br><strong>Hình 15.22</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — public event EventHandler&lt;BallEventArgs&gt; BallInPlay;</figcaption>
</figure>

<Parallel>
<template #en>

Now that you changed the event declaration, your reference to it in the Ball class needs to be updated too:

EventHandler&lt;BallEventArgs&gt; ballInPlay = BallInPlay;

</template>
<template #vi>

Đổi khai báo xong, tham chiếu trong Ball cũng cập nhật:

EventHandler&lt;BallEventArgs&gt; ballInPlay = BallInPlay;

</template>
</Parallel>

```
if (ballInPlay != null)
```

```
ballInPlay(this, e);
```

<h2><span class="hh-en">C# does implicit conversion when you leave out the new keyword and type</span> <span class="hh-vi">C# tự chuyển đổi khi bỏ new</span></h2>

<Parallel>
<template #en>

You used the IDE to automatically create this event handler method a few pages ago:

</template>
<template #vi>

Bạn dùng IDE tự tạo handler vài trang trước:

</template>
</Parallel>

```
ball.BallInPlay += ball_BallInPlay;
```

<Parallel>
<template #en>

When you use this syntax, C# does an implicit conversion and figures out the type for you. Try replacing that line in the Pitcher or Fan class with it:

</template>
<template #vi>

Dùng cú pháp này C# tự chuyển đổi suy kiểu. Thử thay dòng đó trong Pitcher hay Fan:

</template>
</Parallel>

```
ball.BallInPlay += new EventHandler<BallEventArgs>(ball_BallInPlay);
```

<Parallel>
<template #en>

Your program still runs just fine because the IDE automatically generated code that used implicit conversion. That way, you didn't have to modify the type when you changed the type of the event.

</template>
<template #vi>

Chương trình vẫn chạy vì IDE sinh code dùng chuyển đổi ngầm, nên đổi kiểu sự kiện không cần sửa.

</template>
</Parallel>

<h2><span class="hh-en">Windows Forms use many different events</span> <span class="hh-vi">WinForms dùng nhiều sự kiện</span></h2>

<Parallel>
<template #en>

We're going to switch gears and go back to desktop applications for the next two projects, because they give us a really good learning tool. That's because every time you've created a button, double-clicked on it in the designer, and written code for a method like button1\_ Click(), you've been working with events. (Windows Store apps use events too.)

</template>
<template #vi>

Hai dự án tới quay về desktop vì là công cụ học tốt: mỗi lần tạo nút, nhấp đúp, viết button1_Click() là bạn làm việc với sự kiện rồi (Windows Store cũng dùng sự kiện).

</template>
</Parallel>

<figure id="fig-15-023" data-figs="15.23">
  <img src="/figs-vi/ch15/fig-15-023.jpg" alt="Fig. 15.23" />
  <figcaption><strong>Fig. 15.23</strong> Figure from Chapter 15: Events and delegates — Windows Forms use many different events<br><strong>Hình 15.23</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — WinForms dùng nhiều sự kiện</figcaption>
</figure>

<Parallel>
<template #en>

Create a new Windows Forms Application project. Go to the Properties window for the form. Remember those icons at the top of the window? Click on the Events button (it's the one with the lightning bolt icon) to bring up the events page in the Properties window:

</template>
<template #vi>

Tạo Windows Forms Application, vào Properties của form. Nhớ biểu tượng đầu cửa sổ? Nhấn Events (tia sét):

</template>
</Parallel>

<figure id="fig-15-024" data-figs="15.24">
  <img src="/figs-vi/ch15/fig-15-024.jpg" alt="Fig. 15.24" />
  <figcaption><strong>Fig. 15.24</strong> Figure from Chapter 15: Events and delegates — Windows Forms use many different events<br><strong>Hình 15.24</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — WinForms dùng nhiều sự kiện</figcaption>
</figure>

<Parallel>
<template #en>

Scroll down to Click and doubleclick on the word Click to make the IDE add a new click event handler to your form that gets fired every time you click on it. And it'll add a line to Form1. Designer.cs to hook the event handler up to the event.

Double-click on the Click row in the events page. The IDE will automatically add an event handler method to your form called Form1\_Click. Add this line of code to it:

</template>
<template #vi>

Cuộn tới Click nhấp đúp chữ Click, IDE thêm handler Click chạy mỗi lần bấm form, thêm dòng nối vào Form1.Designer.cs.

Nhấp đúp dòng Click, IDE thêm Form1_Click. Thêm:

</template>
</Parallel>

```
private void Form1_Click(object sender, EventArgs e) { MessageBox.Show("You just clicked on the form"); }
```

<Parallel>
<template #en>

Visual Studio did more than just write a little method declaration for you, though. It also hooked the event handler up to the Form object's Click event. Open up Form1.Designer.cs and use the Quick Find (Edit→Find and Replace→Quick Find) feature in the IDE to search for the text Form1\_Click in the current project. You'll find this line of code:

</template>
<template #vi>

Visual Studio không chỉ khai báo phương thức mà còn nối handler vào Click của Form. Mở Form1.Designer.cs Quick Find (Edit→Find and Replace→Quick Find) tìm Form1_Click:

</template>
</Parallel>

```
this.Click += new System.EventHandler(this.Form1_Click);
```

<Parallel>
<template #en>

Now run the program and make sure your code works!

You're not done yet-flip the page!

</template>
<template #vi>

Chạy kiểm tra! / Chưa xong — lật trang!

</template>
</Parallel>

<figure id="fig-15-025" data-figs="15.25">
  <img src="/figs-vi/ch15/fig-15-025.jpg" alt="Fig. 15.25" />
  <figcaption><strong>Fig. 15.25</strong> Figure from Chapter 15: Events and delegates — Windows Forms use many different events<br><strong>Hình 15.25</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — WinForms dùng nhiều sự kiện</figcaption>
</figure>

<h2><span class="hh-en">One event, multiple handlers</span> <span class="hh-vi">Một sự kiện, nhiều handler</span></h2>

<Parallel>
<template #en>

Here's a really useful thing that you can do with events: you can chain them so that one event or delegate calls many methods, one after another. Let's add a few buttons to your application to see how it works.

- Add these two methods to your form class: 4
- Now add two buttons to your form. Double-click on each button to add its event handler. Here's the code for both event handlers: 5

</template>
<template #vi>

Việc rất hữu ích với sự kiện: nối chuỗi để một sự kiện gọi nhiều phương thức liên tiếp. Thêm vài nút xem.

- Thêm hai phương thức vào form: 4
- Thêm hai nút, nhấp đúp tạo handler. Code:

</template>
</Parallel>

```
private void SaySomething(object sender, EventArgs e) { MessageBox.Show("Something"); } private void SaySomethingElse(object sender, EventArgs e) { MessageBox.Show("Something else"); }
```

```
private void button1_Click(object sender, EventArgs e) { this.Click += new EventHandler(SaySomething); } private void button2_Click(object sender, EventArgs e) { this.Click += new EventHandler(SaySomethingElse); }
```

<Parallel>
<template #en>

Q: When I added a new event handler to the Pitcher object, why did the IDE make it throw an exception?

A: It added code to throw a NotImplementedException to remind you that you still need to implement code there. That's a really useful exception, because you can use it as a placeholder just like the IDE did. For example, you'll typically use it when you need to build the skeleton of a class but you don't want to fill in all the code yet. That way, if your program throws that exception, you know it's because you still need to finish the code, and not because your program is broken.

Before you go on, take a minute and think about what those two buttons do. Each button hooks up a new event handler to the form's Click event. In the first three steps, you used the IDE to add an event handler as usual to pop up a message box every time the form fired its Click event-it added code to Form1.Designer.cs that used the += operator to hook up its event handler.

</template>
<template #vi>

Hỏi: Khi thêm handler cho Pitcher, sao IDE bắt ném ngoại lệ?

Đ: Thêm NotImplementedException nhắc bạn còn phải viết. Rất hữu ích làm placeholder, như khi dựng khung lớp chưa điền hết. Nếu chạy gặp lỗi đó, bạn biết là chưa xong chứ không phải hỏng.

Trước khi tiếp, nghĩ hai nút làm gì: mỗi nút nối handler mới vào Click. Ba bước đầu IDE nối handler hiện hộp thông báo, dùng += trong Form1.Designer.cs.

</template>
</Parallel>

<Parallel>
<template #en>

Now you added two buttons that use the exact same syntax to chain additional event handlers onto the same Click event. So before you go on, try to guess what will happen if you run the program, click the first button, then click the second button, and then click on the form. Can you figure it out before you run the program?

We're using a Windows Forms application for this project to take advantage of the way Windows Forms use events. This will work with any event, but the button's Click event makes it very easy to explore how this works.

</template>
<template #vi>

Giờ hai nút dùng đúng cú pháp nối thêm handler vào cùng Click. Đoán chuyện gì khi chạy, nhấn nút 1, nút 2, rồi nhấn form? Đoán trước khi chạy nhé!

Dùng WinForms để khai thác cách dùng sự kiện; làm được với mọi sự kiện, Click tiện nhất.

</template>
</Parallel>

<figure id="fig-15-026" data-figs="15.26">
  <img src="/figs-vi/ch15/fig-15-026.jpg" alt="Fig. 15.26" />
  <figcaption><strong>Fig. 15.26</strong> Figure from Chapter 15: Events and delegates — One event, multiple handlers<br><strong>Hình 15.26</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Một sự kiện, nhiều handler</figcaption>
</figure>

<h2><span class="hh-en">Event handlers always need to be "hooked up."</span> <span class="hh-vi">Handler luôn cần được "nối" vào sự kiện.</span></h2>

<Parallel>
<template #en>

If you drag a button onto your form and add a method called button1\_Click() that has the right parameters but isn't registered to listen to your button, the method won't ever get called. Double-click on the button in the designer-the IDE will see the default event handler name is taken, so it'll add an event handler for the button called button1\_Click\_1().

</template>
<template #vi>

Kéo nút, thêm button1_Click() đúng tham số nhưng chưa đăng ký thì không bao giờ chạy. Nhấp đúp nút, IDE thấy tên đã dùng nên thêm button1_Click_1().

</template>
</Parallel>

<figure id="fig-15-027" data-figs="15.27">
  <img src="/figs-vi/ch15/fig-15-027.jpg" alt="Fig. 15.27" />
  <figcaption><strong>Fig. 15.27</strong> Figure from Chapter 15: Events and delegates — Event handlers always need to be "hooked up."<br><strong>Hình 15.27</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Handler luôn cần được "nối" vào sự kiện.</figcaption>
</figure>

<figure id="fig-15-028" data-figs="15.28">
  <img src="/figs-vi/ch15/fig-15-028.jpg" alt="Fig. 15.28" />
  <figcaption><strong>Fig. 15.28</strong> Figure from Chapter 15: Events and delegates — Event handlers always need to be "hooked up."<br><strong>Hình 15.28</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Handler luôn cần được "nối" vào sự kiện.</figcaption>
</figure>

<Parallel>
<template #en>

Now run your program and do this:

- ≥ ≥ Click the form-you'll see a message box pop up that says, "You just clicked on the form."
- ≥ ≥ Now click button1 and then click on the form again. You'll see two message boxes pop up: "You just clicked on the form" and then "Something."
- ≥ ≥ Click button2 twice and then click on the form again. You'll see four message boxes: "You just clicked on the form," "Something," "Something else," and "Something else."

</template>
<template #vi>

Chạy làm:

- ≥ ≥ Nhấn form: hiện "You just clicked on the form."
- ≥ ≥ Nhấn button1 rồi form: hai hộp "You just clicked on the form", "Something."
- ≥ ≥ Nhấn button2 hai lần rồi form: bốn hộp "You just clicked on the form", "Something", "Something else", "Something else."

</template>
</Parallel>

<figure id="fig-15-029" data-figs="15.29">
  <img src="/figs-vi/ch15/fig-15-029.jpg" alt="Fig. 15.29" />
  <figcaption><strong>Fig. 15.29</strong> Figure from Chapter 15: Events and delegates — Event handlers always need to be "hooked up."<br><strong>Hình 15.29</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Handler luôn cần được "nối" vào sự kiện.</figcaption>
</figure>

<figure id="fig-15-030" data-figs="15.30">
  <img src="/figs-vi/ch15/fig-15-030.jpg" alt="Fig. 15.30" />
  <figcaption><strong>Fig. 15.30</strong> Figure from Chapter 15: Events and delegates — Event handlers always need to be "hooked up."<br><strong>Hình 15.30</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Handler luôn cần được "nối" vào sự kiện.</figcaption>
</figure>

<figure id="fig-15-031" data-figs="15.31">
  <img src="/figs-vi/ch15/fig-15-031.jpg" alt="Fig. 15.31" />
  <figcaption><strong>Fig. 15.31</strong> Figure from Chapter 15: Events and delegates — Event handlers always need to be "hooked up."<br><strong>Hình 15.31</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Handler luôn cần được "nối" vào sự kiện.</figcaption>
</figure>

<h2><span class="hh-en">So what happened?</span> <span class="hh-vi">Vậy chuyện gì đã xảy ra?</span></h2>

<Parallel>
<template #en>

Every time you clicked one of the buttons, you chained another method-either Something() or SomethingElse()-onto the form's Click event. You can keep clicking the buttons, and they'll keep chaining the same methods onto the event. The event doesn't care how many methods are chained on, or even if the same method is in the chain more than once. It'll just call them all every time the event fires, one after another, in the order they were added.

When you click these different event handlers buttons, they chain onto the form's Click event.

That means you won't see

But every time you click a button, it causes yet another message box to pop up the next time you click on the form!

</template>
<template #vi>

Mỗi lần nhấn nút nối thêm Something() hay SomethingElse() vào Click. Cứ nhấn mãi nối mãi; sự kiện chẳng quan tâm bao nhiêu, kể cả trùng, cứ gọi lần lượt theo thứ tự thêm.

Nhấn các nút nối handler vào Click. / Nên bạn sẽ không thấy / Nhưng mỗi lần nhấn nút, lần sau bấm form lại bật thêm hộp!

</template>
</Parallel>

<figure id="fig-15-032" data-figs="15.32">
  <img src="/figs-vi/ch15/fig-15-032.jpg" alt="Fig. 15.32" />
  <figcaption><strong>Fig. 15.32</strong> Figure from Chapter 15: Events and delegates — So what happened?<br><strong>Hình 15.32</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Vậy chuyện gì đã xảy ra?</figcaption>
</figure>

<h2><span class="hh-en">Windows Store apps use events for process lifetime management</span> <span class="hh-vi">Windows Store dùng sự kiện quản lý vòng đời tiến trình</span></h2>

<Parallel>
<template #en>

It's possible for a Windows Store app to terminate itself by calling Application.Current.Exit(), but a well-designed Windows Store app doesn't need to because it can use process lifetime management.

You've probably noticed one important difference between Windows Store apps and desktop applications: there's no obvious way to close a Windows Store app. But think about it for a minute...why would you ever really need to close an app? You may need to switch out of it, but what if your computer has enough memory and extra CPU cycles to keep it alive for you in case you want to come back to it? When you switch away from an app, Windows suspends it, and while an app is suspended it stays in memory, with all of the objects and resources it needs kept alive. If Windows needs to free up that memory, it will terminate the app, unloading it and freeing up any resources it's using. But as a user, do you really care if your app is suspended or terminated? In most cases, users actually don't care-as long as when the app resumes, it returns to a state that makes sense to the user. When an app responds to Windows suspending and resuming it, that's called process lifetime management.

</template>
<template #vi>

Ứng dụng Windows Store có thể tự tắt bằng Application.Current.Exit(), nhưng app thiết kế tốt không cần nhờ quản lý vòng đời tiến trình.

Bạn để ý khác biệt: không có cách rõ ràng đóng app Windows Store. Nghĩ xem... sao cần đóng? Có khi chuyển đi, nhưng nếu máy đủ nhớ, hệ giữ app sẵn để quay lại. Chuyển đi thì Windows tạm ngưng (suspend), giữ nguyên đối tượng, tài nguyên. Cần nhớ thì kết thúc, dỡ và giải phóng. Với người dùng, bị tạm ngưng hay kết thúc có quan trọng đâu — miễn khi tiếp tục app trở lại trạng thái hợp lý. Phản ứng với tạm ngưng/tiếp tục gọi là quản lý vòng đời tiến trình.

</template>
</Parallel>

<h2><span class="hh-en">Use the IDE to explore process lifetime management events</span> <span class="hh-vi">Dùng IDE khám phá sự kiện vòng đời</span></h2>

<Parallel>
<template #en>

Open up any Windows Store app and double-click on App.xaml.cs in the Solution Explorer. Find the App constructor:

You should recognize what's going on here. App, which is a subclass of the Application class in the Windows.UI.Xaml namespace, has an event called Suspending, and it's being hooked up in the constructor to an event handler called OnSuspending. Right-click on and choose Go To Definition to open the tab with the members of the Application class, and jump to the Suspending event:

Every time Windows suspends a Windows Store app, the app's Suspending event is fired so that it can save its state.

This event is fired any time the user switches away from your app. This means that the OnSuspending() method in App.xaml.cs is called every time your app is suspended. And similarly, the OnLaunched() method in App.xaml.cs is called every time your app is launched.

</template>
<template #vi>

Mở app Windows Store nhấp đúp App.xaml.cs. Tìm hàm khởi tạo App:

App kế thừa Application (Windows.UI.Xaml), có sự kiện Suspending nối với OnSuspending trong hàm khởi tạo. Chuột phải Go To Definition xem Suspending:

Mỗi lần Windows tạm ngưng app, Suspending bắn để lưu trạng thái.

Sự kiện bắn khi người dùng chuyển đi. OnSuspending() chạy mỗi lần tạm ngưng; OnLaunched() chạy mỗi lần khởi động.

</template>
</Parallel>

<Parallel>
<template #en>

Once your app is suspended, Windows can terminate the app at any time. So you should build your app to act like it's going to be terminated every time it's suspended by saving its current state. The OnLaunched() method can check its arguments to see if it's starting again after a previous suspension.

</template>
<template #vi>

Sau tạm ngưng, Windows có thể kết thúc bất cứ lúc nào. Nên cứ giả sử sẽ bị kết thúc mỗi lần tạm ngưng mà lưu trạng thái hiện tại. OnLaunched() kiểm tra đối số xem có đang khởi động lại sau tạm ngưng không.

</template>
</Parallel>

<h2><span class="hh-en">Add process lifetime management to Jimmy's comics</span> <span class="hh-vi">Thêm quản lý vòng đời vào app Jimmy</span></h2>

<Parallel>
<template #en>

Let's modify Jimmy's comic book app to save and restore the current page. We'll modify its Suspending event handler so it writes the name of the current query to a file in the app's local folder when Jimmy switches away from the app. If Windows terminates the app, we'll make sure to switch back to that page when it's launched again.

</template>
<template #vi>

Sửa app truyện Jimmy lưu/khôi phục trang hiện tại. Sửa Suspending ghi tên truy vấn hiện tại ra tệp local khi Jimmy chuyển đi. Nếu Windows kết thúc, lúc khởi động lại chuyển về đúng trang.

</template>
</Parallel>

<h2><span class="hh-en">Add a class to manage saving and loading the state.</span> <span class="hh-vi">Thêm lớp lưu/tải trạng thái.</span></h2>

<Parallel>
<template #en>

Add a class called SuspensionManager. It has a static property to keep track of the current query, and two static methods to read and write the name of the query to a file called \_sessionState.txt in the app's local folder.

</template>
<template #vi>

Thêm lớp SuspensionManager: thuộc tính static CurrentQuery, hai static đọc/ghi tên truy vấn ra _sessionState.txt trong thư mục local.

</template>
</Parallel>

```
using Windows.Storage; class SuspensionManager { public static string CurrentQuery { get; set; } private const string filename = "_sessionState.txt"; static async public Task SaveAsync() { if (String.IsNullOrEmpty(CurrentQuery)) CurrentQuery = String.Empty; IStorageFile storageFile = await ApplicationData.Current.LocalFolder.CreateFileAsync( filename, CreationCollisionOption.ReplaceExisting); await FileIO.WriteTextAsync(storageFile, CurrentQuery); } static async public Task RestoreAsync() { IStorageFile storageFile = CurrentQuery = await FileIO.ReadTextAsync(storageFile); }
```

<figure id="fig-15-033" data-figs="15.33">
  <img src="/figs-vi/ch15/fig-15-033.jpg" alt="Fig. 15.33" />
  <figcaption><strong>Fig. 15.33</strong> Figure from Chapter 15: Events and delegates — Add a class to manage saving and loading the state.<br><strong>Hình 15.33</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Thêm lớp lưu/tải trạng thái.</figcaption>
</figure>

```
await ApplicationData.Current.LocalFolder.GetFileAsync(filename); } private void ListView_ItemClick(object sender, ItemClickEventArgs e) { ComicQuery query = e.ClickedItem as ComicQuery; if (query != null) { SuspensionManager.CurrentQuery = query.Title; if (query.Title == "All comics in the collection") this.Frame.Navigate(typeof(QueryDetailZoom), query); else this.Frame.Navigate(typeof(QueryDetail), query); } } Make the main page update SuspensionManager when a query is loaded. The ListView in MainPage.xaml causes the app to navigate when an item is clicked, so add a line to its ItemClick event handler to set SuspensionManager's static CurrentQuery property to the title of the query being loaded: Every time a query is clicked, the event handler updates the static CurrentQuery property.
```

<figure id="fig-15-034" data-figs="15.34">
  <img src="/figs-vi/ch15/fig-15-034.jpg" alt="Fig. 15.34" />
  <figcaption><strong>Fig. 15.34</strong> Figure from Chapter 15: Events and delegates — Add a class to manage saving and loading the state.<br><strong>Hình 15.34</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Thêm lớp lưu/tải trạng thái.</figcaption>
</figure>

<h2><span class="hh-en">Override the OnNavigatedFrom() method to clear the saved query.</span> <span class="hh-vi">Ghi đè OnNavigatedFrom() xóa truy vấn đã lưu.</span></h2>

<Parallel>
<template #en>

When the user clicks the back arrow to navigate away from a page, one of the things that it does is fire the NavigatedFrom event. Update the code-behind for both the QueryDetail and QueryDetailZoom pages to override the OnNavigatedFrom() method, which is invoked right after the Page is unloaded. Go to QueryDetail.xaml.cs and type the override keyword in the class, then use the IntelliSense window to create a method stub:

When you choose OnNavigatedFrom() from the IntelliSense window, the IDE adds a stub method that calls the base class's OnNavigatedFrom() method. Add a line to clear the query. Then make sure you do the same thing for QueryDetailZoom.xaml.cs.

</template>
<template #vi>

Nhấn mũi tên Back rời trang kích hoạt NavigatedFrom. Sửa code-behind QueryDetail, QueryDetailZoom ghi đè OnNavigatedFrom() (gọi ngay sau khi Page dỡ). Gõ override trong QueryDetail.xaml.cs, IntelliSense tạo stub:

Chọn OnNavigatedFrom() IDE thêm stub gọi base. Thêm dòng xóa truy vấn. Làm thế cho QueryDetailZoom.xaml.cs.

</template>
</Parallel>

```
protected override void OnNavigatedFrom(NavigationEventArgs e) { SuspensionManager.CurrentQuery = null; base.OnNavigatedFrom(e); } When the QueryDetail and QueryDetailZoom pages fire their OnNavigatedFrom events to navigate back to the main page, this will clear the SuspensionManager's CurrentQuery property.
```

<h2><span class="hh-en">Modfiy the Suspending event handler to save the state. 4</span> <span class="hh-vi">Sửa handler Suspending lưu trạng thái. 4</span></h2>

<Parallel>
<template #en>

Open App.xaml.cs and find the OnSuspending() event handler method that was hooked up to the Suspending event. It has a comment that starts with TODO:

Replace the TODO line with a call to SaveAsync(). Make sure you add async to the beginning of the declaration so you can use the await keyword to make an asynchronous call:

</template>
<template #vi>

Mở App.xaml.cs tìm OnSuspending nối với Suspending, có TODO:

Thay TODO bằng gọi SaveAsync(). Thêm async vào khai báo để dùng await:

</template>
</Parallel>

```
async private void OnSuspending(object sender, SuspendingEventArgs e) { var deferral = e.SuspendingOperation.GetDeferral(); await SuspensionManager.SaveAsync(); deferral.Complete(); }
```

<figure id="fig-15-035" data-figs="15.35">
  <img src="/figs-vi/ch15/fig-15-035.jpg" alt="Fig. 15.35" />
  <figcaption><strong>Fig. 15.35</strong> Figure from Chapter 15: Events and delegates — Modfiy the Suspending event handler to save the state. 4<br><strong>Hình 15.35</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Sửa handler Suspending lưu trạng thái. 4</figcaption>
</figure>

<figure id="fig-15-036" data-figs="15.36">
  <img src="/figs-vi/ch15/fig-15-036.jpg" alt="Fig. 15.36" />
  <figcaption><strong>Fig. 15.36</strong> Figure from Chapter 15: Events and delegates — Modfiy the Suspending event handler to save the state. 4<br><strong>Hình 15.36</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Sửa handler Suspending lưu trạng thái. 4</figcaption>
</figure>

<Parallel>
<template #en>

Some of the IDE's templates include these "TODO" lines to tell you where it's safe to add code.

</template>
<template #vi>

Một số mẫu IDE có dòng "TODO" báo chỗ an toàn thêm code.

</template>
</Parallel>

<figure id="fig-15-037" data-figs="15.37">
  <img src="/figs-vi/ch15/fig-15-037.jpg" alt="Fig. 15.37" />
  <figcaption><strong>Fig. 15.37</strong> Figure from Chapter 15: Events and delegates — Modfiy the Suspending event handler to save the state. 4<br><strong>Hình 15.37</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Sửa handler Suspending lưu trạng thái. 4</figcaption>
</figure>

<h2><span class="hh-en">Update the OnLaunched method to restore the state.</span> <span class="hh-vi">Cập nhật OnLaunched khôi phục trạng thái.</span></h2>

<Parallel>
<template #en>

All of the changes so far cause the app to keep the SuspensionManager's static CurrentQuery property up to date. Now all that's left is to update the Launched event handler in App.xaml.cs to restore the state.

</template>
<template #vi>

Các đổi trên giữ CurrentQuery của SuspensionManager cập nhật. Còn sửa OnLaunched trong App.xaml.cs khôi phục.

</template>
</Parallel>

```
you are here 4 723 async protected override void OnLaunched(LaunchActivatedEventArgs args) { SettingsPane.GetForCurrentView().CommandsRequested += OnCommandsRequested; Frame rootFrame = Window.Current.Content as Frame; // Do not repeat app initialization when the Window already has content, // just ensure that the window is active if (rootFrame == null) { // Create a Frame to act as the navigation context and navigate to the first page rootFrame = new Frame(); if (args.PreviousExecutionState == ApplicationExecutionState.Terminated) { await SuspensionManager.RestoreAsync(); } // Place the frame in the current Window Window.Current.Content = rootFrame; } if (rootFrame.Content == null) { // When the navigation stack isn't restored navigate to the first page, // configuring the new page by passing required information as a navigation // parameter if (!rootFrame.Navigate(typeof(MainPage), args.Arguments)) { throw new Exception("Failed to create initial page"); } if (!String.IsNullOrEmpty(SuspensionManager.CurrentQuery)) { var currentQuerySequence = from query in new ComicQueryManager().AvailableQueries where query.Title == SuspensionManager.CurrentQuery select query; if (currentQuerySequence.Count() == 1) { ComicQuery query = currentQuerySequence.First(); if (query != null) { if (query.Title == "All comics in the collection") rootFrame.Navigate(typeof(QueryDetailZoom), query); else rootFrame.Navigate(typeof(QueryDetail), query); } } } } // Ensure the current window is active Window.Current.Activate(); } Add ths code to compare the previously saved state to the list of queries. If it matches a known query, the app navigates to that query's detail page. You need this to use the await operator. There's another TODO statement here to load the state from a previously suspended application. Replace it with a call to the SuspensionManager's RestoreAsync() method. Take a close look at this LINQ query. Do you see how it works? You can use the Suspend drop-down to test the app. It's in the Debug Location toolbar, which only shows up when the app is running in the debugger (if you don't see it, select it from View→Toolbars). Click Suspend and shutdown to
```

<Parallel>
<template #en>

terminate the app and call its OnSuspending event.

</template>
<template #vi>

kết thúc app và gọi OnSuspending.

</template>
</Parallel>

<h2><span class="hh-en">XAML controls use routed events</span> <span class="hh-vi">Điều khiển XAML dùng sự kiện định tuyến</span></h2>

<Parallel>
<template #en>

Flip back a few pages and have a closer look at the IntelliSense window that popped up when you typed override into the IDE. Two of the names of the event argument types are a little different than the others. The DoubleTapped event's second argument has the type DoubleTappedRoutedEventArgs, and the GotFocus event's is a RoutedEventArgs. The reason is that the DoubleTapped and GotFocus events are routed events. These are like normal events, except for one difference: when a control object responds to a routed event, first it fires off the event handler method as usual. Then it does something else: if the event hasn't been handled, it sends the routed event up to its container. The container fires the event, and then if it isn't handled, it sends the routed event up to its container. The event keeps bubbling up until it's either handled or it hits the root, or the container at the very top. Here's a typical routed event handler method signature.

</template>
<template #vi>

Lật lại IntelliSense sau khi gõ override: hai loại đối số khác nhau. DoubleTapped nhận DoubleTappedRoutedEventArgs, GotFocus nhận RoutedEventArgs — vì là sự kiện định tuyến (routed). Như sự kiện thường, nhưng: điều khiển chạy handler trước, nếu chưa xử lý (e.Handled) thì gửi lên container; container chạy, chưa xử lý lại gửi lên nữa… nổi bông lên tới gốc hoặc bị xử lý. Chữ ký điển hình:

</template>
</Parallel>

<h2><span class="hh-en">private void EventHandler(object sender, RoutedEventArgs e)</span> <span class="hh-vi">private void EventHandler(object sender, RoutedEventArgs e)</span></h2>

<Parallel>
<template #en>

The RoutedEventArgs object has a property called Handled that the event handler can use to indicate that it's handled the event. Setting this property to true stops the event from bubbling up.

In both routed and standard events, the sender parameter always contains a reference to the object that called the event handler. So if an event is bubbled up from a control to a container like a Grid, then when the Grid calls its event handler, sender will be a reference to the Grid control. But what if you want to find out which control fired the original event? No problem. The RoutedEventArgs object has a property called OriginalSource that contains a reference to the control that initially fired the event. If OriginalSource and sender point to the same object, then the control that called the event handler is the same control that originated the event and started it bubbling up.

</template>
<template #vi>

RoutedEventArgs có Handled: đặt true ngăn sự kiện nổi tiếp.

Cả routed lẫn thường: sender luôn trỏ đối tượng gọi handler. Nếu nổi từ control lên Grid, sender là Grid. Muốn biết ai phát gốc? OriginalSource trỏ control ban đầu. Bằng nhau nghĩa cùng một control.

</template>
</Parallel>

<h2><span class="hh-en">IsHitTestVisible determines if an element is "visible" to the pointer or mouse</span> <span class="hh-vi">IsHitTestVisible quyết định phần tử có "nhận" con trỏ/chuột không</span></h2>

<Parallel>
<template #en>

Typically, any element on the page can be "hit" by the pointer or mouse-as long as it meets certain criteria. It needs to be visible (which you can change with the Visibility property), it has to have a Background or Fill property that's not null (but can be Transparent), it must be enabled (with the IsEnabled property), and it has to have a height and width greater than zero. If all of these things are true, then the IsHitTestVisible property will return True, and that will cause it to respond to pointer or mouse events.

This property is especially useful if you want to make your events "invisible" to the mouse. If you set IsHitTestVisible to False, then any pointer taps or mouse clicks will pass right through the control. If there's another control below it, that control will get the event instead.

</template>
<template #vi>

Thường phần tử trên trang nhận được con trỏ/chuột nếu: hiện (Visibility), có Background/Fill không null (có thể Transparent), bật (IsEnabled), cao rộng >0. Khi đó IsHitTestVisible = True, phản ứng sự kiện.

Đặt False để sự kiện "xuyên qua" control: chạm rớt xuống control bên dưới.

</template>
</Parallel>

<Parallel>
<template #en>

You can see a list of input events that are routed events here: http://msdn.microsoft.com/en-us/library/windows/apps/Hh758286.aspx The structure of controls that contain other controls that in turn contain yet more controls is called an object tree, and routed events bubble up the tree from the child to parent until they hit the root element at the top.

</template>
<template #vi>

Danh sách input routed: http://msdn.microsoft.com/en-us/library/windows/apps/Hh758286.aspx Cấu trúc điều khiển chứa điều khiển... gọi là cây đối tượng; routed nổi từ con lên cha tới gốc.

</template>
</Parallel>

<h2><span class="hh-en">Create an app to explore routed events</span> <span class="hh-vi">Xây app khám phá sự kiện định tuyến</span></h2>

<Parallel>
<template #en>

Here's a Windows Store app that you can use to experiment with routed events. It's got a StackPanel that contains a Border, which contains a Grid, and inside that grid are an Ellipse and a Rectangle. Have a look at the screenshot. See how the Rectangle is on top of the Ellipse? If you put two controls into the same cell, they'll stack on top of each other. But both of those Make sure you replace MainPage.xaml with a new Basic Page.

</template>
<template #vi>

App thử nghiệm routed: StackPanel chứa Border chứa Grid chứa Ellipse, Rectangle. Rectangle nằm trên Ellipse — hai điều khiển cùng ô chồng lên. Cả hai Nhớ thay MainPage bằng Basic Page.

</template>
</Parallel>

<figure id="fig-15-038" data-figs="15.38">
  <img src="/figs-vi/ch15/fig-15-038.jpg" alt="Fig. 15.38" />
  <figcaption><strong>Fig. 15.38</strong> Figure from Chapter 15: Events and delegates — Create an app to explore routed events<br><strong>Hình 15.38</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Xây app khám phá sự kiện định tuyến</figcaption>
</figure>

<h2><span class="hh-en">You'll need this ObservableCollection to display output in the ListBox.</span> <span class="hh-vi">Cần ObservableCollection hiện output trong ListBox.</span></h2>

<Parallel>
<template #en>

Make a field called outputItems and set the ListBox.ItemsSource property in the page constructor. And don't forget to add the using System.Collections.ObjectModel; statement for ObservableCollection&lt;T&gt;.

</template>
<template #vi>

Tạo trường outputItems gán ListBox.ItemsSource trong hàm khởi tạo. Đừng quên using System.Collections.ObjectModel; cho ObservableCollection&lt;T&gt;.

</template>
</Parallel>

```
public sealed partial class MainPage : RoutedEvents.Common.LayoutAwarePage { ObservableCollection<string> outputItems = new ObservableCollection<string>(); public MainPage() { this.InitializeComponent(); output.ItemsSource = outputItems; }
```

<Parallel>
<template #en>

Here's the code-behind. Each control's PointerPressed event handler clears the output if it's the original source, then it adds a string to the output. If its "handled" toggle switch is on, it uses e.Handled to handle the event.

</template>
<template #vi>

Code-behind: handler PointerPressed của mỗi control xóa output nếu là nguồn gốc, rồi thêm chuỗi. Nếu công tắc "handled" bật, dùng e.Handled xử lý.

</template>
</Parallel>

```
private void Ellipse_PointerPressed(object sender, PointerRoutedEventArgs e) { if (sender == e.OriginalSource) outputItems.Clear(); outputItems.Add("The ellipse was pressed"); if (ellipseSetsHandled.IsOn) e.Handled = true; } private void Rectangle_PointerPressed(object sender, PointerRoutedEventArgs e) { if (sender == e.OriginalSource) outputItems.Clear(); outputItems.Add("The rectangle was pressed"); if (rectangleSetsHandled.IsOn) e.Handled = true; } private void Grid_PointerPressed(object sender, PointerRoutedEventArgs e) { if (sender == e.OriginalSource) outputItems.Clear(); outputItems.Add("The grid was pressed"); if (gridSetsHandled.IsOn) e.Handled = true; } private void Border_PointerPressed(object sender, PointerRoutedEventArgs e) { if (sender == e.OriginalSource) outputItems.Clear(); outputItems.Add("The border was pressed"); if (borderSetsHandled.IsOn) e.Handled = true; } private void StackPanel_PointerPressed(object sender, PointerRoutedEventArgs e) { if (sender == e.OriginalSource) outputItems.Clear(); outputItems.Add("The panel was pressed"); } private void UpdateHitTestButton(object sender, RoutedEventArgs e) { grayRectangle.IsHitTestVisible = newHitTestVisibleValue.IsOn; } Some routed event handlers will receive a subclass of RoutedEventArgs, such as PointerRoutedEventArgs for the PointerPressed event. The Click event handler for the button uses the IsOn property of the toggle switch to turn IsHitTestVisible on or off for the Rectangle control.
```

<figure id="fig-15-039" data-figs="15.39">
  <img src="/figs-vi/ch15/fig-15-039.jpg" alt="Fig. 15.39" />
  <figcaption><strong>Fig. 15.39</strong> Figure from Chapter 15: Events and delegates — You'll need this ObservableCollection to display output in the ListBox.<br><strong>Hình 15.39</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Cần ObservableCollection hiện output trong ListBox.</figcaption>
</figure>

<h2><span class="hh-en">Run the app and click or tap the gray Rectangle.</span> <span class="hh-vi">Chạy app nhấn Rectangle xám.</span></h2>

<Parallel>
<template #en>

You should see the output in the screenshot to the right.

You can see exactly what's going on by putting a breakpoint on the first line of Rectangle\_PointerPressed(), the Rectangle control's PointerPressed event handler:

Click the gray rectangle again-this time the breakpoint should fire. Use Step Over (F10) to step through the code line by line. First you'll see the if block execute to clear the outputItems ObservableCollection that's bound to the ListBox. This happens because sender and e.OriginalSource reference

</template>
<template #vi>

Output như ảnh. / Đặt breakpoint dòng đầu Rectangle_PointerPressed:

Nhấn rectangle xám lại, lần này dừng. F10 từng dòng: đầu if chạy xóa outputItems liên kết ListBox, vì sender và e.OriginalSource trỏ

</template>
</Parallel>

<figure id="fig-15-040" data-figs="15.40">
  <img src="/figs-vi/ch15/fig-15-040.jpg" alt="Fig. 15.40" />
  <figcaption><strong>Fig. 15.40</strong> Figure from Chapter 15: Events and delegates — Run the app and click or tap the gray Rectangle.<br><strong>Hình 15.40</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Chạy app nhấn Rectangle xám.</figcaption>
</figure>

<Parallel>
<template #en>

the same Rectangle control, which is only true inside the event handler method for the control that originated the event (in this case, the control that you clicked or tapped), so sender == e.OriginalSource is true.

When you get to the end of the method, keep stepping through the program. The event will bubble up through the object tree, first running the Rectangle's event handler, then the Grid's event handler, then the Border's, and then the Panel's, and finally it runs an event handler method that's part of LayoutAwarePage-this is outside of your code and not part of the routed event, so it will always run. Since none of those controls are the original source for the event, none of their senders will be the same as e.OriginalSource, so none of them clear the output.

</template>
<template #vi>

cùng Rectangle — chỉ đúng trong handler của control phát gốc (control bạn nhấn), nên sender == e.OriginalSource đúng. / Tiếp tục step: sự kiện nổi qua cây: Rectangle → Grid → Border → Panel → handler LayoutAwarePage (ngoài code, không thuộc routed, luôn chạy). Mấy control kia không phải nguồn gốc, sender khác OriginalSource, nên không xóa output.

</template>
</Parallel>

<h2><span class="hh-en">Turn IsHitTestVisible off, press the "Update" button, and then click or tap the rectangle.</span> <span class="hh-vi">Tắt IsHitTestVisible, nhấn Update rồi nhấn rectangle.</span></h2>

<figure id="fig-15-041" data-figs="15.41">
  <img src="/figs-vi/ch15/fig-15-041.jpg" alt="Fig. 15.41" />
  <figcaption><strong>Fig. 15.41</strong> Figure from Chapter 15: Events and delegates — Turn IsHitTestVisible off, press the "Update" button, and then click or tap the rectangle.<br><strong>Hình 15.41</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Tắt IsHitTestVisible, nhấn Update rồi nhấn rectangle.</figcaption>
</figure>

<Parallel>
<template #en>

You should see this output.

Wait a minute! You pressed the Rectangle, but the Ellipse control's PointerPressed event handler fired. What's going on?

When you pressed the button, its Click event handler updated the Rectangle control's IsHitTestVisible property to false, which made it "invisible" to pointer presses, clicks, and other pointer events. So when you tapped the rectangle, your tap passed right through it to the topmost control underneath it on the page that has IsHitTestVisible set to true and has a Background property that's set to a color or Transparent. In this case, it finds the Ellipse control and fires its PointerPressed event.

</template>
<template #vi>

Output như vậy. / Khoan! Nhấn Rectangle mà handler Ellipse chạy? Sự kiện gì?

Nút bấm đã đặt IsHitTestVisible của Rectangle = false, "vô hình" với chạm. Nên chạm xuyên qua tới control trên cùng bên dưới có IsHitTestVisible true, Background có màu/Transparent — là Ellipse, bắn PointerPressed.

</template>
</Parallel>

<figure id="fig-15-042" data-figs="15.42">
  <img src="/figs-vi/ch15/fig-15-042.jpg" alt="Fig. 15.42" />
  <figcaption><strong>Fig. 15.42</strong> Figure from Chapter 15: Events and delegates — Turn IsHitTestVisible off, press the "Update" button, and then click or tap the rectangle.<br><strong>Hình 15.42</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Tắt IsHitTestVisible, nhấn Update rồi nhấn rectangle.</figcaption>
</figure>

<h2><span class="hh-en">Toggle the "Grid sets handled" switch on and click or tap the gray Rectangle.</span> <span class="hh-vi">Bật "Grid sets handled" rồi nhấn Rectangle xám.</span></h2>

<Parallel>
<template #en>

You should see this output.

So why did only two lines get added to the output ListBox? Step through the code again to see what's going on. This time, gridSetsHandled.IsOn was true because you toggled the gridSetsHandled to On, so the last line in the Grid's event handler set e.IsHandled to true. As soon as a routed event handler method does that, the event stops bubbling up. As soon as the Grid's event handler completes, the app sees that the event has

</template>
<template #vi>

Output như vậy. / Sao chỉ thêm hai dòng? Step lại: gridSetsHandled.IsOn = true, dòng cuối Grid đặt e.Handled = true. Routed handler làm vậy là ngăn nổi tiếp. Grid xong, app thấy đã xử lý:

</template>
</Parallel>

<figure id="fig-15-043" data-figs="15.43">
  <img src="/figs-vi/ch15/fig-15-043.jpg" alt="Fig. 15.43" />
  <figcaption><strong>Fig. 15.43</strong> Figure from Chapter 15: Events and delegates — Toggle the "Grid sets handled" switch on and click or tap the gray Rectangle.<br><strong>Hình 15.43</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Bật "Grid sets handled" rồi nhấn Rectangle xám.</figcaption>
</figure>

<Parallel>
<template #en>

been handled, so it doesn't call the Border or Panel's event handler method, and instead skips to the event handler method in LayoutAwarePage that's outside of the code you added.

</template>
<template #vi>

nên không gọi Border, Panel, nhảy thẳng handler LayoutAwarePage ngoài code bạn thêm.

</template>
</Parallel>

<h2><span class="hh-en">Use the app to experiment with routed events.</span> <span class="hh-vi">Dùng app thử nghiệm sự kiện định tuyến.</span></h2>

<Parallel>
<template #en>

Here are a few things to try:

- ≥ ≥ Click on the gray rectangle and the red ellipse and watch the output to see how the events bubble up.
- ≥ ≥ Turn on each of the toggle switches, starting at the top, to cause the event handlers to set e.Handled to true. Watch the events stop bubbling when they're handled.
- ≥ ≥ Set breakpoints and debug through all of the event handler methods.
- ≥ ≥ Try setting a breakpoint in the Ellipse's event handler method, then turn the gray rectangle's IsHitTestVisible property on and off by toggling the bottom switch and pressing the button. Step through the code for the rectangle when IsHitTestVisible is set to false.
- ≥ ≥ Stop the program and add a Background property to the Grid to make it visible to pointer hits.

</template>
<template #vi>

Thử:

- ≥ ≥ Nhấn rectangle xám, ellipse đỏ xem nổi.
- ≥ ≥ Bật từng công tắc từ trên xuống đặt e.Handled true, xem dừng.
- ≥ ≥ Đặt breakpoint step mọi handler.
- ≥ ≥ Breakpoint handler Ellipse, bật/tắt IsHitTestVisible rectangle bằng công tắc dưới nhấn nút, step khi false.
- ≥ ≥ Dừng, thêm Background cho Grid để nhận chạm.

</template>
</Parallel>

<Parallel>
<template #en>

A routed event first fires the event handler for the control that originated the event, and then bubbles up through the control hierarchy until it hits the top-or an event handler sets e.Handled to true.

</template>
<template #vi>

Sự kiện định tuyến chạy handler control gốc trước, rồi nổi qua hệ điều khiển tới đỉnh hoặc handler đặt e.Handled = true.

</template>
</Parallel>

<h2><span class="hh-en">Connecting event senders with event listeners</span> <span class="hh-vi">Nối người phát sự kiện với người nghe</span></h2>

<Parallel>
<template #en>

One of the trickiest things about events is that the sender of the event has to know what kind of event to send-including the arguments to pass to the event. And the listener of the event has to know about the return type and the arguments its handler methods must use.

But-and here's the tricky part-you can't tie the sender and receiver together. You want the sender to send the event and not worry about who receives it. And the receiver cares about the event, not the object that raised the event. So both sender and receiver focus on the event, not each other.

</template>
<template #vi>

Khó nhất của sự kiện: người phát phải biết loại sự kiện gửi (kèm đối số), người nghe biết kiểu trả về, tham số handler. Nhưng không gắn chặt hai bên: phát đi không cần biết ai nhận, nhận chỉ quan tâm sự kiện không phải đối tượng phát. Cả hai tập trung vào sự kiện.

</template>
</Parallel>

<figure id="fig-15-044" data-figs="15.44">
  <img src="/figs-vi/ch15/fig-15-044.jpg" alt="Fig. 15.44" />
  <figcaption><strong>Fig. 15.44</strong> Figure from Chapter 15: Events and delegates — Connecting event senders with event listeners<br><strong>Hình 15.44</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Nối người phát sự kiện với người nghe</figcaption>
</figure>

<h2><span class="hh-en">"My people will get in touch with your people."</span> <span class="hh-vi">"Người nhà tôi sẽ liên lạc với người nhà anh."</span></h2>

<Parallel>
<template #en>

You know what this code does:

Ball currentBall;

It creates a reference variable that can point to any Ball object. It's not tied to a single Ball. Instead, it can point to any ball object-or it can be null, and not point to anything at all.

An event needs a similar kind of reference-except instead of pointing to an object, it needs one that points to a method. Every event needs to keep track of a list of methods that are subscribed to it. You've already seen that they can be in other classes, and they can even be private. So how does it keep track of all of the event handler methods that it needs to call? It uses something called a delegate.

</template>
<template #vi>

Bạn biết code này:

Ball currentBall;

Tạo biến tham chiếu trỏ bất kỳ Ball nào, không gắn cố một Ball, có thể null. / Sự kiện cần tham chiếu tương tự — nhưng trỏ tới PHƯƠNG THỨC, lưu danh sách handler đăng ký (có thể ở lớp khác, private). Để theo dõi các handler, dùng delegate.

</template>
</Parallel>

<h2><span class="hh-en">del-e-gate, noun.</span> <span class="hh-vi">del-e-gate, danh từ.</span></h2>

<Parallel>
<template #en>

a person sent or authorized to represent others. The president sent a delegate to the summit.

</template>
<template #vi>

người được cử đại diện. Chủ tịch cử delegate tới hội nghị.

</template>
</Parallel>

<h2><span class="hh-en">A delegate STANDS IN for an actual method</span> <span class="hh-vi">Delegate ĐẠI DIỆN cho một phương thức thật</span></h2>

<Parallel>
<template #en>

One of the most useful aspects of events is that when an event fires, it has no idea whose event handler methods it's calling. Anyone who happens to subscribe to an event gets his event handler called. So how does the event manage that?

It uses a C# type called a delegate. A delegate is a special kind of reference type that lets you refer to a method inside a class…and delegates are the basis for events.

You've actually already been using delegates throughout this chapter! When you created the BallInPlay event, you used EventHandler. Well, an EventHandler is just a delegate. If you right-click on EventHandler in the IDE and select Go To Definition, this is what you'll see (try it yourself):

</template>
<template #vi>

Điều hay của sự kiện: khi bắn, không biết gọi handler của ai, ai đăng ký thì gọi. Quản lý bằng delegate — kiểu tham chiếu đặc biệt trỏ tới phương thức trong lớp, là nền tảng của sự kiện.

Bạn dùng delegate suốt chương: EventHandler là delegate. Chuột phải Go To Definition xem:

</template>
</Parallel>

<Parallel>
<template #en>

When you create a delegate, all you need to do is specify the signature of methods that it can point to.

So this delegate can be used to reference any method that takes an object and an EventArgs and has no return value.

</template>
<template #vi>

Khi tạo delegate, chỉ cần chỉ chữ ký phương thức nó trỏ tới.

Delegate này trỏ mọi phương thức nhận object, EventArgs, không trả về.

</template>
</Parallel>

<h2><span class="hh-en">public delegate void EventHandler(object sender, EventArgs e);</span> <span class="hh-vi">public delegate void EventHandler(object sender, EventArgs e);</span></h2>

<Parallel>
<template #en>

This specifies the return value of the delegate's signature-which means an EventHandler can only point to methods with void return values.

The name of this delegate is EventHandler.

</template>
<template #vi>

Chỉ kiểu trả về — EventHandler chỉ trỏ phương thức void. / Tên delegate EventHandler.

</template>
</Parallel>

<h2><span class="hh-en">A delegate adds a new type to your project</span> <span class="hh-vi">Delegate thêm kiểu mới vào dự án</span></h2>

<figure id="fig-15-045" data-figs="15.45">
  <img src="/figs-vi/ch15/fig-15-045.jpg" alt="Fig. 15.45" />
  <figcaption><strong>Fig. 15.45</strong> Figure from Chapter 15: Events and delegates — A delegate adds a new type to your project<br><strong>Hình 15.45</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Delegate thêm kiểu mới vào dự án</figcaption>
</figure>

<Parallel>
<template #en>

When you add a delegate to your project, you're adding a delegate type. And when you use it to create a field or variable, you're creating an instance of that delegate type. So create a new Console Application project. Then add a new class file to the project called ConvertsIntToString.cs. But instead of putting a class inside it, add a single line:

ConvertsIntToString is a delegate type that

</template>
<template #vi>

Thêm delegate vào dự án là thêm KIỂU delegate; dùng tạo trường/biến là tạo instance. Tạo Console Application thêm ConvertsIntToString.cs, thay vì class thêm một dòng:

ConvertsIntToString là kiểu delegate

</template>
</Parallel>

```
delegate string ConvertsIntToString(int i); Next, add a method called HiThere() to your Program class: private static string HiThere(int i) { return "Hi there! #" + (i * 100); } Finally, fill in the Main() method: static void Main(string[] args) { ConvertsIntToString someMethod = new ConvertsIntToString(HiThere); string message = someMethod(5); Console.WriteLine(message); Console.ReadKey(); } You can set someMethod just like any other variable. When you call it like a method, it calls whatever method it happens to point to. This method's signature matches ConvertsIntToString. you've added to your project. Now you can use it to declare variables. This is just like how you can use a class or interface as a type to define variables. someMethod is a variable whose type is ConvertsIntToString. It's a lot like a reference variable, except instead of putting a label on an object on the heap you're putting a label on a method.
```

<Parallel>
<template #en>

The someMethod variable is pointing to the HiThere() method. When your program calls someMethod(5), it calls HiThere() and passes it the argument 5, which causes it to return the string value "Hi there! #500"-exactly as if it were called directly. Take a minute and step through the program in the debugger to see exactly what's going on.

</template>
<template #vi>

Biến someMethod trỏ HiThere(). Gọi someMethod(5) là gọi HiThere(5), trả "Hi there! #500" y như gọi trực tiếp. Step debugger xem.

</template>
</Parallel>

<h2><span class="hh-en">Delegates in action</span> <span class="hh-vi">Delegate thực hành</span></h2>

<Parallel>
<template #en>

There's nothing mysterious about delegates-in fact, they don't take much code at all to use. Let's use them to help a restaurant owner sort out his top chef 's secret ingredients.

</template>
<template #vi>

Delegate chẳng bí ẩn, ít code. Dùng giúp chủ nhà hàng lọc gia vị bí mật của đầu bếp.

</template>
</Parallel>

<Parallel>
<template #en>

Delete the class declaration from the new class file and replace it with this line of code.

Here's another program where we're using a Windows Forms app. This time it's because MessageBox. Show() blocks, which makes it easy to see what's going on.

</template>
<template #vi>

Xóa class khai báo thay dòng này. / Chương trình WinForms khác: MessageBox.Show() chặn nên dễ quan sát.

</template>
</Parallel>

<h2><span class="hh-en">Create a new Windows Forms Application project and add a delegate.</span> <span class="hh-vi">Tạo WinForms thêm delegate.</span></h2>

<Parallel>
<template #en>

Delegates usually appear outside of any other classes, so add a new class file to your project and call it GetSecretIngredient.cs. It will have exactly one line of code in it:

</template>
<template #vi>

Delegate thường nằm ngoài lớp, thêm tệp GetSecretIngredient.cs, đúng một dòng:

</template>
</Parallel>

```
delegate string GetSecretIngredient(int amount);
```

<Parallel>
<template #en>

(Make sure you delete the class declaration entirely.) This delegate can be used to create a variable that can point to any method that takes one int parameter and returns a string.

</template>
<template #vi>

(Xóa hẳn class.) Delegate tạo biến trỏ mọi phương thức nhận một int, trả string.

</template>
</Parallel>

<h2><span class="hh-en">Add a class for the first chef, Suzanne.</span> <span class="hh-vi">Thêm lớp đầu bếp Suzanne.</span></h2>

<Parallel>
<template #en>

Suzanne.cs will hold a class that keeps track of the first chef 's secret ingredient. It has a private method called SuzannesSecretIngredient() with a signature that matches GetSecretIngredient. But it also has a read-only property-and check out that property's type. It returns a GetSecretIngredient. So other objects can use that property to get a reference to her SuzannesIngredientList() method-the property can return a delegate reference to it, even though it's private.

</template>
<template #vi>

Suzanne.cs chứa lớp đầu bếp một, có private SuzannesSecretIngredient() khớp GetSecretIngredient, cùng property chỉ đọc kiểu GetSecretIngredient. Nhờ property, đối tượng khác lấy tham chiếu tới phương thức private.

</template>
</Parallel>

```
class Suzanne { public GetSecretIngredient MySecretIngredientMethod { get { return new GetSecretIngredient(SuzannesSecretIngredient); } } private string SuzannesSecretIngredient(int amount) { return amount.ToString() + " ounces of cloves"; } } Then add a class for the second chef, Amy. Amy's method works a lot like Suzanne's: class Amy { public GetSecretIngredient AmysSecretIngredientMethod { get { return new GetSecretIngredient(AmysSecretIngredient); } } private string AmysSecretIngredient(int amount) { if (amount < 10) return amount.ToString() + " cans of sardines -- you need more!"; else return amount.ToString() + " cans of sardines"; } } 3 Amy's GetSecretIngredient property returns a new instance of the GetSecretIngredient delegate that's pointing to her secret ingredient method. Amy's secret ingredient method also takes an int called amount and returns a string, but it returns a different string from Suzanne's. Suzanne's secret ingredient method takes an int called amount and returns a string that describes her secret ingredient.
```

<figure id="fig-15-046" data-figs="15.46">
  <img src="/figs-vi/ch15/fig-15-046.jpg" alt="Fig. 15.46" />
  <figcaption><strong>Fig. 15.46</strong> Figure from Chapter 15: Events and delegates — Add a class for the first chef, Suzanne.<br><strong>Hình 15.46</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Thêm lớp đầu bếp Suzanne.</figcaption>
</figure>

<figure id="fig-15-047" data-figs="15.47">
  <img src="/figs-vi/ch15/fig-15-047.jpg" alt="Fig. 15.47" />
  <figcaption><strong>Fig. 15.47</strong> Figure from Chapter 15: Events and delegates — Add a class for the first chef, Suzanne.<br><strong>Hình 15.47</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Thêm lớp đầu bếp Suzanne.</figcaption>
</figure>

```
Build this form. Here's the code for the form: GetSecretIngredient ingredientMethod = null; Suzanne suzanne = new Suzanne(); Amy amy = new Amy(); private void useIngredient_Click(object sender, EventArgs e) { if (ingredientMethod != null) MessageBox.Show("I'll add " + ingredientMethod((int)amount.Value)); else MessageBox.Show("I don't have a secret ingredient!"); } private void getSuzanne_Click(object sender, EventArgs e) { ingredientMethod = new GetSecretIngredient(suzanne.MySecretIngredientMethod); } private void getAmy_Click(object sender, EventArgs e) { ingredientMethod = new GetSecretIngredient(amy.AmysSecretIngredientMethod); } Make sure your NumericUpDown control is named "amount".
```

<h2><span class="hh-en">Use the debugger to explore how delegates work. 5</span> <span class="hh-vi">Dùng debugger xem delegate hoạt động. 5</span></h2>

<Parallel>
<template #en>

You've got a great tool-the IDE's debugger-that can really help you get a handle on how delegates work. Do the following steps (remember, the output will be printed to the IDE's Output window):

- ≥ ≥ Start by running your program. First click the "Get the ingredient" button-it should write a line to the console that says, "I don't have a secret ingredient!"
- ≥ ≥ Click the "Get Suzanne's delegate" button-that takes the form's ingredientMethod field (which is a GetSecretIngredient delegate)-and sets it equal to whatever Suzanne's GetSecretIngredient property returns. That property returns a new instance of the GetSecretIngredient type that's pointing to the SuzannesSecretIngredient() method.

</template>
<template #vi>

Debugger giúp hiểu delegate. Các bước (output ra cửa sổ Output):

- ≥ ≥ Chạy, nhấn "Get the ingredient": in "I don't have a secret ingredient!"
- ≥ ≥ Nhấn "Get Suzanne's delegate": lấy trường ingredientMethod (GetSecretIngredient) gán bằng property Suzanne trả instance trỏ SuzannesSecretIngredient().

</template>
</Parallel>

<Parallel>
<template #en>

- ≥ ≥ Click the "Get the ingredient" button again. Now that the form's ingredientMethod field is pointing to SuzannesSecretIngredient(), it calls that, passing it the value in the numericUpDown control (make sure it's named amount) and writing its output to the console.
- ≥ ≥ Click the "Get Amy's delegate" button. It uses the Amy.GetSecretIngredient property to set the form's ingredientMethod field to point to the AmysSecretIngredient() method.
- ≥ ≥ Click the "Get the ingredient" button one more time. Now it calls Amy's method.
- ≥ ≥ Now use the debugger to see exactly what's going on. Place a breakpoint on the first line of each of the three methods in the form. Then restart the program (which resets the ingredientMethod so that it's equal to null), and start over with the above five steps. Use the Step Into (F11) feature of the debugger to step through every line of code. Watch what happens when you click "Get the ingredient." It steps right into the Suzanne and Amy classes, depending on which method the ingredientMethod field is pointing to.

</template>
<template #vi>

- ≥ ≥ Nhấn "Get the ingredient" lại: ingredientMethod trỏ SuzannesSecretIngredient(), gọi với amount, in output.
- ≥ ≥ Nhấn "Get Amy's delegate": trỏ AmysSecretIngredient().
- ≥ ≥ Nhấn "Get the ingredient" nữa: gọi Amy.
- ≥ ≥ Debug: breakpoint dòng đầu ba phương thức, khởi động lại (ingredientMethod = null), lặp năm bước. F11 step từng dòng, thấy nhảy thẳng vào Suzanne, Amy.

</template>
</Parallel>

<figure id="fig-15-048" data-figs="15.48">
  <img src="/figs-vi/ch15/fig-15-048.jpg" alt="Fig. 15.48" />
  <figcaption><strong>Fig. 15.48</strong> Figure from Chapter 15: Events and delegates — Use the debugger to explore how delegates work. 5<br><strong>Hình 15.48</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Dùng debugger xem delegate hoạt động. 5</figcaption>
</figure>

<figure id="fig-15-049" data-figs="15.49">
  <img src="/figs-vi/ch15/fig-15-049.jpg" alt="Fig. 15.49" />
  <figcaption><strong>Fig. 15.49</strong> Figure from Chapter 15: Events and delegates — Use the debugger to explore how delegates work. 5<br><strong>Hình 15.49</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Dùng debugger xem delegate hoạt động. 5</figcaption>
</figure>

<figure id="fig-15-050" data-figs="15.50">
  <img src="/figs-vi/ch15/fig-15-050.jpg" alt="Fig. 15.50" />
  <figcaption><strong>Fig. 15.50</strong> Figure from Chapter 15: Events and delegates — Use the debugger to explore how delegates work. 5<br><strong>Hình 15.50</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Dùng debugger xem delegate hoạt động. 5</figcaption>
</figure>

<figure id="fig-15-051" data-figs="15.51">
  <img src="/figs-vi/ch15/fig-15-051.jpg" alt="Fig. 15.51" />
  <figcaption><strong>Fig. 15.51</strong> Figure from Chapter 15: Events and delegates — Use the debugger to explore how delegates work. 5<br><strong>Hình 15.51</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Dùng debugger xem delegate hoạt động. 5</figcaption>
</figure>

<h2><span class="hh-en">An object can subscribe to an event…</span> <span class="hh-vi">Đối tượng đăng ký sự kiện được…</span></h2>

<Parallel>
<template #en>

Suppose we add a new class to our simulator, a Bat class, and that class adds a HitTheBall event into the mix. Here's how it works: if the simulator detects that the player hit the ball, it calls the Bat object's OnHitTheBall() method, which raises a HitTheBall event.

So now we can add a bat\_HitTheBall() method to the Ball class that subscribes to the Bat object's HitTheBall event. Then, when the ball gets hit, its own event handler calls its OnBallInPlay() method to raise its own event, BallInPlay, and the chain reaction begins. Fielders field, fans scream, umpires yell…we've got a ball game.

Now its event handler can how hard the swing was, take information about

</template>
<template #vi>

Thêm lớp Bat, có HitTheBall: simulator phát hiện đánh trúng gọi Bat.OnHitTheBall() ném HitTheBall.

Giờ thêm bat_HitTheBall() vào Ball đăng ký HitTheBall của Bat. Khi bóng bị đánh, handler của chính nó gọi OnBallInPlay() ném BallInPlay, phản ứng dây chuyền: thủ môn bắt, khán giả hét... có trận rồi. / Handler có thể lấy lực vung, thông tin

</template>
</Parallel>

<figure id="fig-15-052" data-figs="15.52">
  <img src="/figs-vi/ch15/fig-15-052.jpg" alt="Fig. 15.52" />
  <figcaption><strong>Fig. 15.52</strong> Figure from Chapter 15: Events and delegates — An object can subscribe to an event…<br><strong>Hình 15.52</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Đối tượng đăng ký sự kiện được…</figcaption>
</figure>

<Parallel>
<template #en>

Uh oh! These balls were in case the first one was hit supposed to be held in reserve out of the park.

But a careless programmer subscribed event…so when the bat hit the ball them all to the bat's HitTheBall that the pitcher threw, all four of them flew out into the field!

</template>
<template #vi>

Úi! Mấy quả bóng dự trữ phòng quả đầu bay khỏi sân... / Nhưng lập trình viên lơ đãng đăng ký tất cả vào HitTheBall của gậy... nên gậy đánh một quả, cả bốn bay ra sân!

</template>
</Parallel>

<figure id="fig-15-053" data-figs="15.53">
  <img src="/figs-vi/ch15/fig-15-053.jpg" alt="Fig. 15.53" />
  <figcaption><strong>Fig. 15.53</strong> Figure from Chapter 15: Events and delegates — An object can subscribe to an event…<br><strong>Hình 15.53</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Đối tượng đăng ký sự kiện được…</figcaption>
</figure>

<h2><span class="hh-en">…but that's not always a good thing!</span> <span class="hh-vi">…nhưng không phải lúc nào cũng tốt!</span></h2>

<Parallel>
<template #en>

There's only ever going to be one ball in play at any time. But if the Bat object uses an event to announce to the ball that it's been hit, then any Ball object can subscribe to it. And that means we've set ourselves up for a nasty little bug-what happens if a programmer accidentally adds three more Ball objects? Then the batter will swing, hit, and four different balls will fly out into the field!

</template>
<template #vi>

Chỉ một bóng chơi tại một thời điểm. Nhưng Bat dùng sự kiện báo cho bóng, bóng nào cũng đăng ký được. Lỗi: nếu lỡ thêm ba Ball, vung gậy là bốn bóng bay ra!

</template>
</Parallel>

<h2><span class="hh-en">Use a callback to control who's listening</span> <span class="hh-vi">Dùng callback kiểm soát ai được nghe</span></h2>

<Parallel>
<template #en>

Our system of events only works if we've got one Ball and one Bat. If you've got several Ball objects, and they all subscribe to the public event HitTheBall, then they'll all go flying when the event is raised. But that doesn't make any sense…it's really only one Ball object that got hit. We need to let the one ball that's being pitched hook itself up to the bat, but we need to do it in a way that doesn't allow any other balls to hook themselves up.

That's where a callback comes in handy. It's a technique that you can use with delegates. Instead of exposing an event that anyone can subscribe to, an object uses a method (often a constructor) that takes a delegate as an argument and holds onto that delegate in a private field. We'll use a callback to make sure that the Bat notifies exactly one Ball:

</template>
<template #vi>

Cơ chế chỉ đúng với một Ball, một Bat. Nhiều Ball đăng ký HitTheBall public thì cùng bay. Cần quả đang được nối tự gắn vào gậy, không cho bóng khác gắn. Đó là callback: thay vì mở sự kiện ai cũng đăng ký, đối tượng dùng phương thức (thường hàm khởi tạo) nhận delegate làm tham số, giữ private. Callback đảm bảo Bat báo đúng MỘT Ball:

</template>
</Parallel>

<Parallel>
<template #en>

- 3

</template>
<template #vi>

- 3

</template>
</Parallel>

<h2><span class="hh-en">The Bat will keep its delegate field private.</span> <span class="hh-vi">Bat giữ trường delegate private.</span></h2>

<Parallel>
<template #en>

The easiest way to keep the wrong Ball objects from chaining themselves onto the Bat's delegate is for the bat to make it private. That way, it has control over which Ball object's method gets called.

</template>
<template #vi>

Cách dễ ngừa Ball sai nối vào delegate Bat: Bat giữ private, tự quyết gọi Ball nào.

</template>
</Parallel>

<h2><span class="hh-en">The Bat's constructor takes a delegate that points to a method in the ball.</span> <span class="hh-vi">Hàm khởi tạo Bat nhận delegate trỏ tới phương thức trong Ball.</span></h2>

<Parallel>
<template #en>

When the ball is in play, it creates the new instance of the bat, and it passes the Bat object a pointer to its OnBallInPlay() method. This is called a callback method because the Bat is using it to call back to the object that instantiated it.

</template>
<template #vi>

Khi bóng vào cuộc, nó tạo Bat mới truyền tham chiếu tới OnBallInPlay(). Gọi callback vì Bat dùng để gọi lại đối tượng đã tạo nó.

</template>
</Parallel>

<figure id="fig-15-054" data-figs="15.54">
  <img src="/figs-vi/ch15/fig-15-054.jpg" alt="Fig. 15.54" />
  <figcaption><strong>Fig. 15.54</strong> Figure from Chapter 15: Events and delegates — The Bat's constructor takes a delegate that points to a method in the ball.<br><strong>Hình 15.54</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Hàm khởi tạo Bat nhận delegate trỏ tới phương thức trong Ball.</figcaption>
</figure>

<h2><span class="hh-en">When the bat hits the ball, it calls the callback method.</span> <span class="hh-vi">Khi đánh bóng, Bat gọi callback.</span></h2>

<Parallel>
<template #en>

But since the bat kept its delegate private, it can be 100% sure that no other ball has been hit. That solves the problem!

</template>
<template #vi>

Delegate Bat private nên chắc chắn không bóng nào khác bị đánh. Xong!

</template>
</Parallel>

<figure id="fig-15-055" data-figs="15.55">
  <img src="/figs-vi/ch15/fig-15-055.jpg" alt="Fig. 15.55" />
  <figcaption><strong>Fig. 15.55</strong> Figure from Chapter 15: Events and delegates — When the bat hits the ball, it calls the callback method.<br><strong>Hình 15.55</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Khi đánh bóng, Bat gọi callback.</figcaption>
</figure>

<h2><span class="hh-en">The Case of the Golden Crustacean</span> <span class="hh-vi">Vụ án Cua Vàng</span></h2>

<Parallel>
<template #en>

Henry "Flatfoot" Hodgkins is a TreasureHunter. He's hot on the trail of one of the most prized possessions in the rare and unusual aquatic-themed jewelry markets: a jade-encrusted translucent gold crab. But so are lots of other TreasureHunters. They all got a reference to the same crab in their constructor, but Henry wants to claim the prize first.

In a stolen set of class diagrams, Henry discovers that the GoldenCrab class raises a RunForCover event every time anyone gets close to it. Even better, the event includes NewLocationArgs, which detail where the crab is moving to. But none of the other treasure hunters know about the event, so Henry figures he can cash in.

Henry adds code to his constructor to register his treasure\_RunForCover( ) method as an event handler for the RunForCover event on the crab reference he's got. Then, he sends a lowly underling after the crab, knowing it will run away, hide, and raise the RunForCover event-giving Henry's treasure\_RunForCover( ) method all the information he needs.

</template>
<template #vi>

Henry "Flatfoot" Hodgkins là TreasureHunter, đang truy đồ quý: cua vàng bọc ngọc bán trong suốt. Nhiều thợ khác cũng săn. Cùng nhận tham chiếu con cua trong hàm khởi tạo, Henry muốn chiếm trước.

Trong sơ đồ lớp trộm được, Henry thấy GoldenCrab ném RunForCover khi ai lại gần, kèm NewLocationArgs báo chỗ cua trốn. Thợ khác không biết, Henry tính lợi.

Henry đăng ký treasure_RunForCover() vào RunForCover của cua, rồi sai đầy tớ đuổi cua biết nó chạy trốn, bắn sự kiện — cho Henry mọi thông tin.

</template>
</Parallel>

<figure id="fig-15-056" data-figs="15.56">
  <img src="/figs-vi/ch15/fig-15-056.jpg" alt="Fig. 15.56" />
  <figcaption><strong>Fig. 15.56</strong> Figure from Chapter 15: Events and delegates — The Case of the Golden Crustacean<br><strong>Hình 15.56</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Vụ án Cua Vàng</figcaption>
</figure>

<Parallel>
<template #en>

Everything goes according to plan, until Henry gets the new location and rushes to grab the crab. He's stunned to see three other TreasureHunters already there, fighting over the crab.

How did the other treasure hunters beat Henry to the crab?

Answers on page 741.

</template>
<template #vi>

Mọi thứ xuôi, đến lúc Henry lao tới thì ba thợ khác đã có mặt tranh cua.

Sao họ đến trước Henry? / Đáp án trang 741.

</template>
</Parallel>

<figure id="fig-15-057" data-figs="15.57">
  <img src="/figs-vi/ch15/fig-15-057.jpg" alt="Fig. 15.57" />
  <figcaption><strong>Fig. 15.57</strong> Figure from Chapter 15: Events and delegates — The Case of the Golden Crustacean<br><strong>Hình 15.57</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Vụ án Cua Vàng</figcaption>
</figure>

<h2><span class="hh-en">A callback is just a way to use delegates</span> <span class="hh-vi">Callback chỉ là cách dùng delegate</span></h2>

<Parallel>
<template #en>

A callback is a different way of using a delegate. It's not a new keyword or operator. It just describes a pattern-a way that you use delegates with your classes so that one object can tell another object, "Notify me when this happens-if that's OK with you!"

</template>
<template #vi>

Callback là cách dùng delegate khác, không từ khóa hay toán tử mới — chỉ là mẫu (pattern): dùng delegate để một đối tượng nói "Báo tôi khi chuyện này xảy ra nhé!"

</template>
</Parallel>

<figure id="fig-15-058" data-figs="15.58">
  <img src="/figs-vi/ch15/fig-15-058.jpg" alt="Fig. 15.58" />
  <figcaption><strong>Fig. 15.58</strong> Figure from Chapter 15: Events and delegates — A callback is just a way to use delegates<br><strong>Hình 15.58</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Callback chỉ là cách dùng delegate</figcaption>
</figure>

<Parallel>
<template #en>

- Define another delegate in your baseball project. Since the Bat will have a private delegate field that points to the Ball object's OnBallInPlay()

method, we'll need a delegate that matches its signature: delegate void BatCallback(BallEventArgs e);

Delegates don't always need to live in their own files. Try putting this one in the same file as Bat. Make sure it's inside the namespace but outside the Bat class.

</template>
<template #vi>

- Định nghĩa delegate trong dự án bóng chày. Bat giữ trường delegate private trỏ OnBallInPlay() của Ball, cần khớp: delegate void BatCallback(BallEventArgs e);

Delegate không nhất thiết tệp riêng, đặt cùng Bat được, trong namespace ngoài lớp Bat.

</template>
</Parallel>

<Parallel>
<template #en>

- Add the Bat class to the project.

The Bat class is simple. It's got a HitTheBall() method that the simulator will call every time a ball is hit. That HitTheBall() method uses the hitBallCallback delegate to call the ball's OnBallInPlay() method (or whatever method is passed into its constructor).

</template>
<template #vi>

- Thêm lớp Bat. Đơn giản: HitTheBall() simulator gọi khi bóng bị đánh, dùng hitBallCallback gọi OnBallInPlay() (phương thức truyền vào hàm khởi tạo).

</template>
</Parallel>

```
class Bat { private BatCallback hitBallCallback; public Bat(BatCallback callbackDelegate) { this.hitBallCallback = new BatCallback(callbackDelegate); } public void HitTheBall(BallEventArgs e) { if (hitBallCallback != null) hitBallCallback(e); } Make sure you check every delegate to make sure it's not nullotherwise, it could throw a null reference exception.
```

<Parallel>
<template #en>

We used = instead of += because in this case, we only want one bat to listen to any one ball, so this delegate only gets set once. But there's nothing stopping you from writing a callback that uses += to call back to multiple methods. The point of the callback is that the object doing the calling is in control of who's listening. In an event, other objects demand to be notified by adding event handlers. In a callback, other objects simply turn over their delegates and politely ask to be notified.

- We'll need to hook the bat up to a ball.

So how does the Bat's constructor get a reference to a particular ball's OnBallInPlay() method? Easy-just call that Ball object's GetNewBat() method, which you'll have to add to Ball:

</template>
<template #vi>

Dùng = thay += vì chỉ một gậy nghe một bóng, gán một lần. Nhưng callback dùng += gọi nhiều phương thức cũng được. Ý callback: đối tượng gọi kiểm soát ai được nghe. Sự kiện: đối tượng khác đòi được báo bằng thêm handler. Callback: đối tượng khác đưa delegate lịch sự xin được báo.

- Nối gậy với bóng. / Hàm khởi tạo Bat lấy tham chiếu OnBallInPlay() thế nào? Gọi GetNewBat() của Ball:

</template>
</Parallel>

```
public Bat GetNewBat() { return new Bat(new BatCallback(OnBallInPlay)); }
```

<Parallel>
<template #en>

We set the callback in the Bat object's constructor. But in some cases, it makes more sense to set up the callback method using a public method or property's set accessor.

</template>
<template #vi>

Đặt callback trong hàm khởi tạo Bat, nhưng có lúc dùng phương thức public hay set accessor hợp lý hơn.

</template>
</Parallel>

<figure id="fig-15-059" data-figs="15.59">
  <img src="/figs-vi/ch15/fig-15-059.jpg" alt="Fig. 15.59" />
  <figcaption><strong>Fig. 15.59</strong> Figure from Chapter 15: Events and delegates — A callback is just a way to use delegates<br><strong>Hình 15.59</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Callback chỉ là cách dùng delegate</figcaption>
</figure>

<Parallel>
<template #en>

The Ball's new GetNewBat() method creates a new Bat object, and it uses the BatCallBack delegate to pass a reference to its own OnBallInPlay() method to the new bat. That's the callback method the bat will use when it hits the ball.

}

</template>
<template #vi>

GetNewBat() của Ball tạo Bat mới, dùng BatCallback truyền tham chiếu OnBallInPlay() cho gậy — callback gậy gọi khi đánh. / }

</template>
</Parallel>

<figure id="fig-15-060" data-figs="15.60">
  <img src="/figs-vi/ch15/fig-15-060.jpg" alt="Fig. 15.60" />
  <figcaption><strong>Fig. 15.60</strong> Figure from Chapter 15: Events and delegates — A callback is just a way to use delegates<br><strong>Hình 15.60</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Callback chỉ là cách dùng delegate</figcaption>
</figure>

<Parallel>
<template #en>

The Bat object's callback will point to a Ball object's OnBallInPlay() method, so the callback's delegate needs to match the signature of OnBallInPlay()-so it needs to take a BallEventArgs parameter and have a void return value.

- 3

</template>
<template #vi>

Callback trỏ OnBallInPlay() của Ball nên khớp chữ ký: nhận BallEventArgs, trả void. / - 3

</template>
</Parallel>

<h2><span class="hh-en">Now we can encapsulate the Ball class a little better. 4</span> <span class="hh-vi">Giờ đóng gói lớp Ball tốt hơn. 4</span></h2>

<Parallel>
<template #en>

It's unusual for one of the On... methods that raise an event to be public. So let's follow that pattern with our ball, too, by making its OnBallInPlay() method protected:

</template>
<template #vi>

Phương thức On... ném sự kiện hiếm khi public. Ta làm protected:

</template>
</Parallel>

<figure id="fig-15-061" data-figs="15.61">
  <img src="/figs-vi/ch15/fig-15-061.jpg" alt="Fig. 15.61" />
  <figcaption><strong>Fig. 15.61</strong> Figure from Chapter 15: Events and delegates — Now we can encapsulate the Ball class a little better. 4<br><strong>Hình 15.61</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Giờ đóng gói lớp Ball tốt hơn. 4</figcaption>
</figure>

```
protected void OnBallInPlay(BallEventArgs e) { EventHandler<BallEventArgs> ballInPlay = BallInPlay; if (ballInPlay != null) ballInPlay(this, e); }
```

<h2><span class="hh-en">All that's left to do is fixing the BaseballSimulator class. 5</span> <span class="hh-vi">Còn sửa lớp BaseballSimulator. 5</span></h2>

<Parallel>
<template #en>

This is a really standard pattern that you'll see over and over again when you work with .NET classes. When a .NET class has an event that gets fired, you'll almost always find a protected method that starts with "On".

BaseballSimulator can't call the Ball object's OnBallInPlay() method anymorewhich is exactly what we wanted (and why the IDE now shows an error). Instead, it needs to ask the Ball for a new bat in order to hit the ball. And when it does, the Ball object will make sure that its OnBallInPlay() method is hooked up to the bat's callback.

</template>
<template #vi>

Mẫu rất chuẩn gặp hoài với lớp .NET: khi lớp có sự kiện, gần như luôn có protected bắt đầu "On".

BaseballSimulator không gọi OnBallInPlay() nữa — đúng ý (nên IDE báo lỗi). Thay vào đó xin Ball gậy mới để đánh; Ball sẽ nối callback.

</template>
</Parallel>

<figure id="fig-15-062" data-figs="15.62">
  <img src="/figs-vi/ch15/fig-15-062.jpg" alt="Fig. 15.62" />
  <figcaption><strong>Fig. 15.62</strong> Figure from Chapter 15: Events and delegates — All that's left to do is fixing the BaseballSimulator class. 5<br><strong>Hình 15.62</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Còn sửa lớp BaseballSimulator. 5</figcaption>
</figure>

```
public void PlayBall() { Bat bat = ball.GetNewBat(); BallEventArgs ballEventArgs = new BallEventArgs(Trajectory, Distance); bat.HitTheBall(ballEventArgs); }
```

<Parallel>
<template #en>

If the BaseballSimulator wants to hit a Ball object, it needs to get a new Bat object from that ball. The ball will make sure that the callback is hooked up to the bat. Now when it calls the bat's HitTheBall() method, it calls the ball's OnBallInPlay() method, which fires its BallInPlay event.

Now run the program-it should work exactly like it did before. But it's now protected from any problems that would be caused by more than one ball listening for the same event.

</template>
<template #vi>

Muốn đánh Ball, simulator xin Bat mới từ chính Ball; Ball nối callback. Gọi HitTheBall() → OnBallInPlay() → ném BallInPlay.

Chạy lại như trước, nhưng an toàn khỏi nhiều bóng nghe cùng sự kiện.

</template>
</Parallel>

<Parallel>
<template #en>

But don't take our word for it-pop it open in the debugger!

- ¢ ¢ All of the controls in the toolbox use events to make things happen in your programs.
- ¢ ¢ When one object passes a reference to a method to another object so it-and only it-can return information, it's called a callback.
- ¢ ¢ Events let any method subscribe to your object's events anonymously, while callbacks let your objects exercise more control over which delegates they accept.
- ¢ ¢ Both callbacks and events use delegates to reference and call methods in other objects.
- ¢ ¢ The debugger is a really useful tool to help you understand how events, delegates, and callbacks work. Take advantage of it!
- ¢ ¢ When you add a delegate to your project, you're creating a new type that stores references to methods.

</template>
<template #vi>

Nhưng đừng chỉ tin lời — mở debugger! / - ¢ ¢ Mọi điều khiển toolbox dùng sự kiện. / - ¢ ¢ Truyền tham chiếu phương thức để đối tượng đó (và chỉ nó) gửi thông tin gọi là callback. / - ¢ ¢ Sự kiện cho mọi phương thức đăng ký ẩn danh; callback cho đối tượng kiểm soát delegate chấp nhận. / - ¢ ¢ Cả hai dùng delegate trỏ, gọi phương thức đối tượng khác. / - ¢ ¢ Debugger rất hữu ích hiểu sự kiện, delegate, callback. / - ¢ ¢ Thêm delegate là tạo kiểu mới lưu tham chiếu phương thức.

</template>
</Parallel>

<Parallel>
<template #en>

- ¢ ¢ Events use delegates to notify objects that actions have occurred.
- ¢ ¢ Objects subscribe to an object's event if they need to react to something that happened in that object.
- ¢ ¢ An EventHandler is a kind of delegate that's really common when you work with events.
- ¢ ¢ You can chain several event handlers onto one event. That's why you use += to assign a handler to an event.
- ¢ ¢ Always check that an event or delegate is not null before you use it to avoid a NullReferenceException.

</template>
<template #vi>

- ¢ ¢ Sự kiện dùng delegate báo đã xảy ra hành động. / - ¢ ¢ Đối tượng đăng ký sự kiện cần phản ứng. / - ¢ ¢ EventHandler là delegate phổ biến. / - ¢ ¢ Nối nhiều handler vào một sự kiện nhờ +=. / - ¢ ¢ Luôn kiểm tra sự kiện/delegate không null trước khi dùng tránh NullReferenceException.

</template>
</Parallel>

<figure id="fig-15-063" data-figs="15.63">
  <img src="/figs-vi/ch15/fig-15-063.jpg" alt="Fig. 15.63" />
  <figcaption><strong>Fig. 15.63</strong> Figure from Chapter 15: Events and delegates — All that's left to do is fixing the BaseballSimulator class. 5<br><strong>Hình 15.63</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Còn sửa lớp BaseballSimulator. 5</figcaption>
</figure>

<h2><span class="hh-en">You can use callbacks with MessageDialog commands</span> <span class="hh-vi">Dùng callback với lệnh MessageDialog</span></h2>

<Parallel>
<template #en>

When you create a UICommand for a MessageDialog, you can give it a callback using the UICommandInvokedHandler delegate. You can also pass it an optional identifier object, and the label and identifier are accessible through the IUICommand delegate parameter.

This can be any object, not just a string.

Try adding these lines to an app. You can use the Generate Method Stub IDE command to generate a stub for the callback method.

- Q: So callbacks are just private events?

A: Not quite. It seems easy to think about it that way, but private events are a different beast altogether. Remember what the private access modifier really means? When you mark a class member private, only instances of that same class can access it. So if you mark an event private, then other instances of the same class can subscribe to it. That's different from a callback, because it still involves one or more objects anonymously subscribing to an event.

</template>
<template #vi>

Khi tạo UICommand cho MessageDialog, dùng delegate UICommandInvokedHandler làm callback, kèm identifier tùy chọn, truy cập qua tham số IUICommand. / Có thể là bất kỳ object, không chỉ string. / Thử thêm vào app, dùng Generate Method Stub tạo khung callback.

- Hỏi: Callback chỉ là sự kiện private phải không?

Đ: Không hẳn. Nghe dễ hiểu nhưng khác. private nghĩa chỉ instance cùng lớp truy cập — nếu sự kiện private, instance khác cùng lớp vẫn đăng ký. Callback khác vì vẫn là một hay nhiều đối tượng đăng ký ẩn danh vào sự kiện.

</template>
</Parallel>

<figure id="fig-15-064" data-figs="15.64">
  <img src="/figs-vi/ch15/fig-15-064.jpg" alt="Fig. 15.64" />
  <figcaption><strong>Fig. 15.64</strong> Figure from Chapter 15: Events and delegates — You can use callbacks with MessageDialog commands<br><strong>Hình 15.64</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Dùng callback với lệnh MessageDialog</figcaption>
</figure>

<h2><span class="hh-en">Q: But it looks just like an event, except with the event keyword, right?</span> <span class="hh-vi">Hỏi: Trông nó giống sự kiện, chỉ thiếu event đúng không?</span></h2>

<Parallel>
<template #en>

A: The reason a callback looks so much like an event is that they both use delegates. And it makes sense that they both use delegates, because that's C#'s tool for letting one object pass another object a reference to one of its methods.

But the big difference between normal events and callbacks is that an event is a way for a class to publish to the world that some specific thing has happened. A callback, on the other hand, is never published. It's private, and the method that's doing the calling keeps tight control over who it's calling.

</template>
<template #vi>

Đ: Callback giống sự kiện vì cả hai dùng delegate — công cụ C# để truyền tham chiếu phương thức. / Nhưng khác lớn: sự kiện là cách lớp công bố ra ngoài chuyện gì đó đã xảy ra; callback không bao giờ công bố, nó private, phương thức gọi kiểm soát chặt ai được gọi.

</template>
</Parallel>

<h2><span class="hh-en">Q: How are callbacks different from events?</span> <span class="hh-vi">Hỏi: Callback khác sự kiện thế nào?</span></h2>

<figure id="fig-15-065" data-figs="15.65">
  <img src="/figs-vi/ch15/fig-15-065.jpg" alt="Fig. 15.65" />
  <figcaption><strong>Fig. 15.65</strong> Figure from Chapter 15: Events and delegates — Q: How are callbacks different from events?<br><strong>Hình 15.65</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Hỏi: Callback khác sự kiện thế nào?</figcaption>
</figure>

<Parallel>
<template #en>

A: Events and delegates are part of .NET. They're a way for one object to announce to other objects that something specific has happened. When one object publishes an event, any number of other objects can subscribe to it without the publishing object knowing or caring. When an object fires off an event, if anyone happens to have subscribed to it, then it calls each of their event handlers.

Callbacks are not part of .NET at all-instead, callback is just a name for the way we use delegates (or events-there's nothing stopping you from using a private event to build a callback). A callback is just a relationship between two classes where one object requests that it be notified. Compare this to an event, where one object demands that it be notified of that event.

</template>
<template #vi>

Đ: Sự kiện, delegate thuộc .NET, báo đối tượng khác chuyện đã xảy ra. Khi phát, bao nhiêu đối tượng đăng ký cũng được, không cần biết ai. Callback không thuộc .NET — chỉ là tên cách dùng delegate (hoặc cả sự kiện private). Là quan hệ giữa hai lớp: một bên xin được báo, so với sự kiện một bên đòi được báo.

</template>
</Parallel>

<h2><span class="hh-en">Q: So a callback isn't an actual type in .NET?</span> <span class="hh-vi">Hỏi: Vậy callback không phải kiểu thật trong .NET à?</span></h2>

<figure id="fig-15-066" data-figs="15.66">
  <img src="/figs-vi/ch15/fig-15-066.jpg" alt="Fig. 15.66" />
  <figcaption><strong>Fig. 15.66</strong> Figure from Chapter 15: Events and delegates — Q: So a callback isn't an actual type in .NET?<br><strong>Hình 15.66</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Hỏi: Vậy callback không phải kiểu thật trong .NET à?</figcaption>
</figure>

<Parallel>
<template #en>

A: No, it isn't. A callback is a pattern-it's just a novel way of using the existing types, keywords, and tools that C# comes with. Go back and take another look at the callback code you just wrote for the bat and ball. Did you see any new keywords that we haven't used before? Nope! But it does use a delegate, which is a .NET type.

It turns out that there are a lot of patterns that you can use. In fact, there's a whole area of programming called design patterns. A lot of problems that you'll run into have been solved before, and the ones that pop up over and over again have their own design patterns that you can benefit from.

Check out "Head First Design Patterns" at the Head First Labs website. It's a great way to learn about different patterns that you can apply to your own programs. The first one you'll learn about is called the Observer (or Publisher-Subscriber) pattern, and it'll look really familiar to you. One object publishes information, and other objects subscribe to it. Events are the C# way of implementing the Observer pattern. You'll often see delegates used with anonymous methods and lambda expressions. Flip to leftover #9 in the appendix to learn more about them.

</template>
<template #vi>

Đ: Không. Callback là pattern, cách dùng kiểu, từ khóa, công cụ có sẵn của C# — không từ khóa mới. Nhìn code bat/ball có từ khóa lạ không? Không, nhưng dùng delegate (kiểu .NET).

Có nhiều pattern; có cả lĩnh vực design patterns. Xem Head First Design Patterns. Đầu tiên là Observer (Publisher-Subscriber) — một đối tượng phát, các đối tượng khác đăng ký. Sự kiện là cách C# cài Observer. Delegate thường dùng với anonymous method, lambda — leftover #9.

</template>
</Parallel>

<h2><span class="hh-en">The Case of the Golden Crustacean</span> <span class="hh-vi">Vụ án Cua Vàng</span></h2>

<h2><span class="hh-en">How did the other treasure hunters beat Henry to the crab?</span> <span class="hh-vi">Sao thợ săn khác đến trước Henry?</span></h2>

<Parallel>
<template #en>

The crux of the mystery lies in how the treasure hunter seeks his quarry. But first we'll need to see exactly what Henry found in the stolen diagrams.

In a stolen set of class diagrams, Henry discovers that the GoldenCrab class raises a RunForCover event every time anyone gets close to it. Even better, the event includes NewLocationArgs, which detail where the crab is moving to. But none of the other treasure hunters know about the event, so Henry figures he can cash in.

</template>
<template #vi>

Mấu chốt nằm ở cách thợ săn tìm mục tiêu. Trước hết xem Henry tìm được gì trong sơ đồ trộm: GoldenCrab ném RunForCover khi ai lại gần, kèm NewLocationArgs. Thợ khác không biết, Henry tính lợi.

</template>
</Parallel>

<figure id="fig-15-067" data-figs="15.67">
  <img src="/figs-vi/ch15/fig-15-067.jpg" alt="Fig. 15.67" />
  <figcaption><strong>Fig. 15.67</strong> Figure from Chapter 15: Events and delegates — How did the other treasure hunters beat Henry to the crab?<br><strong>Hình 15.67</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Sao thợ săn khác đến trước Henry?</figcaption>
</figure>

```
class GoldenCrab { public delegate void Escape(object sender, NewLocationArgs e); public event Escape RunForCover; public void SomeonesNearby() { Escape runForCover = RunForCover; if (runForCover != null) runForCover(this, new NewLocationArgs("Under the rock"); } } class NewLocationArgs { public NewLocationArgs(HidingPlace newLocation) { this.newLocation = newLocation; } private HidingPlace newLocation; public HidingPlace NewLocation { get { return newLocation; } } }
```

```
Any time someone comes close to the golden crab, its SomeonesNearby() method fires off a RunForCover event, and it finds a place to hide.
```

<Parallel>
<template #en>

So how did Henry take advantage of his newfound insider information?

Henry adds code to his constructor to register his treasure\_RunForCover() method as an event handler for the RunForCover event on the crab reference he's got. Then, he sends a lowly underling after the crab, knowing it will run away, hide, and raise the RunForCover event-giving Henry's treasure\_RunForCover() method all the information he needs.

</template>
<template #vi>

Henry lợi dụng tin nội bộ sao? Thêm code hàm khởi tạo đăng ký treasure_RunForCover() vào RunForCover của cua, sai đầy tớ đuổi, cua chạy bắn sự kiện, handler có đủ thông tin.

</template>
</Parallel>

```
class TreasureHunter { public TreasureHunter(GoldenCrab treasure) { treasure.RunForCover += treasure_RunForCover; } void treasure_RunForCover(object sender, NewLocationArgs e) { MoveHere(e.NewLocation); } void MoveHere(HidingPlace location) { // ... code to move to a new location ... } } Henry thought he was being clever by altering his class's constructor to add an event handler that calls his MoveHere() method every time the crab raises its RunForCover event. But he forgot that the other treasure hunters inherit from the same class, and his
```

<Parallel>
<template #en>

clever code adds their event handlers to the chain, too!

And that explains why Henry's plan backfired. When he added the event handler to the TreasureHunter constructor, he was inadvertently doing the same thing for all of the treasure hunters! And that meant that every treasure hunter's event handler got chained onto the same RunForCover event. So when the Golden Crustacean ran for cover, everyone was notified about the event. And all of that would have been fine if Henry were the first one to get the message. But Henry had no way of knowing when the other treasure hunters would have been called-if they subscribed before he did, they'd get the event first.

</template>
<template #vi>

code thông minh của họ cũng nối handler vào chuỗi! / Giải thích kế hoạch Henry phản tác dụng: khi thêm handler trong TreasureHunter constructor, anh vô tình làm cho MỌI thợ săn đều thêm. Mọi handler nối chung RunForCover. Cua chạy thì ai cũng được báo. Ổn nếu Henry nhận trước, nhưng không biết thợ khác đăng ký trước mình không.

</template>
</Parallel>

<h2><span class="hh-en">Use delegates to use the Windows settings charm</span> <span class="hh-vi">Dùng delegate với Settings charm</span></h2>

<Parallel>
<template #en>

Go to the Windows 8 Start Page and tap the Internet Explorer icon, then open up the charms and tap Settings. Internet Explorer told Windows 8 to add options like Internet Options and About to the Settings charm menu. But when you click the IE About option, it looks very different from the About page for the Maps, Mail, or Windows Store apps. That's because it's up to each app-and, in fact, each page-to tell Windows about its Settings charm options and register a callback that gets called when the user chooses the option. C# Windows Store apps use delegates to do this. Let's use the IDE to explore how this works and add an About command to the Settings charm for Jimmy's app.

Open up MainPage.xaml.cs and add these two using statements and this line of code to the constructor:

</template>
<template #vi>

Vào Start Windows 8 nhấn IE, mở charms Settings. IE báo Windows thêm Internet Options, About vào Settings. Nhưng About của IE khác Maps, Mail, Store: mỗi app (thậm chí trang) tự báo tùy chọn và đăng ký callback khi người dùng chọn. App C# dùng delegate. Dùng IDE khám phá, thêm About cho app Jimmy.

Mở MainPage.xaml.cs thêm hai using và dòng vào hàm khởi tạo:

</template>
</Parallel>

```
using Windows.UI.ApplicationSettings; using Windows.UI.Popups; /// <summary> /// A basic page that provides characteristics common to most applications. /// </summary> public sealed partial class MainPage : JimmysComics3.Common.LayoutAwarePage { public MainPage() { this.InitializeComponent(); SettingsPane.GetForCurrentView().CommandsRequested += MainPage_CommandsRequested; } SettingsPane is a static class that lets your app add or remove commands to the Settings charm. It's in the Windows.UI.ApplicationSettings namespace.
```

<Parallel>
<template #en>

When you type += the IDE will prompt you to automatically create the event handler method stub. Here's what should go into that event handler. It uses a delegate called UICommandInvokedHandler, so add a method called AboutInvokedHandler(). That's the method that will get called by the About setting.

</template>
<template #vi>

Gõ += IDE nhắc tạo stub handler. Điền code dùng delegate UICommandInvokedHandler, thêm AboutInvokedHandler() — phương thức About gọi.

</template>
</Parallel>

```
void MainPage_CommandsRequested(SettingsPane sender, SettingsPaneCommandsRequestedEventArgs args) { UICommandInvokedHandler invokedHandler = new UICommandInvokedHandler(AboutInvokedHandler); SettingsCommand aboutCommand = new SettingsCommand("About", "About Jimmy's Comics", invokedHandler); args.Request.ApplicationCommands.Add(aboutCommand); } async void AboutInvokedHandler(IUICommand command) { await new MessageDialog("An app to help Jimmy manage his comic collection", "Jimmy's Comics").ShowAsync(); }
```

<Parallel>
<template #en>

Now run your app. Open up the charms, tap Settings, and then choose the About menu option. Your app will call AboutInvokedHandler and display the MessageDialog.

</template>
<template #vi>

Chạy app, mở charms Settings chọn About: gọi AboutInvokedHandler hiện MessageDialog.

</template>
</Parallel>

<figure id="fig-15-068" data-figs="15.68">
  <img src="/figs-vi/ch15/fig-15-068.jpg" alt="Fig. 15.68" />
  <figcaption><strong>Fig. 15.68</strong> Figure from Chapter 15: Events and delegates — Use delegates to use the Windows settings charm<br><strong>Hình 15.68</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Dùng delegate với Settings charm</figcaption>
</figure>

<Parallel>
<template #en>

Now let's use the IDE to explore how this works. Stop the program and use Go To Definition to get the definition of SettingsCommand from metadata. It should look like this:

Now use Go To Definition again to see the definition of UICommandInvokedHandler:

Walk through the various objects so you can see exactly how this works:

- ≥ ≥ The SettingsPane.GetForCurrentView() method returns an object that has a CommandsRequested event. Go back to your code and then go to the definition of CommandsRequested to see the event definition.
- ≥ ≥ The event handler has a SettingsPaneCommandsRequestedEventArgs argument. Go into its definition to see the Request object that's used in the third line of your event handler.

</template>
<template #vi>

Dùng IDE khám phá: dừng, Go To Definition SettingsCommand từ metadata:

Rồi Go To Definition UICommandInvokedHandler:

Lần theo đối tượng:

- ≥ ≥ SettingsPane.GetForCurrentView() trả đối tượng có CommandsRequested. Về code, Go To Definition CommandsRequested xem khai báo.
- ≥ ≥ Handler nhận SettingsPaneCommandsRequestedEventArgs; vào định nghĩa thấy Request dùng ở dòng ba.

</template>
</Parallel>

<Parallel>
<template #en>

- ≥ ≥ The Request object has one property: a collection called ApplicationCommands that contains SettingsCommand objects.
- ≥ ≥ Go back to your event handler again, because now you can see what it does. When the user taps the Settings charm, the settings pane fires its CommandsRequested event to ask apps for commands and callbacks. You hooked a listener up to this event, and had that listener return a SettingsCommand that defined the About option, with a delegate that pointed to a method to pop up a MessageDialog. When you tap About, the settings pane uses that delegate to call back to AboutInvokedHandler().
- ≥ ≥ Still not 100% clear? Don't worry. Use the navigation buttons in the toolbar to navigate back and forth through the definitions. Try putting a breakpoint in the constructor and the two methods. Sometimes you need to flip back and forth through the definitions before it all "clicks" in your brain. Apps can interact with the Search and Share charms, too! Flip to leftover #1 in the appendix to find out where to learn more about it.

</template>
<template #vi>

- ≥ ≥ Request có một thuộc tính: ApplicationCommands chứa SettingsCommand. / - ≥ ≥ Về handler hiểu: khi nhấn Settings, pane bắn CommandsRequested xin lệnh, callback. Bạn nối listener trả SettingsCommand định nghĩa About kèm delegate trỏ MessageDialog. Nhấn About, pane dùng delegate gọi AboutInvokedHandler().
- ≥ ≥ Chưa rõ? Dùng nút điều hướng qua lại định nghĩa, đặt breakpoint hàm khởi tạo và hai phương thức. Đôi khi phải qua lại vài lần mới "click". App cũng tương tác Search, Share charms — leftover #1.

</template>
</Parallel>

<figure id="fig-15-069" data-figs="15.69">
  <img src="/figs-vi/ch15/fig-15-069.jpg" alt="Fig. 15.69" />
  <figcaption><strong>Fig. 15.69</strong> Figure from Chapter 15: Events and delegates — Use delegates to use the Windows settings charm<br><strong>Hình 15.69</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Dùng delegate với Settings charm</figcaption>
</figure>

<figure id="fig-15-070" data-figs="15.70">
  <img src="/figs-vi/ch15/fig-15-070.jpg" alt="Fig. 15.70" />
  <figcaption><strong>Fig. 15.70</strong> Figure from Chapter 15: Events and delegates — Use delegates to use the Windows settings charm<br><strong>Hình 15.70</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Dùng delegate với Settings charm</figcaption>
</figure>

<figure id="fig-15-071" data-figs="15.71">
  <img src="/figs-vi/ch15/fig-15-071.jpg" alt="Fig. 15.71" />
  <figcaption><strong>Fig. 15.71</strong> Figure from Chapter 15: Events and delegates — Use delegates to use the Windows settings charm<br><strong>Hình 15.71</strong> Hình từ Chương 15: Sự kiện và Ủy quyền — Dùng delegate với Settings charm</figcaption>
</figure>
