---
title: "Bonus Project: Build a Windows Phone app"
description: "Dự án thưởng: Xây dựng ứng dụng Windows Phone"
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">C# Lab 3: Invaders</span><span class=\"nav-en\">C# Lab 3: Invaders</span></span>"
  link: "/ch17/csharp-lab-3-invaders"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Phụ lục: Những điều còn bỏ ngỏ</span><span class=\"nav-en\">Appendix: Leftovers</span></span>"
  link: "/ch18/appendix-leftovers"
---

<h1><span class="hh-en">Bonus Project: Build a Windows Phone app</span> <span class="hh-vi">Dự án thưởng: Xây dựng ứng dụng Windows Phone</span></h1>

<h2><span class="hh-en">Build a Windows Phone app</span> <span class="hh-vi">Xây dựng ứng dụng Windows Phone</span></h2>

<figure id="fig-17-033" data-figs="17.33">
  <img src="/figs-vi/ch17/fig-17-033.jpg" alt="Fig. 17.33" />
  <figcaption><strong>Fig. 17.33</strong> Figure from Bonus Project: Build a Windows Phone app — Build a Windows Phone app<br><strong>Hình 17.33</strong> Hình từ Dự án thưởng: Xây dựng ứng dụng Windows Phone — Xây dựng ứng dụng Windows Phone</figcaption>
</figure>

<h2><span class="hh-en">You're already able to write Windows Phone apps.</span> <span class="hh-vi">Bạn đã có thể viết ứng dụng Windows Phone.</span></h2>

<Parallel>
<template #en>

Classes, objects, XAML, encapsulation, inheritance, polymorphism, LINQ, MVVM… you've got all of the tools you need to build great Windows Store apps and desktop apps. But did you know that you can use these same tools to build apps for Windows Phone? It's true! In this bonus project, we'll walk you through creating a game for Windows Phone. And if you don't have a Windows Phone, don't worry-you'll still be able to use the Windows Phone emulator to play it. Let's get started!

</template>
<template #vi>

Lớp, đối tượng, XAML, đóng gói, kế thừa, đa hình, LINQ, MVVM… bạn có đủ công cụ xây ứng dụng Windows Store, desktop. Nhưng bạn có biết dùng chính công cụ ấy xây Windows Phone không? Được chứ! Dự án thưởng này dẫn bạn tạo game Windows Phone. Không có máy cũng đừng lo — dùng trình giả lập để chơi. Bắt đầu!

</template>
</Parallel>

<h2><span class="hh-en">Bee Attack!</span> <span class="hh-vi">Bee Attack!</span></h2>

<Parallel>
<template #en>

You'll be building a Windows Phone 8 game called Bee Attack. There's a hive of seriously ticked-off bees, and the only way you'll pacify them is with a tasty, tasty flower. The more bees you catch with the flower, the higher your score.

</template>
<template #vi>

Bạn sẽ xây game Windows Phone 8 tên Bee Attack. Có một tổ ong đang tức điên, cách xoa dịu là một bông hoa thơm ngon. Bắt được nhiều ong bằng hoa, điểm càng cao.

</template>
</Parallel>

<figure id="fig-17-034" data-figs="17.34">
  <img src="/figs-vi/ch17/fig-17-034.jpg" alt="Fig. 17.34" />
  <figcaption><strong>Fig. 17.34</strong> Figure from Bonus Project: Build a Windows Phone app — Bee Attack!<br><strong>Hình 17.34</strong> Hình từ Dự án thưởng: Xây dựng ứng dụng Windows Phone — Bee Attack!</figcaption>
</figure>

<h2><span class="hh-en">Catch the bees as they fly down the screen.</span> <span class="hh-vi">Bắt ong khi chúng bay xuống màn hình.</span></h2>

<Parallel>
<template #en>

The hive moves back and forth across the top of the screen, launching bees down at your flower. As you catch more and more bees, the hive shoots them out more frequently and moves farther to the left or right between bees.

</template>
<template #vi>

Tổ ong đi qua lại trên đỉnh màn, thả ong xuống bông hoa. Càng bắt nhiều, tổ bắn càng dày và dịch xa hơn trái/phải giữa mỗi lần.

</template>
</Parallel>

<h2><span class="hh-en">Control the flower with touch gestures.</span> <span class="hh-vi">Điều khiển bông hoa bằng cử chỉ chạm.</span></h2>

<Parallel>
<template #en>

You control the flower by dragging left and right across the screen. It will follow your finger as you drag, letting you catch the bees as they fly down toward the bottom. You've only got five misses before the game ends, and it gets harder as the game goes on.

</template>
<template #vi>

Điều khiển hoa bằng kéo trái/phải trên màn; hoa theo ngón tay bắt ong bay xuống. Chỉ được sót năm con trước khi game kết thúc, và càng chơi càng khó.

</template>
</Parallel>

<figure id="fig-17-035" data-figs="17.35">
  <img src="/figs-vi/ch17/fig-17-035.jpg" alt="Fig. 17.35" />
  <figcaption><strong>Fig. 17.35</strong> Figure from Bonus Project: Build a Windows Phone app — Control the flower with touch gestures.<br><strong>Hình 17.35</strong> Hình từ Dự án thưởng: Xây dựng ứng dụng Windows Phone — Điều khiển bông hoa bằng cử chỉ chạm.</figcaption>
</figure>

<h2><span class="hh-en">Before you begin...</span> <span class="hh-vi">Trước khi bắt đầu...</span></h2>

<Parallel>
<template #en>

To build this project, you need to install Visual Studio 2012 for Windows Phone. You can download the free Express edition here: http://www.microsoft.com/visualstudio/eng/products/visual-studio-express-for-windows-phone You have two options for actually running the game. The easiest way to do it is to use the Windows Phone Emulator that ships as part of Visual Studio.

</template>
<template #vi>

Cần cài Visual Studio 2012 for Windows Phone, tải Express miễn phí: http://www.microsoft.com/visualstudio/eng/products/visual-studio-express-for-windows-phone Chạy game có hai cách: dễ nhất dùng Windows Phone Emulator đi kèm Visual Studio.

</template>
</Parallel>

<h2><span class="hh-en">Run the game in the emulator.</span> <span class="hh-vi">Chạy game trong trình giả lập.</span></h2>

<Parallel>
<template #en>

By default, Visual Studio for Windows Phone runs its apps in the emulator, which emulates a complete Windows Phone 8 (including Internet connection, a fake GSM network, and more).

</template>
<template #vi>

Mặc định Visual Studio for Windows Phone chạy app trong giả lập, mô phỏng đầy đủ Windows Phone 8 (kết nối Internet, mạng GSM giả...).

</template>
</Parallel>

<figure id="fig-17-036" data-figs="17.36">
  <img src="/figs-vi/ch17/fig-17-036.jpg" alt="Fig. 17.36" />
  <figcaption><strong>Fig. 17.36</strong> Figure from Bonus Project: Build a Windows Phone app — Run the game in the emulator.<br><strong>Hình 17.36</strong> Hình từ Dự án thưởng: Xây dựng ứng dụng Windows Phone — Chạy game trong trình giả lập.</figcaption>
</figure>

<h2><span class="hh-en">The Windows Phone Emulator requires Hyper-V</span> <span class="hh-vi">Trình giả lập Windows Phone cần Hyper-V</span></h2>

<Parallel>
<template #en>

Hyper-V is the virtualization technology for Windows 8, but not every CPU or edition of Windows 8 can run Hyper-V. Microsoft has this guide to help you get it up and running:

</template>
<template #vi>

Hyper-V là công nghệ ảo hóa của Windows 8, nhưng không phải CPU hay phiên bản Windows 8 nào cũng chạy được. Microsoft có hướng dẫn:

</template>
</Parallel>

<figure id="fig-17-037" data-figs="17.37">
  <img src="/figs-vi/ch17/fig-17-037.jpg" alt="Fig. 17.37" />
  <figcaption><strong>Fig. 17.37</strong> Figure from Bonus Project: Build a Windows Phone app — The Windows Phone Emulator requires Hyper-V<br><strong>Hình 17.37</strong> Hình từ Dự án thưởng: Xây dựng ứng dụng Windows Phone — Trình giả lập Windows Phone cần Hyper-V</figcaption>
</figure>

<Parallel>
<template #en>

http://msdn.microsoft.com/en-us/library/windowsphone/develop/jj863509.aspx Hyper-V will run on a virtual machine hosted inside VMWare, VirtualBox, Parallels, or another virtualization product if your processor supports it. You'll need to consult your VM software documentation or support website for details (you may need to enable an option like "nested virtual machines" or "virtualize VT-x or AMD-V" to make it work).

</template>
<template #vi>

http://msdn.microsoft.com/en-us/library/windowsphone/develop/jj863509.aspx Hyper-V chạy được trong VM hosted bởi VMWare, VirtualBox, Parallels nếu CPU hỗ trợ. Xem tài liệu VM (có thể bật "nested virtual machines" hay "virtualize VT-x/AMD-V").

</template>
</Parallel>

<h2><span class="hh-en">Run the game on your Windows Phone.</span> <span class="hh-vi">Chạy game trên Windows Phone.</span></h2>

<Parallel>
<template #en>

If you connect a Windows Phone 8 to your computer via a USB cable, then you can debug your app on the device.

For this to work, your phone must be registered with an active Windows Phone Dev Center account (which might cost money): https://dev.windowsphone.com/.

Once you have this account set up, you can register your phone for development. This page will show you how: http://msdn.microsoft.com/en-us/library/windowsphone/develop/ff769508.aspx

</template>
<template #vi>

Nối Windows Phone 8 bằng USB thì debug trực tiếp được. / Cần đăng ký máy bằng tài khoản Windows Phone Dev Center còn hạn (có thể mất phí): https://dev.windowsphone.com/. / Sau đó đăng ký máy phát triển: http://msdn.microsoft.com/en-us/library/windowsphone/develop/ff769508.aspx

</template>
</Parallel>

<figure id="fig-17-038" data-figs="17.38">
  <img src="/figs-vi/ch17/fig-17-038.jpg" alt="Fig. 17.38" />
  <figcaption><strong>Fig. 17.38</strong> Figure from Bonus Project: Build a Windows Phone app — Run the game on your Windows Phone.<br><strong>Hình 17.38</strong> Hình từ Dự án thưởng: Xây dựng ứng dụng Windows Phone — Chạy game trên Windows Phone.</figcaption>
</figure>

<figure id="fig-17-039" data-figs="17.39">
  <img src="/figs-vi/ch17/fig-17-039.jpg" alt="Fig. 17.39" />
  <figcaption><strong>Fig. 17.39</strong> Figure from Bonus Project: Build a Windows Phone app — Run the game on your Windows Phone.<br><strong>Hình 17.39</strong> Hình từ Dự án thưởng: Xây dựng ứng dụng Windows Phone — Chạy game trên Windows Phone.</figcaption>
</figure>

<figure id="fig-17-040" data-figs="17.40">
  <img src="/figs-vi/ch17/fig-17-040.jpg" alt="Fig. 17.40" />
  <figcaption><strong>Fig. 17.40</strong> Figure from Bonus Project: Build a Windows Phone app — Run the game on your Windows Phone.<br><strong>Hình 17.40</strong> Hình từ Dự án thưởng: Xây dựng ứng dụng Windows Phone — Chạy game trên Windows Phone.</figcaption>
</figure>

<h2><span class="hh-en">Create a new Windows Phone app.</span> <span class="hh-vi">Tạo ứng dụng Windows Phone mới.</span></h2>

<Parallel>
<template #en>

Open Visual Studio 2012 for Windows Phone and create a new Windows Phone App project called BeeAttack. (If you choose a different name, that's OK-but the namespaces in our screenshots will be a little different from yours.)

</template>
<template #vi>

Mở Visual Studio 2012 for Windows Phone tạo Windows Phone App tên BeeAttack. (Đặt tên khác cũng được, nhưng namespace ảnh chụp sẽ hơi khác.)

</template>
</Parallel>

<figure id="fig-17-041" data-figs="17.41">
  <img src="/figs-vi/ch17/fig-17-041.jpg" alt="Fig. 17.41" />
  <figcaption><strong>Fig. 17.41</strong> Figure from Bonus Project: Build a Windows Phone app — Create a new Windows Phone app.<br><strong>Hình 17.41</strong> Hình từ Dự án thưởng: Xây dựng ứng dụng Windows Phone — Tạo ứng dụng Windows Phone mới.</figcaption>
</figure>

<h2><span class="hh-en">Look through the files that the IDE created.</span> <span class="hh-vi">Xem các tệp IDE tạo.</span></h2>

<Parallel>
<template #en>

The Visual Studio for Windows Phone IDE should be very familiar, because it's almost identical to the IDE for the Windows 8 and Desktop editions. When you create the new project, the IDE automatically adds files that include:

- ≥ ≥ The XAML and C# files for the main page (MainPage.xaml and MainPage.xaml.cs)
- ≥ ≥ The main app file (App.xaml and App.xaml.cs)
- ≥ ≥ An Assets folder
- ≥ ≥ A C# source file to hold static resources for localized strings (LocalizedStrings.cs)
- ≥ ≥ An app manifest, resources, and a few more files and folders (but nothing else you'll need for this project)

</template>
<template #vi>

IDE Windows Phone rất quen, gần như giống Windows 8, Desktop. Tạo dự án tự thêm:

- ≥ ≥ XAML, C# trang chính (MainPage.xaml, .cs)
- ≥ ≥ Tệp app chính (App.xaml, .cs)
- ≥ ≥ Thư mục Assets
- ≥ ≥ LocalizedStrings.cs chứa tài nguyên chuỗi bản địa hóa
- ≥ ≥ Manifest, tài nguyên, vài tệp khác (không cần cho dự án này)

</template>
</Parallel>

<figure id="fig-17-042" data-figs="17.42">
  <img src="/figs-vi/ch17/fig-17-042.jpg" alt="Fig. 17.42" />
  <figcaption><strong>Fig. 17.42</strong> Figure from Bonus Project: Build a Windows Phone app — Look through the files that the IDE created.<br><strong>Hình 17.42</strong> Hình từ Dự án thưởng: Xây dựng ứng dụng Windows Phone — Xem các tệp IDE tạo.</figcaption>
</figure>

<Parallel>
<template #en>

The main page, MainPage.xaml, should already be open in the IDE (if it's not, open it). This is the main page displayed on your app. Look through the XAML

- Hide the title panel on the main page. code for it and find the StackPanel called TitlePanel. 3

</template>
<template #vi>

MainPage.xaml hẳn đã mở (nếu chưa thì mở). Đây là trang chính. Tìm StackPanel tên TitlePanel trong XAML: / Ẩn thanh tiêu đề trang. 3

</template>
</Parallel>

```
<!--TitlePanel contains the name of the application and page title--> <StackPanel x:Name="TitlePanel" Grid.Row="0" Margin="12,17,0,28"> <TextBlock Text="MY APPLICATION" Style="{StaticResource PhoneTextNormalStyle}" Margin="12,0"/> <TextBlock Text="page name" Margin="9,-7,0,0" Style="{StaticResource PhoneTextTitle1Style}"/> </StackPanel>
```

<Parallel>
<template #en>

Edit the XAML and add Visibility="Collapsed" to the StackPanel so the title TextBlocks disappear. This will make your app appear to be full screen.

&lt;!--TitlePanel contains the name of the application and page title--&gt;

The IDE created MainPage. xaml with a StackPanel named TitlePanel that contains two TextBlocks. Add this Visibility property to make it disappear.

&lt;StackPanel x:Name="TitlePanel" Grid.Row="0" Margin="12,17,0,28" Visibility="Collapsed"&gt;

&lt;TextBlock Text="MY APPLICATION" Style="{StaticResource PhoneTextNormalStyle}" Margin="12,0"/&gt;

&lt;TextBlock Text="page name" Margin="9,-7,0,0" Style="{StaticResource PhoneTextTitle1Style}"/&gt;

&lt;/StackPanel&gt;

</template>
<template #vi>

Thêm Visibility="Collapsed" vào StackPanel để mấy TextBlock tiêu đề biến mất, app hiện toàn màn.

&lt;!--TitlePanel contains the name of the application and page title--&gt; / IDE tạo TitlePanel chứa hai TextBlock. Thêm thuộc tính:

&lt;StackPanel x:Name="TitlePanel" Grid.Row="0" Margin="12,17,0,28" Visibility="Collapsed"&gt; ... &lt;/StackPanel&gt;

</template>
</Parallel>

<figure id="fig-17-043" data-figs="17.43">
  <img src="/figs-vi/ch17/fig-17-043.jpg" alt="Fig. 17.43" />
  <figcaption><strong>Fig. 17.43</strong> Figure from Bonus Project: Build a Windows Phone app — Look through the files that the IDE created.<br><strong>Hình 17.43</strong> Hình từ Dự án thưởng: Xây dựng ứng dụng Windows Phone — Xem các tệp IDE tạo.</figcaption>
</figure>

<h2><span class="hh-en">Create the Model folder and add the BeeAttackModel class.</span> <span class="hh-vi">Tạo Model thêm BeeAttackModel.</span></h2>

<Parallel>
<template #en>

BeeAttack is an MVVM app, so it needs its Model, View, and ViewModel layers. We'll start by creating the Model layer. In this case, the Model is a single class called BeeAttackModel, which lives in the Model folder and namespace. Create the Model folder and add the BeeAttackModel class to it:

</template>
<template #vi>

BeeAttack là MVVM, cần Model, View, ViewModel. Bắt đầu Model: một lớp BeeAttackModel trong thư mục, namespace Model. Tạo Model thêm BeeAttackModel:

</template>
</Parallel>

<figure id="fig-17-044" data-figs="17.44">
  <img src="/figs-vi/ch17/fig-17-044.jpg" alt="Fig. 17.44" />
  <figcaption><strong>Fig. 17.44</strong> Figure from Bonus Project: Build a Windows Phone app — Create the Model folder and add the BeeAttackModel class.<br><strong>Hình 17.44</strong> Hình từ Dự án thưởng: Xây dựng ứng dụng Windows Phone — Tạo Model thêm BeeAttackModel.</figcaption>
</figure>

<Parallel>
<template #en>

Here's the code for the BeeAttackModel class. It has properties to get the number of misses left, the score, and the time between launching bees, and it has a method to start the game. It also has methods to tell it the player moved the flower, tell it a bee landed, and get the hive location for the next bee launch.

</template>
<template #vi>

Code BeeAttackModel: thuộc tính số lần sót còn lại, điểm, khoảng cách thả ong; phương thức bắt đầu, báo người chơi di chuyển hoa, báo ong đậu, lấy vị trí tổ cho ong kế.

</template>
</Parallel>

```
using Windows.Foundation; class BeeAttackModel { public int MissesLeft { get; private set; } public int Score { get; private set; } public TimeSpan TimeBetweenBees { get { double milliseconds = 500; milliseconds = Math.Max(milliseconds - Score * 2.5, 100); return TimeSpan.FromMilliseconds(milliseconds); } } private double _flowerWidth; private double _beeWidth; private double _flowerLeft; private double _playAreaWidth; private double _hiveWidth; private double _lastHiveLocation; private bool _gameOver; private readonly Random _random = new Random(); public void StartGame(double flowerWidth, double beeWidth, double playAreaWidth, double hiveWidth) { _flowerWidth = flowerWidth; _beeWidth = beeWidth; _playAreaWidth = playAreaWidth; _hiveWidth = hiveWidth; _lastHiveLocation = playAreaWidth / 2; MissesLeft = 5; Score = 0; _gameOver = false; OnPlayerScored(); } The ViewModel will use these properties to update the score and number of misses left. The game speeds up as the player catches more and more bees. This property calculates the time between bees based on the score. The StartGame() method resets the game. The ViewModel will pass it the widths of the flower, bee, play area, and hive, which it uses in its methods.
```

<Parallel>
<template #en>

}

</template>
<template #vi>

}

</template>
</Parallel>

<figure id="fig-17-045" data-figs="17.45">
  <img src="/figs-vi/ch17/fig-17-045.jpg" alt="Fig. 17.45" />
  <figcaption><strong>Fig. 17.45</strong> Figure from Bonus Project: Build a Windows Phone app — Create the Model folder and add the BeeAttackModel class.<br><strong>Hình 17.45</strong> Hình từ Dự án thưởng: Xây dựng ứng dụng Windows Phone — Tạo Model thêm BeeAttackModel.</figcaption>
</figure>

```
public void MoveFlower(double flowerLeft) { _flowerLeft = flowerLeft; } public void BeeLanded(double beeLeft) { if ((beeLeft < _flowerLeft) || (beeLeft > _flowerLeft + _flowerWidth)) { if (MissesLeft > 0) { MissesLeft--; OnMissed(); } else { _gameOver = true; OnGameOver(); } } else if (!_gameOver) { Score++; OnPlayerScored(); } } public double NextHiveLocation() { double delta = 10 + Math.Max(1, Score * .5); if (_lastHiveLocation <= _hiveWidth * 2) _lastHiveLocation += delta; else if (_lastHiveLocation >= _playAreaWidth - _hiveWidth * 2) _lastHiveLocation -= delta; else _lastHiveLocation += delta * (_random.Next(2) == 0 ? 1 : -1); return _lastHiveLocation; } public EventHandler Missed; private void OnMissed() { EventHandler missed = Missed; if (missed != null) missed(this, new EventArgs()); } public EventHandler GameOver; private void OnGameOver() { EventHandler gameOver = GameOver; if (gameOver != null) gameOver(this, new EventArgs()); } public EventHandler PlayerScored; private void OnPlayerScored() { EventHandler playerScored = PlayerScored; if (playerScored != null) playerScored(this, new EventArgs()); } MODEL Wherever a bee lands, the Model checks if the bee's left corner is inside the boundaries of the flower. If it's not, the player missed; otherwise, the player scored. Every time a bee is launched, the ViewModel uses this method to find the next horizontal location for the hive to launch the bee. The method makes sure the hive doesn't move too far-as the player scores more, the hive moves further between bees. The ViewModel listens to these three events so it can update the View whenever the player misses, scores, or loses the game. This method is called any time the player moves the flower. It just updates the flower's position.
```

<h2><span class="hh-en">Create the View folder and build the BeeControl.</span> <span class="hh-vi">Tạo View xây BeeControl.</span></h2>

<Parallel>
<template #en>

The View consists of two Windows Phone user controls. The first one is called BeeControl, an animated bee picture that moves down the play area. Start by creating the View folder. Right-click on it in the Solution Explorer and add a new item,

</template>
<template #vi>

View gồm hai user control Windows Phone. Đầu BeeControl — ảnh ong hoạt ảnh rơi xuống. Tạo View, chuột phải Add New Item,

</template>
</Parallel>

<figure id="fig-17-046" data-figs="17.46">
  <img src="/figs-vi/ch17/fig-17-046.jpg" alt="Fig. 17.46" />
  <figcaption><strong>Fig. 17.46</strong> Figure from Bonus Project: Build a Windows Phone app — Create the View folder and build the BeeControl.<br><strong>Hình 17.46</strong> Hình từ Dự án thưởng: Xây dựng ứng dụng Windows Phone — Tạo View xây BeeControl.</figcaption>
</figure>

<Parallel>
<template #en>

then add a new called BeeControl.xaml to the folder:

Edit the XAML code in BeeControl.xaml. Find the Grid named LayoutRoot, give it a transparent background, and add an Image control to it named image. Here's what the XAML should look like:

&lt;Grid x:Name="LayoutRoot" Background="Transparent"&gt;

</template>
<template #vi>

thêm BeeControl.xaml. Sửa XAML: Grid LayoutRoot nền trong suốt, thêm Image tên image:

&lt;Grid x:Name="LayoutRoot" Background="Transparent"&gt;

</template>
</Parallel>

<figure id="fig-17-047" data-figs="17.47">
  <img src="/figs-vi/ch17/fig-17-047.jpg" alt="Fig. 17.47" />
  <figcaption><strong>Fig. 17.47</strong> Figure from Bonus Project: Build a Windows Phone app — Create the View folder and build the BeeControl.<br><strong>Hình 17.47</strong> Hình từ Dự án thưởng: Xây dựng ứng dụng Windows Phone — Tạo View xây BeeControl.</figcaption>
</figure>

```
<Image x:Name="image" Stretch="Fill"/> </Grid>
```

<Parallel>
<template #en>

You'll need the animated flapping bee graphics, as well as the flower and hive graphics. Download the graphics files from the Head First Labs website: http://www.headfirstlabs.com/hfcsharp Then right-click on the Assets folder and add the files as existing items. Once you've added the files, your Assets folder should look like this:

Now you're ready to add the C# code-behind for BeeControl. Here's the code for it, which should be added to BeeControl.xaml.cs:

</template>
<template #vi>

Cần ảnh ong vỗ cánh, hoa, tổ. Tải từ http://www.headfirstlabs.com/hfcsharp rồi chuột phải Assets Add Existing Item. Xong thêm code-behind BeeControl.xaml.cs:

</template>
</Parallel>

<figure id="fig-17-048" data-figs="17.48">
  <img src="/figs-vi/ch17/fig-17-048.jpg" alt="Fig. 17.48" />
  <figcaption><strong>Fig. 17.48</strong> Figure from Bonus Project: Build a Windows Phone app — Create the View folder and build the BeeControl.<br><strong>Hình 17.48</strong> Hình từ Dự án thưởng: Xây dựng ứng dụng Windows Phone — Tạo View xây BeeControl.</figcaption>
</figure>

```
using Microsoft.Phone.Media; using System.Windows.Media.Animation; using System.Windows.Media.Imaging; public sealed partial class BeeControl : UserControl { public readonly Storyboard FallingStoryboard; public BeeControl() { this.InitializeComponent(); StartFlapping(TimeSpan.FromMilliseconds(30)); } public BeeControl(double X, double fromY, double toY, EventHandler completed) : this() { FallingStoryboard = new Storyboard(); DoubleAnimation animation = new DoubleAnimation(); Storyboard.SetTarget(animation, this); Canvas.SetLeft(this, X); Storyboard.SetTargetProperty(animation, new PropertyPath("(Canvas.Top)")); animation.From = fromY; animation.To = toY; animation.Duration = TimeSpan.FromSeconds(1); if (completed != null) FallingStoryboard.Completed += completed; FallingStoryboard.Children.Add(animation); FallingStoryboard.Begin(); } public void StartFlapping(TimeSpan interval) { List<string> imageNames = new List<string>() { "Bee animation 1.png", "Bee animation 2.png", "Bee animation 3.png", "Bee animation 4.png" }; Storyboard storyboard = new Storyboard(); ObjectAnimationUsingKeyFrames animation = new ObjectAnimationUsingKeyFrames(); Storyboard.SetTarget(animation, image); Storyboard.SetTargetProperty(animation, new PropertyPath("Source")); TimeSpan currentInteval = TimeSpan.FromMilliseconds(0); foreach (string imageName in imageNames) { ObjectKeyFrame keyFrame = new DiscreteObjectKeyFrame(); keyFrame.Value = CreateImageFromAssets(imageName); keyFrame.KeyTime = currentInteval; animation.KeyFrames.Add(keyFrame); currentInteval = currentInteval.Add(interval); } storyboard.RepeatBehavior = RepeatBehavior.Forever; storyboard.AutoReverse = true; storyboard.Children.Add(animation); storyboard.Begin(); } private static BitmapImage CreateImageFromAssets(string imageFilename) { return new BitmapImage(new Uri("/Assets/" + imageFilename, UriKind.RelativeOrAbsolute)); } } VIEW After a storyboard completes its animation, it fires its Completed event. This overloaded BeeControl constructor takes an EventHandler delegate as a parameter, which the ViewModel uses to figure out when the bee lands. This animation moves the bee down the Canvas play area, starting at the hive and ending at the flower. The EventHandler delegate passed in as an argument is hooked up to the Storyboard's Completed event. This key frame animation flips through the animation frames to make the bee's wings flap.
```

<figure id="fig-17-049" data-figs="17.49">
  <img src="/figs-vi/ch17/fig-17-049.jpg" alt="Fig. 17.49" />
  <figcaption><strong>Fig. 17.49</strong> Figure from Bonus Project: Build a Windows Phone app — Create the View folder and build the BeeControl.<br><strong>Hình 17.49</strong> Hình từ Dự án thưởng: Xây dựng ứng dụng Windows Phone — Tạo View xây BeeControl.</figcaption>
</figure>

```
class BeeAttackViewModel : INotifyPropertyChanged { public INotifyCollectionChanged BeeControls { get { return _beeControls; } } private readonly ObservableCollection<BeeControl> _beeControls = new ObservableCollection<BeeControl>(); public Thickness FlowerMargin { get; private set; } public Thickness HiveMargin { get; private set; } public int MissesLeft { get { return _model.MissesLeft; } } public int Score { get { return _model.Score; } } public Visibility GameOver { get; private set; } private Size _beeSize; private readonly Model.BeeAttackModel _model = new Model.BeeAttackModel(); private readonly DispatcherTimer _timer = new DispatcherTimer(); private double _lastX; private Size _playAreaSize { get; set; } private Size _hiveSize { get; set; } private Size _flowerSize { get; set; } public BeeAttackViewModel() { _model.Missed += MissedEventHandler; _model.GameOver += GameOverEventHandler; _model.PlayerScored += PlayerScoredEventHandler; _timer.Tick += HiveTimerTick; GameOver = Visibility.Visible; OnPropertyChanged("GameOver"); } public void StartGame(Size flowerSize, Size hiveSize, Size playAreaSize) { _flowerSize = flowerSize; _hiveSize = hiveSize; _playAreaSize = playAreaSize; _beeSize = new Size(playAreaSize.Width / 10, playAreaSize.Width / 10); _model.StartGame(flowerSize.Width, _beeSize.Width, playAreaSize.Width, hiveSize.Width); OnPropertyChanged("MissesLeft"); _timer.Interval = _model.TimeBetweenBees; _timer.Start(); GameOver = Visibility.Collapsed; OnPropertyChanged("GameOver"); } updating its _beeControls field. These properties are bound to the Margin of the flower and hive images, so the ViewModel can move them left and right by updating the left margin and firing a PropertyChanged event. The ViewModel keeps a reference to an instance of the Model in a private field. Here's where it hooks up its event handlers for the Model's events. The View can start the game by calling the ViewModel's StartGame() method and passing it the sizes of the flower, hive, and play area canvas. The ViewModel sets its private fields, starts the timer, and updates its GameOver property. The ViewModel creates the height and width, so it needs a size for that.
```

<figure id="fig-17-050" data-figs="17.50">
  <img src="/figs-vi/ch17/fig-17-050.jpg" alt="Fig. 17.50" />
  <figcaption><strong>Fig. 17.50</strong> Figure from Bonus Project: Build a Windows Phone app — Create the View folder and build the BeeControl.<br><strong>Hình 17.50</strong> Hình từ Dự án thưởng: Xây dựng ứng dụng Windows Phone — Tạo View xây BeeControl.</figcaption>
</figure>

<Parallel>
<template #en>

using View; using System.Collections.ObjectModel; using System.Collections.Specialized; using System.ComponentModel; using System.Windows; using System.Windows.Controls; using System.Windows.Threading; Create the ViewModel. The ViewModel layer consists of a single class, BeeAttackViewModel, which uses the methods, properties, and events in the Model to update the controls in the View. Create the ViewModel folder and add a BeeAttackViewModel class. Here's the code for it: 6 The View uses an ItemsPanel to bind this collection of BeeControl objects to the Children of a Canvas, so the ViewModel can add bees by each BeeControl and sets }

</template>
<template #vi>

using View; using System.Collections.ObjectModel; ... Create ViewModel: BeeAttackViewModel dùng phương thức, thuộc tính, sự kiện Model cập nhật điều khiển View. Tạo ViewModel thêm BeeAttackViewModel. 6 View dùng ItemsPanel liên kết tập BeeControl vào Children của Canvas nên ViewModel thêm ong bằng BeeControl, đặt }

</template>
</Parallel>

<figure id="fig-17-051" data-figs="17.51">
  <img src="/figs-vi/ch17/fig-17-051.jpg" alt="Fig. 17.51" />
  <figcaption><strong>Fig. 17.51</strong> Figure from Bonus Project: Build a Windows Phone app — Create the View folder and build the BeeControl.<br><strong>Hình 17.51</strong> Hình từ Dự án thưởng: Xây dựng ứng dụng Windows Phone — Tạo View xây BeeControl.</figcaption>
</figure>

```
public void ManipulationDelta(double newX) { newX = _lastX + newX * 1.5; if (newX >= 0 && newX < (_playAreaSize.Width - _flowerSize.Width)) { _model.MoveFlower(newX); FlowerMargin = new Thickness(newX, 0, 0, 0); OnPropertyChanged("FlowerMargin"); _lastX = newX; } } private void GameOverEventHandler(object sender, EventArgs e) { _timer.Stop(); GameOver = Visibility.Visible; OnPropertyChanged("GameOver"); } private void MissedEventHandler(object sender, EventArgs e) { OnPropertyChanged("MissesLeft"); } void HiveTimerTick(object sender, EventArgs e) { if (_playAreaSize.Width <= 0) return; double x = _model.NextHiveLocation(); HiveMargin = new Thickness(x, 0, 0, 0); OnPropertyChanged("HiveMargin"); BeeControl bee = new BeeControl(x + _hiveSize.Width / 2, 0, _playAreaSize.Height + _flowerSize.Height / 3, BeeLanded); bee.Width = _beeSize.Width; bee.Height = _beeSize.Height; _beeControls.Add(bee); } private void BeeLanded(object sender, EventArgs e) { BeeControl landedBee = null; foreach (BeeControl sprite in _beeControls) { if (sprite.FallingStoryboard == sender) landedBee = sprite; } _model.BeeLanded(Canvas.GetLeft(landedBee)); if (landedBee != null) _beeControls.Remove(landedBee); } public event PropertyChangedEventHandler PropertyChanged; private void OnPropertyChanged(string propertyName) { PropertyChangedEventHandler propertyChanged = PropertyChanged; if (propertyChanged != null) propertyChanged(this, new PropertyChangedEventArgs(propertyName)); } private void PlayerScoredEventHandler(object sender, EventArgs e) { OnPropertyChanged("Score"); _timer.Interval = _model.TimeBetweenBees; } VIEW MODEL When the game ends, the ViewModel stops its timer and updates its GameOver property, which is bound to the Visibility of the StackPanel with the Game Over TextBlock, button, and link. As the user swipes, the view's ManipulationDelta event fires, and its event handler calls this method to update the flower's location. Every time the timer ticks, the ViewModel asks the Model for the next hive location and fires off a new bee by creating a BeeControl and adding it to the _beeControls observable collection, which causes it to get added to the play area Canvas's Children. A delegate to the BeeLanded method is passed into the BeeControl, which adds it to the falling animation storyboard's Completed event-so when it fires, the sender is set to the Storyboard object. The BeeControl's FallingStoryboard property returns a reference to that Storyboard object so the ViewModel can use it to look up the correct BeeControl in its _beeControls collection. Whenever the player scores, the timer is updated using the Model's TimeBetweenBees property to make the game go a little faster.
```

<h2><span class="hh-en">Create the BeeAttackGameControl to manage the whole game.</span> <span class="hh-vi">Tạo BeeAttackGameControl quản lý toàn game.</span></h2>

<Parallel>
<template #en>

The View has one more thing in it. BeeAttackGameControl has the Image controls for the hive and the flower, the Canvas for the bees to fall down, and the controls that are displayed when the game is over (including a Button to start the game). Add a new called BeeAttackGameControl.xaml to the View folder. Here's the XAML:

</template>
<template #vi>

View còn BeeAttackGameControl chứa Image tổ, hoa, Canvas ong rơi, điều khiển khi kết thúc (nút Start). Thêm BeeAttackGameControl.xaml vào View. XAML:

</template>
</Parallel>

```
<Grid x:Name="LayoutRoot" Background="SkyBlue"> <Grid.RowDefinitions> <RowDefinition Height="*"/> <RowDefinition Height="10*"/> <RowDefinition Height="2*"/> </Grid.RowDefinitions> <Image x:Name="hive" Source="/Assets/Hive (outside).png" HorizontalAlignment="Left" Margin="{Binding HiveMargin}"/> <ItemsControl Grid.Row="1" x:Name="playArea"> <ItemsControl ItemsSource="{Binding BeeControls}"> <ItemsControl.ItemsPanel> <ItemsPanelTemplate> <Canvas/> </ItemsPanelTemplate> </ItemsControl.ItemsPanel> </ItemsControl> </ItemsControl> <TextBlock Grid.Row="1" Foreground="Black" VerticalAlignment="Top"> <Run>Misses left: </Run> <Run Text="{Binding MissesLeft}"/> </TextBlock> <TextBlock Grid.Row="1" Foreground="Black" VerticalAlignment="Top" HorizontalAlignment="Right" Text="{Binding Score}" Style="{StaticResource PanoramaItemHeaderTextStyle}"/> <Image x:Name="flower" Source="/Assets/Flower.png" Grid.Row="2" HorizontalAlignment="Left" Margin="{Binding FlowerMargin}"/> <StackPanel Grid.Row="1" VerticalAlignment="Center" HorizontalAlignment="Center" Visibility="{Binding GameOver}"> <StackPanel Orientation="Horizontal" HorizontalAlignment="Center"> <TextBlock Foreground="Yellow" Style="{StaticResource JumpListAlphabetSmallStyle}">Bee</TextBlock> <view:BeeControl Width="75" Height="75"/> <TextBlock Foreground="Black" Style="{StaticResource JumpListAlphabetSmallStyle}">Attack</TextBlock> </StackPanel> <Button Click="Button_Click">Start a new game</Button> <HyperlinkButton Content="Learn how to build this game" NavigateUri="http://www.headfirstlabs.com/hfcsharp" TargetName="_blank" /> </StackPanel> </Grid> When you create a new Windows Phone user control, the IDE adds it with an empty Grid named LayoutRoot. Change its Background to SkyBlue and give it three rows: the top row for the hive image, the middle row for the play area, and the bottom row for the flower image. The hive image has its Margin bound to the ViewModel's HiveMargin property. This ItemsControl's ItemsSource is bound to the observable collection of BeeControl objects in the ViewModel, so each control gets added to the Canvas in the ItemsPanelTemplate. These TextBlocks show the player's score and the number of misses left before the game ends. The ViewModel's GameOver property returns a Visibility enum, so it can be bound directly to a XAML Visibility property. You need the xmlns:view XML namespace markup on the next page for this line. It draws a flapping bee on the page. The click event handler for this button is in the code-behind on the next page.
```

<Parallel>
<template #en>

Next, add an xmlns:view property and a ManipulationDelta event handler to the &lt;UserControl&gt; tag at the top of the XAML file. Start by putting your cursor just before the closing &gt; bracket on line 10 and hitting Enter to add a line, then start typing xmlns:view="" -as soon as you hit the quotation mark, an IntelliSense window will pop up to complete the namespace:

</template>
<template #vi>

Thêm xmlns:view và handler ManipulationDelta vào &lt;UserControl&gt; đầu tệp. Đặt con trỏ trước > dòng 10 nhấn Enter, gõ xmlns:view="" — nhấn nháy kép IntelliSense hiện:

</template>
</Parallel>

<figure id="fig-17-052" data-figs="17.52">
  <img src="/figs-vi/ch17/fig-17-052.jpg" alt="Fig. 17.52" />
  <figcaption><strong>Fig. 17.52</strong> Figure from Bonus Project: Build a Windows Phone app — Create the BeeAttackGameControl to manage the whole game.<br><strong>Hình 17.52</strong> Hình từ Dự án thưởng: Xây dựng ứng dụng Windows Phone — Tạo BeeAttackGameControl quản lý toàn game.</figcaption>
</figure>

<figure id="fig-17-053" data-figs="17.53">
  <img src="/figs-vi/ch17/fig-17-053.jpg" alt="Fig. 17.53" />
  <figcaption><strong>Fig. 17.53</strong> Figure from Bonus Project: Build a Windows Phone app — Create the BeeAttackGameControl to manage the whole game.<br><strong>Hình 17.53</strong> Hình từ Dự án thưởng: Xây dựng ứng dụng Windows Phone — Tạo BeeAttackGameControl quản lý toàn game.</figcaption>
</figure>

<Parallel>
<template #en>

Hit Enter again and start typing ManipulationDelta="" to add the event handler. The IDE will pop up an IntelliSense window to add a new event handler method to the code-behind:

When you're done, you'll have these two additional lines in the opening &lt;UserControl&gt; tag:

</template>
<template #vi>

Nhấn Enter gõ ManipulationDelta="" IDE hiện IntelliSense thêm handler code-behind. / Xong có hai dòng thêm trong &lt;UserControl&gt;:

</template>
</Parallel>

<figure id="fig-17-054" data-figs="17.54">
  <img src="/figs-vi/ch17/fig-17-054.jpg" alt="Fig. 17.54" />
  <figcaption><strong>Fig. 17.54</strong> Figure from Bonus Project: Build a Windows Phone app — Create the BeeAttackGameControl to manage the whole game.<br><strong>Hình 17.54</strong> Hình từ Dự án thưởng: Xây dựng ứng dụng Windows Phone — Tạo BeeAttackGameControl quản lý toàn game.</figcaption>
</figure>

```
xmlns:view="clr-namespace:BeeAttack.View" ManipulationDelta="UserControl_ManipulationDelta"
```

<h2><span class="hh-en">Finally, open BeeAttackGameControl.xaml.cs and add the code-behind.</span> <span class="hh-vi">Cuối cùng mở BeeAttackGameControl.xaml.cs thêm code-behind.</span></h2>

```
using ViewModel; public partial class BeeAttackGameControl : UserControl { private readonly ViewModel.BeeAttackViewModel _viewModel = new ViewModel.BeeAttackViewModel(); public BeeAttackGameControl() { InitializeComponent(); DataContext = _viewModel; } private void Button_Click(object sender, RoutedEventArgs e) { _viewModel.StartGame(flower.RenderSize, hive.RenderSize, playArea.RenderSize); } private void UserControl_ManipulationDelta(object sender, System.Windows.Input.ManipulationDeltaEventArgs e) { _viewModel.ManipulationDelta(e.DeltaManipulation.Translation.X); } } Here's the code for it: The game control has an instance of the ViewModel object, which it uses for its data context. The Start button calls the ViewModel's StartGame() method, passing the sizes that the ViewModel needs as arguments. The ManipulationDelta event handler calls straight through to the ViewModel's method.
```

<Parallel>
<template #en>

If the IDE doesn't pop up the IntelliSense windows for some reason, you can just type in these lines manually.

</template>
<template #vi>

Nếu IntelliSense không hiện, gõ tay hai dòng đó.

</template>
</Parallel>

<h2><span class="hh-en">Update the main page to add the game control.</span> <span class="hh-vi">Cập nhật trang chính thêm game control.</span></h2>

<Parallel>
<template #en>

Now that we've encapsulated the entire game behind the BeeAttackGameControl, we just need to add it to the main page. Open MainPage.xaml and add the xmlns:view namespace to the &lt;phone:PhoneApplicationPage&gt; opening tag, just like you did with the opening tag in BeeAttackGameControl.xaml. xmlns:view="clr-namespace:BeeAttack.View"

</template>
<template #vi>

Đóng gói xong game trong BeeAttackGameControl, chỉ cần thêm vào trang chính. Mở MainPage.xaml thêm xmlns:view vào &lt;phone:PhoneApplicationPage&gt; như trước: xmlns:view="clr-namespace:BeeAttack.View"

</template>
</Parallel>

<Parallel>
<template #en>

Again, if you used a different project name, the namespace will match your

- project name instead of BeeAttack.

Next, find the Grid named ContentPanel and add your BeeAttackGameControl to it. Put your cursor between the opening and closing tags, start typing &lt;view: to pop up an IntelliSense window, and select BeeAttackGameControl:

Here's what the XAML should look like after it's added:

</template>
<template #vi>

Nếu đổi tên dự án, namespace theo tên bạn. / Tìm Grid ContentPanel thêm BeeAttackGameControl: đặt giữa thẻ mở/đóng, gõ &lt;view: chọn BeeAttackGameControl. XAML sau khi thêm:

</template>
</Parallel>

```
<!--ContentPanel - place additional content here--> <Grid x:Name="ContentPanel" Grid.Row="1" Margin="12,0,12,0"> <view:BeeAttackGameControl/>
```

<Parallel>
<template #en>

&lt;/Grid&gt;

</template>
<template #vi>

&lt;/Grid&gt;

</template>
</Parallel>

<figure id="fig-17-055" data-figs="17.55">
  <img src="/figs-vi/ch17/fig-17-055.jpg" alt="Fig. 17.55" />
  <figcaption><strong>Fig. 17.55</strong> Figure from Bonus Project: Build a Windows Phone app — Update the main page to add the game control.<br><strong>Hình 17.55</strong> Hình từ Dự án thưởng: Xây dựng ứng dụng Windows Phone — Cập nhật trang chính thêm game control.</figcaption>
</figure>

<h2><span class="hh-en">Congratulations-your game works!</span> <span class="hh-vi">Chúc mừng — game chạy được rồi!</span></h2>

<Parallel>
<template #en>

As soon as you update the MainPage.xaml file, you should see your game's start page show up in the designer window. Now you can run the game in the emulator or on the device…and you can get creative by expanding the game!

- ≥ ≥ Try adding bonus bees that are worth more, or evil bees that the player must avoid.
- ≥ ≥ Make some of the bees fly side to side by adding (Canvas.Left) animations.
- ≥ ≥ We included a "hive interior" image file. Can you think of something cool to do with it?
- ≥ ≥ Claim your bragging rights by publishing your code on CodePlex, GitHub, or another social code sharing site…and then let other readers know about it on the Head First C# forum: http://www.headfirstlabs.com/hfcsharp.

</template>
<template #vi>

Cập nhật MainPage.xaml xong thấy trang bắt đầu trong designer. Chạy giả lập hay máy thật, sáng tạo mở rộng!

- ≥ ≥ Thêm ong thưởng điểm cao, ong xấu phải tránh.
- ≥ ≥ Cho số ong bay ngang bằng hoạt ảnh Canvas.Left.
- ≥ ≥ Ta có ảnh "bên trong tổ" — nghĩ trò gì ngầu với nó?
- ≥ ≥ Đăng code lên CodePlex, GitHub, khoe trên diễn đàn Head First C#: http://www.headfirstlabs.com/hfcsharp.

</template>
</Parallel>

<figure id="fig-17-056" data-figs="17.56">
  <img src="/figs-vi/ch17/fig-17-056.jpg" alt="Fig. 17.56" />
  <figcaption><strong>Fig. 17.56</strong> Figure from Bonus Project: Build a Windows Phone app — Congratulations-your game works!<br><strong>Hình 17.56</strong> Hình từ Dự án thưởng: Xây dựng ứng dụng Windows Phone — Chúc mừng — game chạy được rồi!</figcaption>
</figure>
