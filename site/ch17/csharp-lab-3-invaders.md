---
title: "C# Lab 3: Invaders"
description: "C# Lab 3: Invaders"
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 16: Kiến trúc ứng dụng với mẫu MVVM</span><span class=\"nav-en\">Chapter 16: Architecting apps with the MVVM pattern</span></span>"
  link: "/ch16/architecting-apps-with-mvvm"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Dự án thưởng: Xây dựng ứng dụng Windows Phone</span><span class=\"nav-en\">Bonus Project: Build a Windows Phone app</span></span>"
  link: "/ch17/bonus-windows-phone-app"
---

<h1><span class="hh-en">C# Lab 3: Invaders</span> <span class="hh-vi">C# Lab 3: Invaders</span></h1>

<h2><span class="hh-en">C# Lab Invaders</span> <span class="hh-vi">C# Lab Invaders</span></h2>

<Parallel>
<template #en>

This lab gives you a spec that describes a program for you to build, using the knowledge you've gained throughout this book.

This project is bigger than the ones you've seen so far. So read the whole thing before you get started, and give yourself a little time. If you did all of the exercises throughout the book, you have all of the tools that you need to do this lab.

We've filled in a few design details for you, and we've made sure you've got all the pieces you need…and nothing else.

It's up to you to finish the job. You can get our version of the finished Invaders game from the Windows Store as an open source project, so its source code is available...but you'll have the best C# learning experience if you build it all yourself!

(See www.headfirstlabs.com/hfcsharp for details.)

</template>
<template #vi>

Lab này đưa đặc tả chương trình cần xây, dùng kiến thức học suốt sách.

Dự án lớn hơn mọi thứ trước. Đọc hết trước khi bắt đầu, dành chút thời gian. Nếu làm đủ bài tập, bạn có đủ công cụ.

Ta điền sẵn vài chi tiết thiết kế, đúng mọi mảnh cần... không thừa không thiếu.

Phần hoàn thiện là của bạn. Bản Invaders hoàn chỉnh của chúng tôi trên Windows Store là mã nguồn mở, nhưng tự xây cho mình sẽ học tốt nhất! / (Xem www.headfirstlabs.com/hfcsharp.)

</template>
</Parallel>

<h2><span class="hh-en">The grandfather of video games</span> <span class="hh-vi">Ông tổ của trò chơi điện tử</span></h2>

<Parallel>
<template #en>

In this lab you'll pay homage to one of the most popular, revered, and replicated icons in video game history, a game that needs no further introduction: it's time to build Invaders!

Invaders is a Windows Store app using a single Basic Page.

The invaders attack in waves of 11 columns with six invaders. The first wave moves slowly and fires a few shots at a time. The next wave moves faster, and fires more shots more frequently. If all invaders in a wave are destroyed, the next wave attacks.

As the player destroys the invaders, the score goes up. It's displayed in the upperrighthand corner.

The player starts out with three ships. The first ship is in play, and the other two are kept in reserve. His spare ships are shown underneath the score.

</template>
<template #vi>

Lab này tri ân một biểu tượng nổi tiếng, được sùng bái, sao chép nhất lịch sử game, không cần giới thiệu: đến lúc xây Invaders! / Invaders là ứng dụng Windows Store một Basic Page.

Kẻ thù tấn công từng đợt 11 cột × 6 con. Đợt đầu đi chậm, bắn ít. Đợt sau nhanh hơn, bắn nhiều hơn. Diệt hết đợt này sang đợt sau.

Diệt kẻ thù được điểm, hiện góc trên bên phải.

Người chơi có ba tàu: một đang chơi, hai dự bị hiện dưới điểm.

</template>
</Parallel>

<Parallel>
<template #en>

The invaders' ships are animated with blocky, pixelated, retro 80s-style graphics. The whole playing area has a 4:3 aspect ratio just like an old arcade cabinet, complete with simulated scan lines to make it look authentic.

The multicolored stars in the background twinkle on and off, but don't affect gameplay at all.

</template>
<template #vi>

Tàu kẻ thù hoạt ảnh đồ họa vuông, răng cưa kiểu retro 80s. Toàn khu chơi tỷ lệ 4:3 như máy arcade cũ, kèm vệt quét giả lập cho chân thực.

Sao nhiều màu nền nhấp nháy, không ảnh hưởng lối chơi.

</template>
</Parallel>

<figure id="fig-17-001" data-figs="17.1">
  <img src="/figs-vi/ch17/fig-17-001.jpg" alt="Fig. 17.1" />
  <figcaption><strong>Fig. 17.1</strong> Figure from C# Lab 3: Invaders — The grandfather of video games<br><strong>Hình 17.1</strong> Hình từ C# Lab 3: Invaders — Ông tổ của trò chơi điện tử</figcaption>
</figure>

<Parallel>
<template #en>

The invaders return fire. If one of the shots hits the ship, the player loses a life. Once all lives are gone, or if the invaders reach the bottom of the screen, the game ends and a big "GAME OVER" is displayed in the middle of the screen.

The player moves the ship left and right, and fires shots at the invaders. If a shot hits an invader, the invader is destroyed and the player's score goes up.

808 Head First Lab #1

</template>
<template #vi>

Kẻ thù bắn trả. Trúng tàu là mất một mạng. Hết mạng hay kẻ thù chạm đáy màn hình là kết thúc, hiện "GAME OVER" giữa màn.

Người chơi di chuyển trái phải, bắn kẻ thù. Trúng là diệt, tăng điểm.

808 Head First Lab #1

</template>
</Parallel>

<h2><span class="hh-en">Your mission: defend the planet against wave after wave of invaders Remember, you can download the Invaders graphics from</span> <span class="hh-vi">Nhiệm vụ: bảo vệ hành tinh khỏi từng đợt xâm lược Nhớ tải đồ họa Invaders tại</span></h2>

<Parallel>
<template #en>

The invaders attack in waves, and each wave is a tight formation of 66 individual invaders. As the player destroys invaders, his score goes up. The bottom two rows of invaders are shaped like stars and worth 10 points. The satellites are worth 20, the saucers are worth 30, the bugs are worth 40, and those pesky alien invader spaceships that have been invading Earth since Chapter 1 are worth 50. The player starts with three lives. If he loses all three lives or the invaders reach the bottom of the screen, the game's over.

</template>
<template #vi>

Kẻ thù tấn công từng đợt, mỗi đợt đội hình 66 con. Hai hàng dưới hình sao 10 điểm, vệ tinh 20, đĩa bay 30, bọ 40, tàu ngoài hành tinh từ Chương 1 50 điểm. Ba mạng; mất hết hoặc địch chạm đáy là xong.

</template>
</Parallel>

<h2><span class="hh-en">headfirstlabs.com/hfcsharp</span> <span class="hh-vi">headfirstlabs.com/hfcsharp</span></h2>

<Parallel>
<template #en>

There are five different types of invaders, but they all behave the same way. They start at the top of the screen and move left until they reach the edge. Then they drop down and start moving right. When they reach the righthand boundary, they drop down and move left again. If the invaders reach the bottom of the screen, the game's over.

you are here 4 809

</template>
<template #vi>

Năm loại kẻ thù nhưng hành xử giống nhau: bắt đầu đỉnh, đi trái tới mép thì xuống rồi sang phải, tới mép phải lại xuống sang trái. Chạm đáy là thua. / you are here 4 809

</template>
</Parallel>

<figure id="fig-17-002" data-figs="17.2">
  <img src="/figs-vi/ch17/fig-17-002.jpg" alt="Fig. 17.2" />
  <figcaption><strong>Fig. 17.2</strong> Figure from C# Lab 3: Invaders — headfirstlabs.com/hfcsharp<br><strong>Hình 17.2</strong> Hình từ C# Lab 3: Invaders — headfirstlabs.com/hfcsharp</figcaption>
</figure>

<h2><span class="hh-en">The architecture of Invaders</span> <span class="hh-vi">Kiến trúc Invaders</span></h2>

<Parallel>
<template #en>

Invaders is an MVVM app. The Model needs to keep track of a wave of invaders (including their location, type, and score value), the player's ship, shots that the player and invaders fire at each other, and stars in the background. The View uses a Basic Page and controls for animated images and stars, as well as a static helper class to help the ViewModel.

Here's an overview of what you'll need to create:

The main play area is an ItemsControl with a Canvas for an ItemsTemplate and its ItemsSource bound to an ObservableCollection of controls.

</template>
<template #vi>

Invaders là app MVVM. Model giữ một đợt kẻ thù (vị trí, loại, điểm), tàu người chơi, đạn hai bên, sao nền. View dùng Basic Page, điều khiển ảnh hoạt ảnh, sao, và lớp helper static cho ViewModel.

Tổng quan cần tạo: / Khu chơi chính là ItemsControl với ItemsTemplate Canvas, ItemsSource liên kết ObservableCollection điều khiển.

</template>
</Parallel>

<figure id="fig-17-003" data-figs="17.3">
  <img src="/figs-vi/ch17/fig-17-003.jpg" alt="Fig. 17.3" />
  <figcaption><strong>Fig. 17.3</strong> Figure from C# Lab 3: Invaders — The architecture of Invaders<br><strong>Hình 17.3</strong> Hình từ C# Lab 3: Invaders — Kiến trúc Invaders</figcaption>
</figure>

<figure id="fig-17-004" data-figs="17.4">
  <img src="/figs-vi/ch17/fig-17-004.jpg" alt="Fig. 17.4" />
  <figcaption><strong>Fig. 17.4</strong> Figure from C# Lab 3: Invaders — The architecture of Invaders<br><strong>Hình 17.4</strong> Hình từ C# Lab 3: Invaders — Kiến trúc Invaders</figcaption>
</figure>

<Parallel>
<template #en>

The ViewModel object listens to events fired by the Model and uses them to update the collection of controls so the View can bind to it. It also fires PropertyChanged events to let the View know when the number of lives left has changed, the game is paused, or the game is over.

This app consists of a single Basic Page that contains an ItemsControl for the play area where the action happens, a GridView to display the player's ships left, a TextBlock for the score, a Popup to display the About box, and a few more TextBlocks and buttons to display when the game is paused or over.

</template>
<template #vi>

ViewModel nghe sự kiện Model cập nhật tập điều khiển để View liên kết, bắn PropertyChanged báo đổi mạng, tạm dừng, kết thúc.

App gồm một Basic Page: ItemsControl khu chơi, GridView tàu còn lại, TextBlock điểm, Popup About, vài TextBlock nút cho tạm dừng/kết thúc.

</template>
</Parallel>

<h2><span class="hh-en">You haven't seen a &lt;Popup&gt; control before.</span> <span class="hh-vi">Bạn chưa từng thấy điều khiển &lt;Popup&gt;.</span></h2>

<Parallel>
<template #en>

An important part of programming is figuring out how to use tools that you haven't seen before. We've thrown in a new control, the Popup, which you'll use to pop up an About box when the user chooses About from the Settings charm. This is a good chance to test your developer skills!

810 Head First Lab #1

you are here 4 811

</template>
<template #vi>

Kỹ năng lập trình là dùng công cụ chưa từng thấy. Ta thêm Popup để hiện About khi chọn Settings charm. Thử tài!

810 Head First Lab #1 / you are here 4 811

</template>
</Parallel>

<figure id="fig-17-005" data-figs="17.5">
  <img src="/figs-vi/ch17/fig-17-005.jpg" alt="Fig. 17.5" />
  <figcaption><strong>Fig. 17.5</strong> Figure from C# Lab 3: Invaders — You haven't seen a &lt;Popup&gt; control before.<br><strong>Hình 17.5</strong> Hình từ C# Lab 3: Invaders — Bạn chưa từng thấy điều khiển &lt;Popup&gt;.</figcaption>
</figure>

<h2><span class="hh-en">Build out the object model for the Model</span> <span class="hh-vi">Xây mô hình đối tượng cho Model</span></h2>

<Parallel>
<template #en>

Before you can build out the InvadersModel class, you'll need the classes that it uses to keep track of the gameplay. It's going to have an object for the player, and collections of invaders, shots, and stars. That means it'll need classes for invaders and shots (it'll use a Point struct for each star, because all it needs to know is the star's location).

The Player and Invader classes extend an abstract class called Ship that has properties (set in the constructor) to keep track of its location and size. It's also got a convenient property that uses the location and size to create a Rect, which can be used for collision detection. You'll need to implement these two subclasses.

Here's the abstract Ship class for the Model folder:

</template>
<template #vi>

Trước xây InvadersModel cần lớp giữ lối chơi: Player, tập invaders, đạn, sao (mỗi sao là Point vì chỉ cần vị trí).

Player, Invader kế thừa Ship trừu tượng có thuộc tính vị trí, kích thước (đặt trong hàm khởi tạo), cùng Rect tiện phát hiện va chạm. Triển khai hai lớp con.

Ship cho Model:

</template>
</Parallel>

```
using Windows.Foundation; abstract class Ship { public Point Location { get; protected set; } public Size Size { get; private set; } public Rect Area { get { return new Rect(Location, Size); } } public Ship(Point location, Size size) { Location = location; Size = size; } public abstract void Move(Direction direction); }
```

<figure id="fig-17-006" data-figs="17.6">
  <img src="/figs-vi/ch17/fig-17-006.jpg" alt="Fig. 17.6" />
  <figcaption><strong>Fig. 17.6</strong> Figure from C# Lab 3: Invaders — Build out the object model for the Model<br><strong>Hình 17.6</strong> Hình từ C# Lab 3: Invaders — Xây mô hình đối tượng cho Model</figcaption>
</figure>

<h2><span class="hh-en">The Player moves left and right.</span> <span class="hh-vi">Player đi trái phải.</span></h2>

<Parallel>
<template #en>

The Model will call a Player object's Move() method to tell it to move left or right, using a Direction enum to tell it which way it's moving. The Player can't move off the end of the screen. It can use the InvadersModel's static PlayAreaSize property to stop moving when it hits the side of the play area. You'll also need a static readonly Size for the Player's size (25 × 15 pixels) and const double for its speed (10 pixels per Move() call).

812 Head First Lab #1

</template>
<template #vi>

Model gọi Move() của Player với Direction để đi trái/phải, không ra khỏi màn. Dùng PlayAreaSize static của InvadersModel. Cần Size static readonly (25×15) và const double tốc độ (10 pixel mỗi Move()). / 812 Head First Lab #1

</template>
</Parallel>

```
Collision detection means discovering when two moving sprites have bumped into each other.
```

<figure id="fig-17-007" data-figs="17.7">
  <img src="/figs-vi/ch17/fig-17-007.jpg" alt="Fig. 17.7" />
  <figcaption><strong>Fig. 17.7</strong> Figure from C# Lab 3: Invaders — The Player moves left and right.<br><strong>Hình 17.7</strong> Hình từ C# Lab 3: Invaders — Player đi trái phải.</figcaption>
</figure>

<figure id="fig-17-008" data-figs="17.8">
  <img src="/figs-vi/ch17/fig-17-008.jpg" alt="Fig. 17.8" />
  <figcaption><strong>Fig. 17.8</strong> Figure from C# Lab 3: Invaders — The Player moves left and right.<br><strong>Hình 17.8</strong> Hình từ C# Lab 3: Invaders — Player đi trái phải.</figcaption>
</figure>

<h2><span class="hh-en">Invaders move left, right, and down.</span> <span class="hh-vi">Invaders đi trái, phải, xuống.</span></h2>

<Parallel>
<template #en>

The Invader and Player classes both have a Move() method that uses a switch statement to determine which way to move. The Invader class also has an additional constructor that takes parameters to set its InvaderType and Score properties. These properties determine which graphic is displayed on the page, and how many points get added to the score when the ship is destroyed. using Windows.Foundation; class Shot { public const double ShotPixelsPerSecond = 95; public Point Location { get; private set; } public static Size ShotSize = new Size(2, 10); private Direction \_direction; public Direction Direction { get; private set; } private DateTime \_lastMoved; public Shot(Point location, Direction direction) { Location = location; \_direction = direction; \_lastMoved = DateTime.Now; } public void Move() { TimeSpan timeSinceLastMoved = DateTime.Now - \_lastMoved; double distance = timeSinceLastMoved.Milliseconds * ShotPixelsPerSecond / 1000; if (Direction == Direction.Up) distance *= -1; Location = new Point(Location.X, Location.Y + distance); \_lastMoved = DateTime.Now; } } MODEL using Windows.Foundation; class ShipChangedEventArgs : EventArgs { public Ship ShipUpdated { get; private set; } public bool Killed { get; private set; } public ShipChangedEventArgs(Ship shipUpdated, bool killed) { ShipUpdated = shipUpdated; Killed = killed; } } using Windows.Foundation; class StarChangedEventArgs : EventArgs { public Point Point { get; private set; } public bool Disappeared { get; private set; } public StarChangedEventArgs(Point point, bool disappeared) { Point = point; Disappeared = disappeared; } } You'll need this Shot class. The Model uses it to keep track of the shots that the player fires, and the shots the invaders fire back. Have a close look at the Move() method: it uses a private DateTime field to keep track of the last time it moved. Each time Move() is called, the shot's Location is moved either up or down at a velocity of 95 pixels per second. You'll also need these three EventArgs classes, which the Model uses to let the ViewModel know when stars appear and disappear; when shots move, appear, and disappear; and when ships move and die. When a player or invader fires a shot, the Model will create a Shot object, and then fire a ShotMoved event. The ViewModel will handle this event and update its Sprites collection, which will notify the View that it changed. You can speed up or slow down the shots by changing the pixel speed. using Windows.Foundation; class ShotMovedEventArgs : EventArgs { public Shot Shot { get; private set; } public bool Disappeared { get; private set; } public ShotMovedEventArgs(Shot shot, bool disappeared) { Shot = shot; Disappeared = disappeared; } } enum InvaderType { Bug, Saucer, Satellite, Spaceship, Star, } enum Direction { Left, Right, Up, Down, } This enum determines which type of ship an invader is flying. Ships and shots

</template>
<template #vi>

Invader, Player đều có Move() dùng switch. Invader có hàm khởi tạo thêm đặt InvaderType, Score quyết ảnh và điểm.

using Windows.Foundation; class Shot { public const double ShotPixelsPerSecond = 95; ... } MODEL ... ShipChangedEventArgs, StarChangedEventArgs... Cần Shot giữ đạn hai bên. Nhìn Move(): dùng DateTime private giữ lần di chuyển cuối, mỗi lần gọi dời Location lên/xuống 95 px/giây. Cũng cần ...

</template>
</Parallel>

<figure id="fig-17-009" data-figs="17.9">
  <img src="/figs-vi/ch17/fig-17-009.jpg" alt="Fig. 17.9" />
  <figcaption><strong>Fig. 17.9</strong> Figure from C# Lab 3: Invaders — Invaders move left, right, and down.<br><strong>Hình 17.9</strong> Hình từ C# Lab 3: Invaders — Invaders đi trái, phải, xuống.</figcaption>
</figure>

<Parallel>
<template #en>

you are here 4 813 use this enum to determine which direction they're moving.

</template>
<template #vi>

you are here 4 813 dùng enum này biết hướng đi.

</template>
</Parallel>

<h2><span class="hh-en">Building the InvadersModel class</span> <span class="hh-vi">Xây lớp InvadersModel</span></h2>

<Parallel>
<template #en>

The InvadersModel class controls the Invaders game. Here's a start on what this class should look like-there's still lots of work for you to do.

</template>
<template #vi>

InvadersModel điều khiển game. Khởi đầu lớp, còn nhiều việc:

</template>
</Parallel>

```
using Windows.Foundation; class InvadersModel { public readonly static Size PlayAreaSize = new Size(400, 300); public const int MaximumPlayerShots = 3; public const int InitialStarCount = 50; private readonly Random _random = new Random(); public int Score { get; private set; } public int Wave { get; private set; } public int Lives { get; private set; } public bool GameOver { get; private set; } private DateTime? _playerDied = null; public bool PlayerDying { get { return _playerDied.HasValue; } } private Player _player; private readonly List<Invader> _invaders = new List<Invader>(); private readonly List<Shot> _playerShots = new List<Shot>(); private readonly List<Shot> _invaderShots = new List<Shot>(); private readonly List<Point> _stars = new List<Point>(); private Direction _invaderDirection = Direction.Left; private bool _justMovedDown = false; private DateTime _lastUpdated = DateTime.MinValue; public InvadersModel() { EndGame(); } public void EndGame() { GameOver = true; } // You'll need to finish the rest of the InvadersModel class } When the player dies, the ViewModel makes the player's ship flash for 2.5 seconds. The model uses a DateTime? to keep track of this time and prevents the ships or shots from moving while the player is dying.
```

<Parallel>
<template #en>

814 Head First Lab #1

</template>
<template #vi>

814 Head First Lab #1

</template>
</Parallel>

<h2><span class="hh-en">The InvadersModel methods</span> <span class="hh-vi">Các phương thức InvadersModel</span></h2>

<Parallel>
<template #en>

The InvadersModel class has five public methods that are used by the ViewModel. The EndGame() method is on the facing page-here are the rest:

</template>
<template #vi>

InvadersModel có năm phương thức public cho ViewModel. EndGame() ở trang đối diện, còn lại:

</template>
</Parallel>

<figure id="fig-17-010" data-figs="17.10">
  <img src="/figs-vi/ch17/fig-17-010.jpg" alt="Fig. 17.10" />
  <figcaption><strong>Fig. 17.10</strong> Figure from C# Lab 3: Invaders — The InvadersModel methods<br><strong>Hình 17.10</strong> Hình từ C# Lab 3: Invaders — Các phương thức InvadersModel</figcaption>
</figure>

<Parallel>
<template #en>

- The StartGame() method starts the game playing. invaders collection and shots from the \_playerShots and \_invaderShots collections (but 1

This method sets the GameOver property to false. Then it clears any invaders from the \_ before it does, it fires a ShipChanged or ShotMoved event for each of them). Then it clears the stars (firing the StarChanged event for each star) and creates new stars. Finally, it creates a new Player object (firing a ShipChanged event), sets Lives to 2, Wave to 0, and adds the first wave.

- The FireShot() method makes the player fire a shot. 2

</template>
<template #vi>

- StartGame() bắt đầu chơi. invaders collection và shots từ _playerShots, _invaderShots (trước khi xóa bắn ShipChanged/ShotMoved từng cái). 1 / Xóa GameOver=false, xóa _ 

xóa sao (bắn StarChanged từng cái), tạo sao mới, tạo Player (bắn ShipChanged), Lives=2, Wave=0, thêm đợt đầu.

- FireShot() người chơi bắn. 2

</template>
</Parallel>

<Parallel>
<template #en>

This method checks the number of player shots on screen to make sure there aren't too many, then it adds a new Shot to the \_playerShots collection and fires the ShotMoved event.

- The MovePlayer() method moves the player. 3

If the player has already died, this does nothing; otherwise, it calls the Player object's Move() method and then fires the ShipChanged event to let the ViewModel know the ship moved.

- The Twinkle() method twinkles the stars. This method flips a coin and either adds or removes a star, firing the StarChanged event. There 4

are always fewer than 50% more and greater than 15% fewer than the initial number of stars.

</template>
<template #vi>

Kiểm tra số đạn trên màn không quá nhiều, thêm Shot vào _playerShots, bắn ShotMoved.

- MovePlayer() di chuyển người chơi. 3 / Nếu chết thì thôi; ngược lại gọi Move() rồi bắn ShipChanged.

- Twinkle() nhấp nháy sao. Tung đồng xu thêm/bớt sao, bắn StarChanged. Sao luôn &lt;50% hơn và &gt;15% ít hơn số ban đầu. 4

</template>
</Parallel>

<h2><span class="hh-en">The Update() method makes the game go. 5</span> <span class="hh-vi">Update() làm game chạy. 5</span></h2>

<Parallel>
<template #en>

The ViewModel uses a timer to call the Update() method many times a second as long as the game isn't over-this is what keeps advancing the gameplay. First it checks to see if the game is paused. If it isn't, here's what it does (it always twinkles the stars, whether or not the game is paused):

- ≥ ≥ If there are no more invaders, it creates the next wave.
- ≥ ≥ If the player hasn't died, it moves each invader (more about this on the next page).
- ≥ ≥ Then every shot needs to be updated (unless the player is dead). The game needs to loop through both shot collections, calling each shot's Move() method. If any shot went off the edge of the play area, it's removed from the collection and a ShotMoved event is fired.

</template>
<template #vi>

ViewModel dùng timer gọi Update() nhiều lần/giây khi chưa kết thúc. Đầu kiểm tra tạm dừng. Nếu không (sao vẫn nhấp dù tạm dừng):

- ≥ ≥ Hết địch thì tạo đợt sau.
- ≥ ≥ Người chơi chưa chết thì di chuyển từng con.
- ≥ ≥ Cập nhật mọi viên đạn (nếu người chơi chưa chết): duyệt hai tập, gọi Move(), viên ra ngoài khu chơi thì xóa, bắn ShotMoved.

</template>
</Parallel>

<Parallel>
<template #en>

- ≥ ≥ The invaders return fire (more about this on the next page too).
- ≥ ≥ Finally, it checks for collisions: first for any shot that overlaps an invader (and removing both from their collections), and then to see if the player's been shot. This is where that Rect property on the Ship base class will come in very handy-you can use the method that checks for overlapping Rects from Chapter 16 to detect the collisions (more on the next page).

Here's a tip: If you try to remove an object from a collection while you're enumerating though it using foreach, it'll throw an exception. But you can use the LINQ ToList() extension method to make a copy of the collection first and loop through that instead.

you are here 4 815

</template>
<template #vi>

- ≥ ≥ Kẻ thù bắn trả. / - ≥ ≥ Kiểm tra va chạm: đạn trúng địch (xóa cả hai), rồi người chơi trúng đạn. Thuộc tính Rect của Ship rất hữu ích — dùng phương thức kiểm Rect chồng Chương 16.

Mẹo: xóa phần tử khỏi tập trong foreach ném lỗi. Dùng LINQ ToList() chép bản sao rồi duyệt.

you are here 4 815

</template>
</Parallel>

<h2><span class="hh-en">Filling out the InvadersModel class</span> <span class="hh-vi">Hoàn thiện InvadersModel</span></h2>

<Parallel>
<template #en>

The problem with class diagrams is that they usually leave out any nonpublic properties and methods. So even after you've got the methods from the previous page done, you've still got a lot of work to do. Here are some things to think about:

</template>
<template #vi>

Vấn đề sơ đồ lớp thường bỏ thuộc tính, phương thức nonpublic. Nên làm xong mấy phương thức trước vẫn còn nhiều việc:

</template>
</Parallel>

<h2><span class="hh-en">The game play happens on a 400x300 battlefield</span> <span class="hh-vi">Trận đấu diễn ra trên chiến trường 400x300</span></h2>

<Parallel>
<template #en>

The first line in the InvadersModel class creates a public Size field called PlayAreaSize. It's static and read-only, which means it can't change throughout the life of the InvadersModel. This defines the boundaries of the play area for all of the Model objects: the shots can use it to determine when they've reached the top or the bottom of the play area, and the invader and player ships can use it to determine when they've hit the sides. The objects in the View will typically move around a Canvas that's larger than 400×300, so part of the ViewModel's job will be to scale all of the coordinates up so that they're moved to the right place.

</template>
<template #vi>

Dòng đầu InvadersModel tạo trường Size public PlayAreaSize, static readonly, không đổi suốt vòng đời. Định ranh giới cho mọi đối tượng Model: đạn biết tới đỉnh/đáy, tàu biết chạm hai bên. Đối tượng View thường nằm trên Canvas lớn hơn 400×300, nên ViewModel scale tọa độ cho đúng.

</template>
</Parallel>

<h2><span class="hh-en">Build a NextWave() method</span> <span class="hh-vi">Xây NextWave()</span></h2>

<Parallel>
<template #en>

A simple method to create the next wave of invaders will come in handy. It should increment the Wave property, clear the private \_invaders collection, and then create all of the Invader objects, giving each of them a Location field with the correct coordinates. Try spacing them out so that they're spaced 1.4 invader lengths apart horizontally, and 1.4 invader heights vertically.

</template>
<template #vi>

Phương thức tạo đợt sau: tăng Wave, xóa _invaders, tạo Invader với tọa độ đúng. Cách đều ngang 1,4 chiều dài invader, dọc 1,4 chiều cao.

</template>
</Parallel>

<h2><span class="hh-en">A few other ideas for private methods</span> <span class="hh-vi">Vài ý tưởng phương thức private</span></h2>

<figure id="fig-17-011" data-figs="17.11">
  <img src="/figs-vi/ch17/fig-17-011.jpg" alt="Fig. 17.11" />
  <figcaption><strong>Fig. 17.11</strong> Figure from C# Lab 3: Invaders — A few other ideas for private methods<br><strong>Hình 17.11</strong> Hình từ C# Lab 3: Invaders — Vài ý tưởng phương thức private</figcaption>
</figure>

<Parallel>
<template #en>

Here are a few of the private method ideas you might play with, to see if these would also help the design of your Game class:

The next page may seem a bit complex when you first read it, but each LINQ query is just a couple of lines of code. Here's a hint: don't overcomplicate it!

It's the ViewModel's job to translate the Model's coordinates on a 400x300 play area to whatever size the Canvas happens to be on the page.

Here's an example of a private method that will really help out your ViewModel.

- ≥ ≥ A method to see if the player's been hit (CheckForPlayerCollisions())
- ≥ ≥ A method to see if any invaders have been hit (CheckForInvaderCollisions())
- ≥ ≥ A method to move all the invaders (MoveInvaders())

- ≥ ≥ A method allowing invaders to return fire (ReturnFire())

</template>
<template #vi>

Vài ý phương thức private cho Game:

Trang sau thoạt nhìn phức tạp nhưng mỗi LINQ chỉ vài dòng. Đừng làm quá phức tạp! / ViewModel chuyển tọa độ 400×300 sang kích Canvas thực. / Ví dụ private hữu ích:

- ≥ ≥ CheckForPlayerCollisions()
- ≥ ≥ CheckForInvaderCollisions()
- ≥ ≥ MoveInvaders()

- ≥ ≥ ReturnFire()

</template>
</Parallel>

<figure id="fig-17-012" data-figs="17.12">
  <img src="/figs-vi/ch17/fig-17-012.jpg" alt="Fig. 17.12" />
  <figcaption><strong>Fig. 17.12</strong> Figure from C# Lab 3: Invaders — A few other ideas for private methods<br><strong>Hình 17.12</strong> Hình từ C# Lab 3: Invaders — Vài ý tưởng phương thức private</figcaption>
</figure>

<Parallel>
<template #en>

It's possible to show protected and private properties and methods in a class diagram, but you'll rarely see that put into practice. Why do you think that is?

816 Head First Lab #1 The invaders move individually from side to side. When they get to the edge of the battlefield, they move down. A method to move all invaders calls each invader's Move() method. It can use the \_lastUpdated field to speed up the invaders by reducing the time between marches as the number of invaders left in the formation shrinks.

</template>
<template #vi>

Có thể hiện protected, private trong sơ đồ lớp nhưng hiếm. Tại sao? / 816 Head First Lab #1 Kẻ thù đi từng con. Tới mép thì xuống. MoveInvaders() gọi Move() từng con, dùng _lastUpdated tăng tốc khi số địch ít dần.

</template>
</Parallel>

<h2><span class="hh-en">LINQ makes collision detection much easier</span> <span class="hh-vi">LINQ làm phát hiện va chạm dễ hơn nhiều</span></h2>

<Parallel>
<template #en>

You've got collections of invaders and shots, and you need to search through those collections to find certain invaders and shots. Any time you hear collections and search in the same sentence, you should think LINQ. Here's what you need to do:

</template>
<template #vi>

Có tập địch, đạn cần tìm. Nghe "tập + tìm" là nghĩ LINQ:

</template>
</Parallel>

<figure id="fig-17-013" data-figs="17.13">
  <img src="/figs-vi/ch17/fig-17-013.jpg" alt="Fig. 17.13" />
  <figcaption><strong>Fig. 17.13</strong> Figure from C# Lab 3: Invaders — LINQ makes collision detection much easier<br><strong>Hình 17.13</strong> Hình từ C# Lab 3: Invaders — LINQ làm phát hiện va chạm dễ hơn nhiều</figcaption>
</figure>

<h2><span class="hh-en">Figure out if the invaders' formation has reached the edge.</span> <span class="hh-vi">Xem đội hình đã chạm mép chưa.</span></h2>

<Parallel>
<template #en>

The invaders need to change direction if any one invader is within twice its horizontal move interval from the edge of the battlefield. When the invaders are marching to the right, once they reach the righthand side of the play area, the game needs to tell them to drop down and start marching to the left. And when the invaders are marching to the left, the game needs to check if they've reached the left edge. To make this happen, add a private MoveInvaders() method that gets called by Update().The first thing it should do is calculate the amount of time since the last movement using the \_lastUpdated field, and do nothing if not enough time has passed, check and update the private framesSkipped field. If the invaders are moving to the right, MoveInvaders() should use LINQ to search the \_invaders collection for any invader whose location's X value is within range of the righthand boundary. If it finds any, then it should tell the invaders to march downward and then set invaderDirection equal to Direction.Left; if not, it can tell each invader to march to the right. On the other hand, if the invaders are moving to the left, then it should do the opposite, using another LINQ query to see if the invaders are near the lefthand boundary, marching them down and changing direction if they are. It can use the \_justMovedDown field to keep track of when the formation just switched direction and marched down.

</template>
<template #vi>

Đổi hướng khi một con cách mép trong 2 lần bước ngang. Đang sang phải, chạm mép phải thì xuống sang trái; đang trái thì kiểm mép trái. Thêm MoveInvaders() private gọi bởi Update(): tính thời gian từ _lastUpdated, chưa đủ thì thôi, cập nhật framesSkipped. Sang phải thì LINQ tìm invader có X gần mép phải, có thì xuống + invaderDirection=Direction.Left, không thì đi phải; sang trái thì ngược lại. Dùng _justMovedDown biết vừa đổi hướng.

</template>
</Parallel>

<h2><span class="hh-en">Determine which invaders can return fire.</span> <span class="hh-vi">Chọn kẻ thù bắn trả.</span></h2>

<Parallel>
<template #en>

Add a private method called ReturnFire() that gets called by Update(). First, it should return if the invaders' shot list already has wave + 1 shots. It should also return if \_random.Next(10) &lt; 10 - Wave. (That makes the invaders fire at random, and not all the time.) If it gets past both tests, it can use LINQ to group the invaders by their Location.X and sort them descending. Once it's got those groups, it can choose a group at random, and use its Last() method to find the invader at the bottom of the column. All right, now you've got the shooter-you can add a shot to \_invaderShots list just below the middle of the invader (use the invader's Area to find the shot's location).

</template>
<template #vi>

Thêm ReturnFire() private gọi bởi Update(): trả nếu đạn địch đã có wave+1 viên, trả nếu _random.Next(10) < 10 - Wave (bắn ngẫu nhiên, không liên tục). Qua hai kiểm thì LINQ nhóm địch theo Location.X, xếp giảm, chọn ngẫu nhiên một nhóm, Last() lấy con cuối cột. Thêm đạn vào _invaderShots ngay dưới giữa con (dùng Area).

</template>
</Parallel>

<h2><span class="hh-en">Check for invader and player collisions.</span> <span class="hh-vi">Kiểm tra va chạm kẻ thù, người chơi.</span></h2>

<Parallel>
<template #en>

You'll want to create a method to check for collisions. There are three collisions to check for, and the method to find overlapping Rects from Chapter 16 will come in handy.

- ≥ ≥ Use LINQ to find any dead invaders by looping through the shots in the player's shot list and selecting any invader where Area contains the shot's location. Remove the invader and the shot.
- ≥ ≥ Add a query to figure out if any invaders reached the bottom of the battlefield-if so, end the game.
- ≥ ≥ You don't need LINQ to look for shots that collided with the player, just a loop and the player's Area property. (Remember, you can't modify a collection inside a foreach loop. If you do, you'll get an InvalidOperationException with a message that the collection was modified. You may need to create a temporary List of objects to remove, or use the ToList() extension method to copy it first.)

you are here 4 817

</template>
<template #vi>

Phương thức kiểm va chạm, ba loại, dùng tìm Rect chồng Chương 16:

- ≥ ≥ LINQ tìm địch chết: duyệt đạn player, chọn invader có Area chứa vị trí đạn. Xóa cả hai.
- ≥ ≥ Truy vấn địch chạm đáy → kết thúc.
- ≥ ≥ Đạn trúng player: vòng lặp + Area (không cần LINQ). Nhớ không sửa tập trong foreach; chép ToList() hay List tạm.

you are here 4 817

</template>
</Parallel>

<figure id="fig-17-014" data-figs="17.14">
  <img src="/figs-vi/ch17/fig-17-014.jpg" alt="Fig. 17.14" />
  <figcaption><strong>Fig. 17.14</strong> Figure from C# Lab 3: Invaders — Check for invader and player collisions.<br><strong>Hình 17.14</strong> Hình từ C# Lab 3: Invaders — Kiểm tra va chạm kẻ thù, người chơi.</figcaption>
</figure>

<h2><span class="hh-en">Build the Invaders page for the View</span> <span class="hh-vi">Xây trang Invaders cho View</span></h2>

<Parallel>
<template #en>

The main page for Invaders is a Basic Page that lives in the View folder. It has a ViewModel object as a static resource, which is used for the DataContext for all of the controls on the page.

</template>
<template #vi>

Trang chính Invaders là Basic Page trong View, có ViewModel làm static resource cho DataContext mọi điều khiển.

</template>
</Parallel>

<h2><span class="hh-en">All action is handled with binding.</span> <span class="hh-vi">Mọi hành động xử lý qua binding.</span></h2>

<Parallel>
<template #en>

The invaders, player ship, shots, stars, and even the simulated scan lines are all controls that are added to an ObservableCollection of controls in the ViewModel. You'll also need a TextBlock with the text "Game Over" with its Visibility bound to the GameOver property, and another with the text "Paused" bound to the Paused property.

</template>
<template #vi>

Địch, tàu, đạn, sao, vệt quét đều là điều khiển thêm vào ObservableCollection trong ViewModel. Cần TextBlock "Game Over" Visibility liên kết GameOver, "Paused" liên kết Paused.

</template>
</Parallel>

<figure id="fig-17-015" data-figs="17.15">
  <img src="/figs-vi/ch17/fig-17-015.jpg" alt="Fig. 17.15" />
  <figcaption><strong>Fig. 17.15</strong> Figure from C# Lab 3: Invaders — All action is handled with binding.<br><strong>Hình 17.15</strong> Hình từ C# Lab 3: Invaders — Mọi hành động xử lý qua binding.</figcaption>
</figure>

<figure id="fig-17-016" data-figs="17.16">
  <img src="/figs-vi/ch17/fig-17-016.jpg" alt="Fig. 17.16" />
  <figcaption><strong>Fig. 17.16</strong> Figure from C# Lab 3: Invaders — All action is handled with binding.<br><strong>Hình 17.16</strong> Hình từ C# Lab 3: Invaders — Mọi hành động xử lý qua binding.</figcaption>
</figure>

<h2><span class="hh-en">The play area is always resized to keep a 4:3 aspect ratio.</span> <span class="hh-vi">Khu chơi luôn đổi kích thước giữ tỷ lệ 4:3.</span></h2>

<Parallel>
<template #en>

The main play area is a Border with rounded corners that contains an ItemsControl with the ItemsPath bound to the Sprites property, and whose ItemsPanel is a Canvas with a black background. We'll give you code on the next page that updates its margins to make sure it always keeps a 4:3 aspect ratio-it will modify the Margin property of the Border to keep the Height 4/3 the size of the Width, even if the screen is rotated or resized.

</template>
<template #vi>

Khu chơi chính là Border bo góc chứa ItemsControl ItemsPath=Sprites, ItemsPanel Canvas nền đen. Trang sau cho code chỉnh Margin giữ tỷ lệ 4:3 (Height = 4/3 Width) dù xoay hay đổi kích thước.

</template>
</Parallel>

<h2><span class="hh-en">The score and extra lives are separate controls.</span> <span class="hh-vi">Điểm và mạng dự bị là điều khiển riêng.</span></h2>

<Parallel>
<template #en>

There's a StackPanel in the upperrighthand corner with a TextBlock bound to the Score property and a GridView bound to the Lives property. The GridView displays ships because its DataTemplate is an Image control, so the Lives property in the ViewModel needs to be a collection of objects-new object()-to make the GridView add or remove images.

</template>
<template #vi>

Góc trên phải StackPanel TextBlock liên kết Score, GridView liên kết Lives. GridView hiện tàu qua DataTemplate Image, nên Lives là tập đối tượng mới object() để thêm/bớt ảnh.

</template>
</Parallel>

<figure id="fig-17-017" data-figs="17.17">
  <img src="/figs-vi/ch17/fig-17-017.jpg" alt="Fig. 17.17" />
  <figcaption><strong>Fig. 17.17</strong> Figure from C# Lab 3: Invaders — The score and extra lives are separate controls.<br><strong>Hình 17.17</strong> Hình từ C# Lab 3: Invaders — Điểm và mạng dự bị là điều khiển riêng.</figcaption>
</figure>

<figure id="fig-17-018" data-figs="17.18">
  <img src="/figs-vi/ch17/fig-17-018.jpg" alt="Fig. 17.18" />
  <figcaption><strong>Fig. 17.18</strong> Figure from C# Lab 3: Invaders — The score and extra lives are separate controls.<br><strong>Hình 17.18</strong> Hình từ C# Lab 3: Invaders — Điểm và mạng dự bị là điều khiển riêng.</figcaption>
</figure>

<Parallel>
<template #en>

818 Head First Lab #1

</template>
<template #vi>

818 Head First Lab #1

</template>
</Parallel>

<h2><span class="hh-en">Maintain the play area's aspect ratio</span> <span class="hh-vi">Giữ tỷ lệ khu chơi</span></h2>

<Parallel>
<template #en>

The code-behind for the main page needs to do two things. It has to handle events when the page resizes to maintain the play area's 4:3 aspect ratio, and it needs to handle both keyboard and swipe input. If the player is using a tablet, rotating it will change the play area size. So you'll need to handle a few events in your page root's XAML code:

You'll need these Manipulation and Tapped events to handle input, which

</template>
<template #vi>

Code-behind trang chính hai việc: giữ tỷ lệ 4:3 khi đổi kích, xử lý bàn phím lẫn vuốt. Xoay máy tính bảng đổi kích. Xử lý vài sự kiện ở gốc XAML: / Cần Manipulation, Tapped để nhận input,

</template>
</Parallel>

<figure id="fig-17-019" data-figs="17.19">
  <img src="/figs-vi/ch17/fig-17-019.jpg" alt="Fig. 17.19" />
  <figcaption><strong>Fig. 17.19</strong> Figure from C# Lab 3: Invaders — Maintain the play area's aspect ratio<br><strong>Hình 17.19</strong> Hình từ C# Lab 3: Invaders — Giữ tỷ lệ khu chơi</figcaption>
</figure>

<figure id="fig-17-020" data-figs="17.20">
  <img src="/figs-vi/ch17/fig-17-020.jpg" alt="Fig. 17.20" />
  <figcaption><strong>Fig. 17.20</strong> Figure from C# Lab 3: Invaders — Maintain the play area's aspect ratio<br><strong>Hình 17.20</strong> Hình từ C# Lab 3: Invaders — Giữ tỷ lệ khu chơi</figcaption>
</figure>

```
<common:LayoutAwarePage x:Name="pageRoot" ... xmlns:viewmodel="using:(the namespace you used).ViewModel" SizeChanged="pageRoot_SizeChanged" ManipulationMode="TranslateX" ManipulationDelta="pageRoot_ManipulationDelta" ManipulationCompleted="pageRoot_ManipulationCompleted" Tapped="pageRoot_Tapped" > <Border x:Name="playArea" BorderBrush="Blue" BorderThickness="2" CornerRadius="10" Background="Black" Margin="5" Grid.Row="1" Loaded="playArea_Loaded"> <ItemsControl ... and in the Border around the play area: we'll get to on the next page.
```

<Parallel>
<template #en>

Here's the code-behind that keeps the play area's 4:3 aspect ratio by adding either left and right margins or top and bottom margins.

</template>
<template #vi>

Code-behind giữ 4:3 bằng thêm lề trái/phải hoặc trên/dưới.

</template>
</Parallel>

```
private void playArea_Loaded(object sender, RoutedEventArgs e) { UpdatePlayAreaSize(playArea.RenderSize); } private void pageRoot_SizeChanged(object sender, SizeChangedEventArgs e) { UpdatePlayAreaSize(new Size(e.NewSize.Width, e.NewSize.Height - 160)); } private void UpdatePlayAreaSize(Size newPlayAreaSize) { double targetWidth; double targetHeight; if (newPlayAreaSize.Width > newPlayAreaSize.Height) { targetWidth = newPlayAreaSize.Height * 4 / 3; targetHeight = newPlayAreaSize.Height; double leftRightMargin = (newPlayAreaSize.Width - targetWidth) / 2; playArea.Margin = new Thickness(leftRightMargin, 0, leftRightMargin, 0); } else { targetHeight = newPlayAreaSize.Width * 3 / 4; targetWidth = newPlayAreaSize.Width; double topBottomMargin = (newPlayAreaSize.Height - targetHeight) / 2; playArea.Margin = new Thickness(0, topBottomMargin, 0, topBottomMargin); } playArea.Width = targetWidth; playArea.Height = targetHeight; viewModel.PlayAreaSize = playArea.RenderSize; } The UpdatePlayAreaSize() method calculates the new height and width, changes the controls, and then updates the ViewModel's PlayAreaSize property.
```

<Parallel>
<template #en>

you are here 4 819

</template>
<template #vi>

you are here 4 819

</template>
</Parallel>

<h2><span class="hh-en">Respond to swipe and keyboard input</span> <span class="hh-vi">Phản ứng vuốt và bàn phím</span></h2>

<Parallel>
<template #en>

Your game will need to be able to respond to the user pressing keys and swiping a touchscreen to control the player ship. And since this is an MVVM app, there's an important separation of concerns. It's the page's job to keep track of the keypresses, swipes, and taps, and let the ViewModel know when they happen. It's the ViewModel's job to interpret them as game actions and call the appropriate methods on the Model.

</template>
<template #vi>

Game phản ứng phím và vuốt điều khiển tàu. Vì MVVM, tách biệt: trang lo theo dõi phím, vuốt, chạm báo ViewModel; ViewModel dịch thành hành động gọi phương thức Model.

</template>
</Parallel>

<h2><span class="hh-en">Keyboard event handlers are added in code-behind</span> <span class="hh-vi">Handler bàn phím thêm trong code-behind</span></h2>

<Parallel>
<template #en>

Override the OnNavigatedTo() and OnNavigatedFrom() methods (like you did in Chapter 14) to add and remove event handlers for the KeyUp and KeyDown events, calling methods on the ViewModel to interpret the keystrokes.

</template>
<template #vi>

Ghi đè OnNavigatedTo(), OnNavigatedFrom() (như Chương 14) thêm/bớt handler KeyUp, KeyDown gọi ViewModel dịch phím.

</template>
</Parallel>

```
protected override void OnNavigatedTo(NavigationEventArgs e) { Window.Current.CoreWindow.KeyDown += KeyDownHandler; Window.Current.CoreWindow.KeyUp += KeyUpHandler; base.OnNavigatedTo(e); } protected override void OnNavigatedFrom(NavigationEventArgs e) { Window.Current.CoreWindow.KeyDown -= KeyDownHandler; Window.Current.CoreWindow.KeyUp -= KeyUpHandler; base.OnNavigatedFrom(e); } private void KeyDownHandler(object sender, KeyEventArgs e) { viewModel.KeyDown(e.VirtualKey); } private void KeyUpHandler(object sender, KeyEventArgs e) { viewModel.KeyUp(e.VirtualKey); } Window.Current.CoreWindow gives you a reference to a CoreWindow object that has events for basic UI behaviors like keypresses. This makes sure your keypresses are always handled by the event handler.
```

<h2><span class="hh-en">Add page root event handlers for swipes and taps</span> <span class="hh-vi">Thêm handler vuốt, chạm ở gốc trang</span></h2>

<Parallel>
<template #en>

You'll need to handle left and right swipes to move the player ship, and taps to fire. The event handlers were hooked up in the XAML on the previous page, so now you just need to add the event handlers.

</template>
<template #vi>

Xử lý vuốt trái/phải di chuyển, chạm để bắn. Handler đã nối trong XAML, giờ thêm code.

</template>
</Parallel>

```
private void pageRoot_ManipulationDelta(object sender, ManipulationDeltaRoutedEventArgs e) { if (e.Delta.Translation.X < -1) viewModel.LeftGestureStarted(); else if (e.Delta.Translation.X > 1) viewModel.RightGestureStarted(); } private void pageRoot_ManipulationCompleted(object sender, ManipulationCompletedRoutedEventArgs e) { viewModel.LeftGestureCompleted(); viewModel.RightGestureCompleted(); } private void pageRoot_Tapped(object sender, TappedRoutedEventArgs e) { viewModel.Tapped(); } The ManipulationDelta event constantly fires during a swipe as the user's finger moves, and the e.Delta.Translation tells you how far the user moved since the last firing. The ManipulationCompleted event fires when the user's finger is lifted. The ViewModel will decide how
```

<Parallel>
<template #en>

820 Head First Lab #1 to deal with these events.

</template>
<template #vi>

820 Head First Lab #1 để xử lý mấy sự kiện.

</template>
</Parallel>

<h2><span class="hh-en">An AnimatedImage control displays the ships</span> <span class="hh-vi">AnimatedImage hiển thị tàu</span></h2>

<Parallel>
<template #en>

You can use the same AnimatedImage control that you used in Chapter 16 to display both the invader and player ships. The player ship only has a single, nonanimated image, so you can pass it an image list with one image (this gives you options to animate it later if you want).

When the invader ships are hit, they should fade out rather than disappearing entirely. And anyone who's played 80s arcade games knows that when the player ship is hit, it should flash for 2.5 seconds before the game resumes. So you'll need to add these methods to the AnimatedImage control's code-behind:

</template>
<template #vi>

Dùng AnimatedImage Chương 16 cho tàu địch lẫn người chơi. Tàu người chơi chỉ một ảnh tĩnh, truyền danh sách một ảnh (tiện hoạt ảnh sau).

Địch trúng thì mờ dần thay vì biến mất; tàu người chơi trúng thì nhấp nháy 2,5 giây trước khi tiếp tục. Thêm vào code-behind AnimatedImage:

</template>
</Parallel>

```
public void InvaderShot() { invaderShotStoryboard.Begin(); } public void StartFlashing() { flashStoryboard.Begin(); } public void StopFlashing() { flashStoryboard.Stop(); }
```

<figure id="fig-17-021" data-figs="17.21">
  <img src="/figs-vi/ch17/fig-17-021.jpg" alt="Fig. 17.21" />
  <figcaption><strong>Fig. 17.21</strong> Figure from C# Lab 3: Invaders — An AnimatedImage control displays the ships<br><strong>Hình 17.21</strong> Hình từ C# Lab 3: Invaders — AnimatedImage hiển thị tàu</figcaption>
</figure>

<Parallel>
<template #en>

And you'll need to add the appropriate storyboards as well. The invaderShotStoryboard is a DoubleAnimation that fades the Opacity property from 1 to 0. flashStoryboard is a key frame animation that toggles Visibility to make the control disappear and reappear.

</template>
<template #vi>

Thêm storyboard: invaderShotStoryboard DoubleAnimation mờ Opacity 1→0, flashStoryboard key frame đổi Visibility ẩn/hiện.

</template>
</Parallel>

<h2><span class="hh-en">Add a control for the big stars</span> <span class="hh-vi">Thêm điều khiển sao lớn</span></h2>

<Parallel>
<template #en>

The starry background has three types of stars: circles, rectangles, and big stars. The big stars are still pretty small-just 10 pixels by 10 pixels. So you'll need to create a user control that has a Polygon. The stars can be different colors, so your control will need a public method to change the color of the Polygon:

</template>
<template #vi>

Nền sao ba loại: tròn, chữ nhật, sao lớn (10×10). Tạo user control có Polygon, cần phương thức public đổi màu:

</template>
</Parallel>

```
public void SetFill(SolidColorBrush solidColorBrush) { polygon.Fill = solidColorBrush; }
```

<figure id="fig-17-022" data-figs="17.22">
  <img src="/figs-vi/ch17/fig-17-022.jpg" alt="Fig. 17.22" />
  <figcaption><strong>Fig. 17.22</strong> Figure from C# Lab 3: Invaders — Add a control for the big stars<br><strong>Hình 17.22</strong> Hình từ C# Lab 3: Invaders — Thêm điều khiển sao lớn</figcaption>
</figure>

<h2><span class="hh-en">A static InvadersHelper class helps the ViewModel</span> <span class="hh-vi">Lớp static InvadersHelper hỗ trợ ViewModel</span></h2>

<Parallel>
<template #en>

The ViewModel could use a helper class with factory methods for the invader, player ship, shot, and star controls. The StarControlFactory() method should pick a random number and return either a rectangle, ellipse, or big star. You can also add a private method to return a color at random (return Colors.LightBlue;) so StarControlFactory() can return different stars with different colors.

You'll also need a ScanLineFactory() method to create the simulated scan lines. Each scan line is a rectangle with Fill set to new SolidColorBrush(Colors.White), Height set to 2, and Opacity set to .1.

All of the factory methods should take a double scale parameter, which we'll talk about with the ViewModel.

you are here 4 821

</template>
<template #vi>

ViewModel dùng lớp helper factory cho điều khiển địch, tàu, đạn, sao. StarControlFactory() chọn ngẫu nhiên tròn/vuông/sao lớn, thêm phương thức private màu ngẫu nhiên (Colors.LightBlue) cho đa dạng.

ScanLineFactory() tạo vệt quét: Rectangle Fill SolidColorBrush(Colors.White), Height 2, Opacity .1.

Mọi factory nhận double scale (sẽ nói với ViewModel).

you are here 4 821

</template>
</Parallel>

<figure id="fig-17-023" data-figs="17.23">
  <img src="/figs-vi/ch17/fig-17-023.jpg" alt="Fig. 17.23" />
  <figcaption><strong>Fig. 17.23</strong> Figure from C# Lab 3: Invaders — A static InvadersHelper class helps the ViewModel<br><strong>Hình 17.23</strong> Hình từ C# Lab 3: Invaders — Lớp static InvadersHelper hỗ trợ ViewModel</figcaption>
</figure>

<h2><span class="hh-en">Use the Settings charm to open an About pop up</span> <span class="hh-vi">Dùng Settings charm mở Popup About</span></h2>

<Parallel>
<template #en>

In Chapter 15 you learned how to add a callback for the About command in the Settings charm. Your job is to figure out how to add a Popup control to your page. Here's the codebehind to hook it up to the Settings charm-it's also got the event handler for the game's Start button that you'll need to add:

</template>
<template #vi>

Chương 15 học thêm callback cho About trong Settings charm. Việc thêm Popup vào trang, code-behind nối Settings kèm handler nút Start:

</template>
</Parallel>

```
public InvadersPage() { this.InitializeComponent(); SettingsPane.GetForCurrentView().CommandsRequested += InvadersPage_CommandsRequested; } void InvadersPage_CommandsRequested(SettingsPane sender, SettingsPaneCommandsRequestedEventArgs args) { UICommandInvokedHandler invokedHandler = new UICommandInvokedHandler(AboutInvokedHandler); SettingsCommand aboutCommand = new SettingsCommand( "About", "About Invaders", invokedHandler); args.Request.ApplicationCommands.Add(aboutCommand); } private void AboutInvokedHandler(IUICommand command) { viewModel.Paused = true; aboutPopup.IsOpen = true; } private void ClosePopup(object sender, RoutedEventArgs e) { aboutPopup.IsOpen = false; viewModel.Paused = false; } aboutPopup.IsOpen = false; viewModel.StartGame();
```

<figure id="fig-17-024" data-figs="17.24">
  <img src="/figs-vi/ch17/fig-17-024.jpg" alt="Fig. 17.24" />
  <figcaption><strong>Fig. 17.24</strong> Figure from C# Lab 3: Invaders — Use the Settings charm to open an About pop up<br><strong>Hình 17.24</strong> Hình từ C# Lab 3: Invaders — Dùng Settings charm mở Popup About</figcaption>
</figure>

<figure id="fig-17-025" data-figs="17.25">
  <img src="/figs-vi/ch17/fig-17-025.jpg" alt="Fig. 17.25" />
  <figcaption><strong>Fig. 17.25</strong> Figure from C# Lab 3: Invaders — Use the Settings charm to open an About pop up<br><strong>Hình 17.25</strong> Hình từ C# Lab 3: Invaders — Dùng Settings charm mở Popup About</figcaption>
</figure>

```
private void StartButtonClick(object sender, RoutedEventArgs e) { } <Popup x:Name="aboutPopup" Grid.RowSpan="2" VerticalAlignment="Stretch" HorizontalAlignment="Right" Width="400" IsOpen="False"> <StackPanel Background="Blue" VerticalAlignment="Stretch" HorizontalAlignment="Stretch" Width="360" Margin="20"> Here's a XAML code snippet to get you started: Here's the pop up that we came up with-you use a StackPanel or Grid to put whatever controls you want inside of it. The arrow close button is hooked up to the ClosePopup event handler.
```

<Parallel>
<template #en>

One more thing: it will look nicer if the pop up transitions smoothly out when it's opened. See if you can figure out how to use the Transitions collection in the Properties window to add an EntranceThemeTransition.

822 Head First Lab #1

</template>
<template #vi>

Một điều nữa: đẹp hơn nếu popup trượt mượt khi mở. Thử dùng Transitions trong Properties thêm EntranceThemeTransition. / 822 Head First Lab #1

</template>
</Parallel>

<figure id="fig-17-026" data-figs="17.26">
  <img src="/figs-vi/ch17/fig-17-026.jpg" alt="Fig. 17.26" />
  <figcaption><strong>Fig. 17.26</strong> Figure from C# Lab 3: Invaders — Use the Settings charm to open an About pop up<br><strong>Hình 17.26</strong> Hình từ C# Lab 3: Invaders — Dùng Settings charm mở Popup About</figcaption>
</figure>

<h2><span class="hh-en">Build the ViewModel</span> <span class="hh-vi">Xây ViewModel</span></h2>

<Parallel>
<template #en>

The ViewModel has two classes in it. InvadersViewModel is the main ViewModel object, and BooleanVisibilityConverter is the same as the one you used in Chapter 16-you can use it to bind the "Game Over" and "Paused" TextBlock controls' Visible properties to the GameOver and Paused properties on the ViewModel. So the rest of this lab is all about building out the ViewModel.

Here's the top of the InvadersViewModel class, to get you started:

</template>
<template #vi>

ViewModel có hai lớp: InvadersViewModel chính, BooleanVisibilityConverter y Chương 16 liên kết Visibility của "Game Over", "Paused" với GameOver, Paused. Còn lại xây ViewModel.

Đầu InvadersViewModel:

</template>
</Parallel>

```
using View; using Model; using System.ComponentModel; using System.Collections.ObjectModel; using System.Collections.Specialized; using Windows.Foundation; using DispatcherTimer = Windows.UI.Xaml.DispatcherTimer; using FrameworkElement = Windows.UI.Xaml.FrameworkElement; class InvadersViewModel : INotifyPropertyChanged { private readonly ObservableCollection<FrameworkElement> _sprites = new ObservableCollection<FrameworkElement>(); public INotifyCollectionChanged Sprites { get { return _sprites; } } public bool GameOver { get { return _model.GameOver; } } private readonly ObservableCollection<object> _lives = new ObservableCollection<object>(); public INotifyCollectionChanged Lives { get { return _lives; } } public bool Paused { get; set; } private bool _lastPaused = true; public static double Scale { get; private set; } public int Score { get; private set; } public Size PlayAreaSize { set { Scale = value.Width / 405; _model.UpdateAllShipsAndStars(); RecreateScanLines(); } } private readonly InvadersModel _model = new InvadersModel(); private readonly DispatcherTimer _timer = new DispatcherTimer(); private FrameworkElement _playerControl = null; private bool _playerFlashing = false; private readonly Dictionary<Invader, FrameworkElement> _invaders = new Dictionary<Invader, FrameworkElement>(); private readonly Dictionary<FrameworkElement, DateTime> _shotInvaders = new Dictionary<FrameworkElement, DateTime>(); private readonly Dictionary<Shot, FrameworkElement> _shots = new Dictionary<Shot, FrameworkElement>(); private readonly Dictionary<Point, FrameworkElement> _stars = new Dictionary<Point, FrameworkElement>(); private readonly List<FrameworkElement> _scanLines = new List<FrameworkElement>(); The Scale property is a multiplier that, when multiplied with any X, Y, Width, and Height value, translates that value from the 400×300 model coordinates to the correct coordinate Canvas control in the play area. The PlayAreaSize field only has a set accessor, and it's updated by the View whenever the play area size changes. When the PlayAreaSize property is set, the set accessor calculates a new Scale multiplier, then tells the model to fire events to update all of its ships and stars. It also recreates the scan lines. Chapter 16 to manage the sprites for the "Bees on a Starry Night" project: creating a private, read-only ObservableCollection field of controls, and only exposing an INotifyCollectionChanged property to encapsulate it from the View.
```

<figure id="fig-17-027" data-figs="17.27">
  <img src="/figs-vi/ch17/fig-17-027.jpg" alt="Fig. 17.27" />
  <figcaption><strong>Fig. 17.27</strong> Figure from C# Lab 3: Invaders — Build the ViewModel<br><strong>Hình 17.27</strong> Hình từ C# Lab 3: Invaders — Xây ViewModel</figcaption>
</figure>

<Parallel>
<template #en>

This is the same pattern you used in you are here 4 823

</template>
<template #vi>

Cùng mẫu bạn dùng you are here 4 823

</template>
</Parallel>

<h2><span class="hh-en">Handling user input</span> <span class="hh-vi">Xử lý đầu vào người dùng</span></h2>

<Parallel>
<template #en>

You already saw how the main page in the View calls methods in the ViewModel to handle keypresses, swipes, and taps. Here are the methods that it calls. The user needs to be able to use the keyboard or touch screen interchangeably. To accomplish this, both the tap and spacebar cause the ViewModel to call the Model's FireShot() method. Moving the player's ship left and right is a little more complex: both keypresses and swipes update DateTime? fields that contain the date of the most recent keypress or swipe, or are null if there is no current keypress or swipe.

Did you notice how all of the methods on this page have the internal access modifier? That's because we added these methods by first adding the code from a few pages earlier, and then using the Generate Method Stub feature of the IDE to create the method declarations. The internal modifier means the method is publicly accessible from inside this assembly, but appears as private to other assemblies. You can learn more about assemblies in leftover #3 in the appendix. The ViewModel uses Nullable&lt;DateTime&gt; fields to keep track of the most recent left or right

</template>
<template #vi>

Trang View gọi phương thức ViewModel xử lý phím, vuốt, chạm. Người dùng dùng bàn phím hay cảm ứng đều được: chạm và spacebar đều gọi FireShot(). Trái/phải phức tạp hơn: phím và vuốt cập nhật DateTime? lưu lần gần nhất, null nếu không.

Chú ý mọi phương thức ở đây internal: thêm code trước rồi dùng Generate Method Stub, internal truy cập được trong assembly, private với assembly khác. Xem leftover #3. ViewModel dùng Nullable&lt;DateTime&gt; giữ lần trái/phải

</template>
</Parallel>

```
private DateTime? _leftAction = null; private DateTime? _rightAction = null; internal void KeyDown(Windows.System.VirtualKey virtualKey) { if (virtualKey == Windows.System.VirtualKey.Space) _model.FireShot(); if (virtualKey == Windows.System.VirtualKey.Left) _leftAction = DateTime.Now; if (virtualKey == Windows.System.VirtualKey.Right) _rightAction = DateTime.Now; } internal void KeyUp(Windows.System.VirtualKey virtualKey) { if (virtualKey == Windows.System.VirtualKey.Left) _leftAction = null; if (virtualKey == Windows.System.VirtualKey.Right) _rightAction = null; } internal void LeftGestureStarted() { _leftAction = DateTime.Now; } internal void LeftGestureCompleted() { _leftAction = null; } internal void RightGestureStarted() { _rightAction = DateTime.Now; } internal void RightGestureCompleted() { _rightAction = null; } internal void Tapped() { _model.FireShot(); } If the player hit the left or right key, it sets the appropriate field to null. action triggered by a keypress or a gesture. This lets the ViewModel's timer event handler figure out if it should move the player ship by checking the _leftAction and _rightAction fields. The View calls these methods in its event handlers for the user swipe and tap gestures. When the user swipes left or right it updates the _leftAction or _rightAction field, and if the user taps it fires a shot. The View calls the KeyDown method from the page's key event handler, passing it in the key that was pressed. If the user hit the spacebar the ViewModel tells the Model to fire a shot. If the player pressed the left or right arrow, the _leftAction or _rightAction field gets upated. The page's Tapped will fire when the player clicks the start button, so the game will start with the player firing a shot. Can you figure out how to modify Tapped() to avoid this?
```

<Parallel>
<template #en>

824 Head First Lab #1

</template>
<template #vi>

824 Head First Lab #1

</template>
</Parallel>

<h2><span class="hh-en">Build the InvadersViewModel methods</span> <span class="hh-vi">Xây phương thức InvadersViewModel</span></h2>

<Parallel>
<template #en>

We'll get you started with a constructor and two useful methods.

</template>
<template #vi>

Cho bạn hàm khởi tạo và hai phương thức hữu ích.

</template>
</Parallel>

<h2><span class="hh-en">The InvadersViewModel constructor hooks up the InvadersModel event handlers and ends the game.</span> <span class="hh-vi">Hàm khởi tạo nối handler InvadersModel và kết thúc game.</span></h2>

```
public InvadersViewModel() { Scale = 1; _model.ShipChanged += ModelShipChangedEventHandler; _model.ShotMoved += ModelShotMovedEventHandler; _model.StarChanged += ModelStarChangedEventHandler; _timer.Interval = TimeSpan.FromMilliseconds(100); _timer.Tick += TimerTickEventHandler; EndGame(); } Ticking every 100 milliseconds updates the View 10 times a second. That's not the same thing as a frame rate, because we're using animations to move sprites around. End the game so it loads
```

<Parallel>
<template #en>

with the Game Over screen.

</template>
<template #vi>

với màn Game Over.

</template>
</Parallel>

<h2><span class="hh-en">The StartGame() method clears the invaders and shots from the sprites collection, tells the model to start the game, and starts the timer.</span> <span class="hh-vi">StartGame() xóa địch, đạn khỏi sprites, bảo Model bắt đầu, khởi động timer.</span></h2>

```
public void StartGame(){ Paused = false; foreach (var invader in _invaders.Values) _sprites.Remove(invader); foreach (var shot in _shots.Values) _sprites.Remove(shot); _model.StartGame(); OnPropertyChanged("GameOver"); _timer.Start(); } When the Model starts the game, it updates its GameOver property, so the ViewModel fires a PropertyChanged event to update the View.
```

<h2><span class="hh-en">The RecreateScanLines() method adds simulated scan lines.</span> <span class="hh-vi">RecreateScanLines() thêm vệt quét giả lập.</span></h2>

```
private void RecreateScanLines(){ foreach (FrameworkElement scanLine in _scanLines) if (_sprites.Contains(scanLine)) _sprites.Remove(scanLine); _scanLines.Clear(); for (int y = 0; y < 300; y += 2) { FrameworkElement scanLine = InvadersHelper.ScanLineFactory(y, 400, Scale); _scanLines.Add(scanLine); _sprites.Add(scanLine); } } You'll need to build this factory method. The factory method uses this argument to scale the rectangles
```

<Parallel>
<template #en>

up to the proper size and location. you are here 4 825

When the Scale property is set to 1, the ViewModel will update the View with a 1-to-1 scale 400x300 battlefield-but the View will quickly update the ViewModel's PlayAreaSize, which updates the Scale property.

</template>
<template #vi>

đúng kích, vị trí. you are here 4 825 / Scale=1 thì ViewModel cập nhật View chiến trường 400×300 tỷ lệ 1:1, nhưng View nhanh chóng cập nhật PlayAreaSize → Scale.

</template>
</Parallel>

<figure id="fig-17-028" data-figs="17.28">
  <img src="/figs-vi/ch17/fig-17-028.jpg" alt="Fig. 17.28" />
  <figcaption><strong>Fig. 17.28</strong> Figure from C# Lab 3: Invaders — The RecreateScanLines() method adds simulated scan lines.<br><strong>Hình 17.28</strong> Hình từ C# Lab 3: Invaders — RecreateScanLines() thêm vệt quét giả lập.</figcaption>
</figure>

<h2><span class="hh-en">The View's updated when the timer ticks</span> <span class="hh-vi">View cập nhật mỗi nhịp timer</span></h2>

<Parallel>
<template #en>

When the InvadersModel fires a ShipChanged event, the ViewModel needs to figure out what kind of ship changed, and update its collections appropriately so that the View accurately reflects the current state of the Model. Here's how the ShipChanged event handler works:

</template>
<template #vi>

InvadersModel bắn ShipChanged, ViewModel xác định loại tàu đổi cập nhật tập cho đúng. Handler:

</template>
</Parallel>

```
void TimerTickEventHandler(object sender, object e) { if (_lastPaused != Paused) { Use the _lastPaused field to fire a PropertyChanged event any time the Paused property changes. } if (!Paused) { If both the _leftAction and _rightAction fields have a value, that means there are either two keys being mashed or a key and a swipe at the same time-use the one with the later time to choose a direction to move the player. If not, choose the one with a value and use that to pass to _model.MovePlayer(). } Tell the InvadersModel to update itself. Then check the Score property. If it doesn't match _model.Score, update it and fire a PropertyChanged event. Update the Lives so that it matches _model.Lives by either removing an object or adding a new object(). foreach (FrameworkElement control in _shotInvaders.Keys.ToList()) { Each key in the _shotInvaders Dictionary is an AnimatedImage control, and its value is the time that it died. It takes half a second for the invader fade-out animation to complete, so any invader who died more than half a second ago should be removed from both _sprites and _shotInvaders. } If the game is over, fire a PropertyChanged event and stop the timer. }
```

<Parallel>
<template #en>

826 Head First Lab #1

</template>
<template #vi>

826 Head First Lab #1

</template>
</Parallel>

<h2><span class="hh-en">The player's ship can move and die</span> <span class="hh-vi">Tàu người chơi đi và bị tiêu diệt</span></h2>

<Parallel>
<template #en>

When the InvadersModel fires a ShipChanged event, the ViewModel needs to figure out what kind of ship changed, and update its collections appropriately so that the View accurately reflects the current state of the Model. Here's how the ShipChanged event handler works:

</template>
<template #vi>

InvadersModel bắn ShipChanged, ViewModel xác định loại tàu đổi cập nhật tập. Handler:

</template>
</Parallel>

<figure id="fig-17-029" data-figs="17.29">
  <img src="/figs-vi/ch17/fig-17-029.jpg" alt="Fig. 17.29" />
  <figcaption><strong>Fig. 17.29</strong> Figure from C# Lab 3: Invaders — The player's ship can move and die<br><strong>Hình 17.29</strong> Hình từ C# Lab 3: Invaders — Tàu người chơi đi và bị tiêu diệt</figcaption>
</figure>

```
void ModelShipChangedEventHandler(object sender, ShipChangedEventArgs e) { if (!e.Killed) { if (e.ShipUpdated is Invader) { Invader invader = e.ShipUpdated as Invader; If the _invaders collection doesn't contain this invader, use the InvadersControlFactory() method to create a new control and add it to the collection, and to the sprites. Otherwise, move the invader control to its correct location and resize it-and don't forget to pass in the Scale value! Here's a helpful method that you might want to add to InvadersHelper: InvadersHelper.ResizeElement(invaderControl, invader.Size.Width * Scale, invader.Size.Height * Scale); } else if (e.ShipUpdated is Player) { If the _playerFlashing field is true, then the player ship is currently flashing because it previously died; stop it from flashing. Then check if _playerControl is null. If it is, use PlayerControlFactory() to create a player and add it to the sprites; otherwise, move and resize the player ship. } else { if (e.ShipUpdated is Invader) { If the invader isn't null, call its InvaderShot() method (you'll need to look up its control in the _invaders dictionary, then cast it to an AnimatedImage). Then add the invader to the _shotInvaders dictionary and remove it from _invaders. The _shotInvaders dictionary contains the time that each invader was shot. The ViewModel doesn't remove the invader's AnimatedImage control from the sprites until it's finished fading out. } else if (e.ShipUpdated is Player) { Cast _playerControl to the AnimatedImage, start it flashing, and set the _playerFlashing field to true. The flashing animation can keep going until the ViewModel gets another ShipChanged event from the Model, because that means gameplay has resumed. } } } You'll need to downcast e.ShipUpdated to the appropriate class, either Invader or PlayerShip.
```

<Parallel>
<template #en>

you are here 4 827

</template>
<template #vi>

you are here 4 827

</template>
</Parallel>

<h2><span class="hh-en">"Shots fired!"</span> <span class="hh-vi">"Đã bắn!"</span></h2>

<Parallel>
<template #en>

The InvadersViewModel's event handlers for the ShotMoved and StarChanged events are pretty similar.

</template>
<template #vi>

Handler ShotMoved, StarChanged của InvadersViewModel tương tự.

</template>
</Parallel>

<figure id="fig-17-030" data-figs="17.30">
  <img src="/figs-vi/ch17/fig-17-030.jpg" alt="Fig. 17.30" />
  <figcaption><strong>Fig. 17.30</strong> Figure from C# Lab 3: Invaders — "Shots fired!"<br><strong>Hình 17.30</strong> Hình từ C# Lab 3: Invaders — "Đã bắn!"</figcaption>
</figure>

<figure id="fig-17-031" data-figs="17.31">
  <img src="/figs-vi/ch17/fig-17-031.jpg" alt="Fig. 17.31" />
  <figcaption><strong>Fig. 17.31</strong> Figure from C# Lab 3: Invaders — "Shots fired!"<br><strong>Hình 17.31</strong> Hình từ C# Lab 3: Invaders — "Đã bắn!"</figcaption>
</figure>

```
± ± ± ± ± void ModelShotMovedEventHandler(object sender, ShotMovedEventArgs e) { if (!e.Disappeared) { If the shot is not a key in the _shots Dictionary, use its factory method to create a new shot control, then add it to _shots and _sprites. If it is in the _shots Dictionary, then it's already on screen, so look up its control and use the helper method to move it using its Location property. } else { The shot disappeared, so check _shots to see if it's there. If it is, remove its control from _sprites, and remove the Shot object from _shots. } } void ModelStarChangedEventHandler(object sender, StarChangedEventArgs e) { if (e.Disappeared && _stars.ContainsKey(e.Point)) { Look up the control in _stars and remove it from _sprites. } else { if (!_stars.ContainsKey(e.Point)) { Use the factory method to create a new control, add it to _stars (using the Point from the EventArgs as the key), and add it to the sprites. } else { Stars typically won't change locations, so this else clause probably won't get hit-but you can use it to add shooting stars if you want. Look up the star's control in _stars and use a helper method to move it to the new location. } } } The humans have built up their defenses! Let the epic battle for domination begin!
```

<Parallel>
<template #en>

828 Head First Lab #1

</template>
<template #vi>

828 Head First Lab #1

</template>
</Parallel>

<h2><span class="hh-en">And yet there's more to do…</span> <span class="hh-vi">Và còn nhiều việc…</span></h2>

<Parallel>
<template #en>

Think the game's looking pretty good? You can take it to the next level with a few more additions:

</template>
<template #vi>

Game ổn rồi? Nâng cấp thêm:

</template>
</Parallel>

<h2><span class="hh-en">Add sounds</span> <span class="hh-vi">Thêm âm thanh</span></h2>

<Parallel>
<template #en>

The MediaElement XAML tag lets you add sounds to your apps. Can you figure out how to use it to add sounds when the invaders march, the player fires shots, and ships are destroyed? This page will help: http://msdn.microsoft.com/en-us/library/windows/apps/xaml/hh465160.aspx

</template>
<template #vi>

Thẻ &lt;MediaElement&gt; thêm âm thanh: tiếng địch hành quân, bắn, tàu nổ. http://msdn.microsoft.com/en-us/library/windows/apps/xaml/hh465160.aspx

</template>
</Parallel>

<h2><span class="hh-en">Add a mothership</span> <span class="hh-vi">Thêm tàu mẹ</span></h2>

<Parallel>
<template #en>

Once in a while, a mothership worth 250 points can travel across the top of the battlefield. If the player hits it, he gets a bonus.

</template>
<template #vi>

Thỉnh thoảng tàu mẹ 250 điểm bay ngang đỉnh. Bắn trúng được thưởng.

</template>
</Parallel>

<h2><span class="hh-en">Add shields</span> <span class="hh-vi">Thêm khiên</span></h2>

<Parallel>
<template #en>

Each shield can consist of lots of little blocks that disappear just like invaders when they're hit, but don't add to the score.

Add floating shields the player can hide behind. You can add simple shields that the enemies and player can't shoot through. Then, if you really want your game to shine, add breakable shields that the player and invaders can blast holes through after a certain number of hits.

</template>
<template #vi>

Mỗi khiên gồm nhiều ô nhỏ biến mất khi trúng như địch, không tính điểm. / Thêm khiên nấp: đơn giản không xuyên được, hoặc nâng cao khiên vỡ sau vài phát.

</template>
</Parallel>

<h2><span class="hh-en">Add divebombers</span> <span class="hh-vi">Thêm kẻ lao xuống</span></h2>

<Parallel>
<template #en>

Create a special type of enemy that divebombs the player. A divebombing enemy should break formation, take off toward the player, fly down around the bottom of the screen, and then resume its position.

</template>
<template #vi>

Thêm địch đặc biệt lao thẳng vào người chơi: rời đội hình, bay tới, lướt đáy rồi về vị trí.

</template>
</Parallel>

<h2><span class="hh-en">Add more weapons</span> <span class="hh-vi">Thêm vũ khí</span></h2>

<Parallel>
<template #en>

Start an arms race! Smart bombs, lasers, guided missiles…there are all sorts of weapons that both the player and the invaders can use to attack each other. See if you can add three new weapons to the game.

</template>
<template #vi>

Chạy đua vũ trang! Bom thông minh, laser, tên lửa dẫn đường… thêm ba vũ khí mới.

</template>
</Parallel>

<h2><span class="hh-en">Add a Preferences command to the Settings charm</span> <span class="hh-vi">Thêm lệnh Preferences vào Settings charm</span></h2>

<Parallel>
<template #en>

You can add a Preferences command to the Settings charm just like you did with the About command to open a second pop up that lets you turn scan lines on and off, change the number of lives, mute sounds, etc.

This is your chance to show off! Did you come up with a cool new version of the game? Publish your Invaders code on CodePlex or another project hosting website, then claim your bragging rights on the Head First C# forum: www.headfirstlabs.com/books/hfcsharp/ you are here 4 829

</template>
<template #vi>

Thêm Preferences vào Settings charm như About mở popup bật/tắt vệt quét, đổi số mạng, tắt tiếng…

Khoe đi! Làm phiên bản ngầu chưa? Đăng Invaders lên CodePlex, khoe trên diễn đàn Head First C#: www.headfirstlabs.com/books/hfcsharp/ you are here 4 829

</template>
</Parallel>

<figure id="fig-17-032" data-figs="17.32">
  <img src="/figs-vi/ch17/fig-17-032.jpg" alt="Fig. 17.32" />
  <figcaption><strong>Fig. 17.32</strong> Figure from C# Lab 3: Invaders — Add a Preferences command to the Settings charm<br><strong>Hình 17.32</strong> Hình từ C# Lab 3: Invaders — Thêm lệnh Preferences vào Settings charm</figcaption>
</figure>
