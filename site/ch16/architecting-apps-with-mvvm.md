---
title: "Chapter 16: Architecting apps with the MVVM pattern"
description: "Chương 16: Kiến trúc ứng dụng với mẫu MVVM"
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 15: Sự kiện và Ủy quyền</span><span class=\"nav-en\">Chapter 15: Events and delegates</span></span>"
  link: "/ch15/events-and-delegates"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">C# Lab 3: Invaders</span><span class=\"nav-en\">C# Lab 3: Invaders</span></span>"
  link: "/ch17/csharp-lab-3-invaders"
---

<h1><span class="hh-en">Chapter 16: Architecting apps with the MVVM pattern</span> <span class="hh-vi">Chương 16: Kiến trúc ứng dụng với mẫu MVVM</span></h1>

<h2><span class="hh-en">Great apps on the inside and outside</span> <span class="hh-vi">Ứng dụng tuyệt vời từ trong ra ngoài</span></h2>

<figure id="fig-16-001" data-figs="16.1">
  <img src="/figs-vi/ch16/fig-16-001.jpg" alt="Fig. 16.1" />
  <figcaption><strong>Fig. 16.1</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Great apps on the inside and outside<br><strong>Hình 16.1</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Ứng dụng tuyệt vời từ trong ra ngoài</figcaption>
</figure>

<h2><span class="hh-en">Your apps need to be more than just visually stunning.</span> <span class="hh-vi">Ứng dụng cần hơn cả vẻ ngoài đẹp mắt.</span></h2>

<Parallel>
<template #en>

When you think of design, what comes to mind? An example of great building architecture? A beautifully-laid-out page? A product that's as aesthetically pleasing as it is well engineered? Those same principles apply to your apps. In this chapter you'll learn about the Model-View-ViewModel pattern and how you can use it to build well-architected, loosely coupled apps. Along the way you'll learn about animation and control templates for your apps' visual design, how to use converters to make data binding easier, and how to pull it all together to lay a solid C# foundation to build any app you want.

</template>
<template #vi>

Nghĩ về thiết kế, bạn nghĩ tới gì? Một tòa nhà kiến trúc tuyệt? Một trang bố cục đẹp? Sản phẩm vừa đẹp vừa được thiết kế chắc? Những nguyên lý ấy áp dụng cho ứng dụng. Chương này học mẫu Model-View-ViewModel (MVVM) xây ứng dụng cấu trúc tốt, ít ràng buộc. Cùng lúc học hoạt ảnh, control template cho diện mạo, converter giúp liên kết dữ liệu dễ hơn, và ghép tất cả nền C# vững để xây bất kỳ app nào.

</template>
</Parallel>

<figure id="fig-16-002" data-figs="16.2">
  <img src="/figs-vi/ch16/fig-16-002.jpg" alt="Fig. 16.2" />
  <figcaption><strong>Fig. 16.2</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Your apps need to be more than just visually stunning.<br><strong>Hình 16.2</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Ứng dụng cần hơn cả vẻ ngoài đẹp mắt.</figcaption>
</figure>

<h2><span class="hh-en">The Head First Basketball Conference needs an app</span> <span class="hh-vi">Head First Basketball Conference cần một ứng dụng</span></h2>

<Parallel>
<template #en>

Jimmy and Brian are the captains of the two top teams in the Head First Basketball Conference, Objectville's amateur basketball league. They've got some great players, and those players deserve a great app to keep track of who's starting and who's on the bench.

Each team has starting players and bench players, and each player has a name and a number.

</template>
<template #vi>

Jimmy và Brian là đội trưởng hai đội mạnh nhất Head First Basketball Conference, giải bóng rổ nghiệp dư Objectville. Có cầu thủ giỏi, xứng đáng app theo dõi ai đá chính, ai dự bị.

Mỗi đội có cầu thủ chính và dự bị, mỗi người có tên và số áo.

</template>
</Parallel>

<figure id="fig-16-003" data-figs="16.3">
  <img src="/figs-vi/ch16/fig-16-003.jpg" alt="Fig. 16.3" />
  <figcaption><strong>Fig. 16.3</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — The Head First Basketball Conference needs an app<br><strong>Hình 16.3</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Head First Basketball Conference cần một ứng dụng</figcaption>
</figure>

<figure id="fig-16-004" data-figs="16.4">
  <img src="/figs-vi/ch16/fig-16-004.jpg" alt="Fig. 16.4" />
  <figcaption><strong>Fig. 16.4</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — The Head First Basketball Conference needs an app<br><strong>Hình 16.4</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Head First Basketball Conference cần một ứng dụng</figcaption>
</figure>

<Parallel>
<template #en>

There are four different ListView controls on this page, so each one needs its own ObservableCollection to bind its ItemsSource to.

</template>
<template #vi>

Có bốn ListView trên trang, mỗi cái cần ObservableCollection riêng liên kết ItemsSource.

</template>
</Parallel>

<figure id="fig-16-005" data-figs="16.5">
  <img src="/figs-vi/ch16/fig-16-005.jpg" alt="Fig. 16.5" />
  <figcaption><strong>Fig. 16.5</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — The Head First Basketball Conference needs an app<br><strong>Hình 16.5</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Head First Basketball Conference cần một ứng dụng</figcaption>
</figure>

<h2><span class="hh-en">But can they agree on how to build it?</span> <span class="hh-vi">Nhưng họ có thống nhất được cách xây không?</span></h2>

<Parallel>
<template #en>

Uh oh-Brian and Jimmy have different ideas about how to build this app, and the argument's starting to get a little heated. It sounds like Brian really wants it to be easy to manage the data that's displayed on the page, while Jimmy cares a lot about simplifying the data binding. This may make for a great off-court rivalry, but it's not going to make it any easier to build the app!

It seems pretty obvious to me that we need to make it easy to add data, right?

</template>
<template #vi>

Úi, Brian và Jimmy ý tưởng khác nhau, tranh đang nóng. Brian muốn dễ quản lý dữ liệu hiện trên trang, Jimmy quan tâm đơn giản hóa liên kết. Rivalry ngoài sân hay đấy, nhưng chẳng giúp xây app dễ hơn! / Với mình rõ ràng cần dễ thêm dữ liệu đúng không?

</template>
</Parallel>

<figure id="fig-16-006" data-figs="16.6">
  <img src="/figs-vi/ch16/fig-16-006.jpg" alt="Fig. 16.6" />
  <figcaption><strong>Fig. 16.6</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — But can they agree on how to build it?<br><strong>Hình 16.6</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Nhưng họ có thống nhất được cách xây không?</figcaption>
</figure>

<Parallel>
<template #en>

Jimmy: Hold on there, cowboy. Sounds a little short-sighted.

Brian: I'm sure you just don't understand what I'm telling you, so I'll talk real slow and spell it out for you. We'll start with a simple Player class that has properties for the name, number, and whether the player's a starter.

Jimmy: Yes, I understand what you're saying. But you're not listening to me. You're thinking about how to model the data.

Brian: Clearly. That's where everything starts.

Jimmy: That makes it convenient to create the data.

Brian: You're getting it- Jimmy: I'm not done. What about the rest of the app? We've got ListView and TextBlock controls that need to display the data. If we don't have collections for the controls to bind to, they won't work.

</template>
<template #vi>

Jimmy: Khoan đã, cao bồi. Nghe hơi cận thị đấy. / Brian: Chắc bạn chưa hiểu tôi nói, tôi nói chậm và rõ: ta bắt đầu lớp Player đơn giản với tên, số áo, có phải chính không. / Jimmy: Ừ tôi hiểu, nhưng bạn không nghe tôi. Bạn đang nghĩ cách mô hình hóa dữ liệu. / Brian: Rõ ràng. Mọi thứ bắt đầu từ đó. / Jimmy: Vậy tạo dữ liệu tiện. / Brian: Bạn hiểu rồi— Jimmy: Chưa xong. Còn phần app? Có ListView, TextBlock cần hiện dữ liệu. Không có tập hợp để liên kết thì chúng chẳng chạy.

</template>
</Parallel>

<Parallel>
<template #en>

Brian: Um...

Jimmy: Exactly. So we may need to make a couple of, ah, tactical decisions in our object model.

Brian: You mean, we need to compromise by creating a lousy object model that's hard to work with, because we need something to bind to.

Jimmy: Unless you've got a better idea.

How can you create classes that are easy to bind to, but still have an object model that makes it easy to work with the data?

</template>
<template #vi>

Brian: Ừm... / Jimmy: Đúng. Nên có vài quyết định "chiến thuật" trong mô hình đối tượng. / Brian: Ý bạn là thỏa hiệp bằng mô hình đối tượng tệ, khó làm việc, chỉ để có thứ liên kết? / Jimmy: Trừ khi bạn có ý hay hơn.

Làm sao tạo lớp vừa dễ liên kết, vừa giữ mô hình đối tượng dễ xử lý dữ liệu?

</template>
</Parallel>

<figure id="fig-16-007" data-figs="16.7">
  <img src="/figs-vi/ch16/fig-16-007.jpg" alt="Fig. 16.7" />
  <figcaption><strong>Fig. 16.7</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — But can they agree on how to build it?<br><strong>Hình 16.7</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Nhưng họ có thống nhất được cách xây không?</figcaption>
</figure>

<figure id="fig-16-008" data-figs="16.8">
  <img src="/figs-vi/ch16/fig-16-008.jpg" alt="Fig. 16.8" />
  <figcaption><strong>Fig. 16.8</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — But can they agree on how to build it?<br><strong>Hình 16.8</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Nhưng họ có thống nhất được cách xây không?</figcaption>
</figure>

<h2><span class="hh-en">Do you design for binding or for working with data?</span> <span class="hh-vi">Thiết kế để liên kết hay để xử lý dữ liệu?</span></h2>

<Parallel>
<template #en>

You already know how important it is to build an object model that makes your data easy to work with. But what if you need to do two different things with those objects? That's one of the most common problems that you face as an app designer. Your objects need to have public properties and ObservableCollections to bind to your XAML controls. But sometimes that makes your data harder to work with, because it forces you to build an unintuitive object model that's difficult to work with.

</template>
<template #vi>

Bạn biết xây mô hình đối tượng dễ làm việc quan trọng thế nào. Nhưng nếu cần làm hai việc khác nhau với cùng đối tượng? Đó là vấn đề phổ biến nhất khi thiết kế app. Đối tượng cần thuộc tính public, ObservableCollection liên kết vào XAML. Nhưng đôi khi thế làm dữ liệu khó xử lý hơn, bắt bạn dựng mô hình phản trực giác.

</template>
</Parallel>

<figure id="fig-16-009" data-figs="16.9">
  <img src="/figs-vi/ch16/fig-16-009.jpg" alt="Fig. 16.9" />
  <figcaption><strong>Fig. 16.9</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Do you design for binding or for working with data?<br><strong>Hình 16.9</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Thiết kế để liên kết hay để xử lý dữ liệu?</figcaption>
</figure>

<h2><span class="hh-en">MVVM lets you design for binding and data</span> <span class="hh-vi">MVVM cho thiết kế vừa liên kết vừa xử lý dữ liệu</span></h2>

<Parallel>
<template #en>

Almost all apps that have a large or complex enough object model face the problem of having to either compromise the class design or compromise the objects available for binding. Luckily, there's a design pattern that app developers use to solve this problem. It's called Model-View-ViewModel (or MVVM), and it works by splitting your app into three layers: the Model to hold the data and state of the app, the View that contains the pages and controls that the user interacts with, and the ViewModel that converts the data in the Model into objects that can be bound and listens for events in the View that the model needs to know about.

</template>
<template #vi>

Hầu hết app có mô hình lớn/phức tạp đều gặp: thỏa hiệp thiết kế lớp hay thỏa hiệp đối tượng để liên kết. May có design pattern giải: Model-View-ViewModel (MVVM), chia app ba tầng: Model giữ dữ liệu, trạng thái; View chứa trang, điều khiển người dùng tương tác; ViewModel chuyển dữ liệu Model thành đối tượng liên kết được và nghe sự kiện View mà Model cần biết.

</template>
</Parallel>

<figure id="fig-16-010" data-figs="16.10">
  <img src="/figs-vi/ch16/fig-16-010.jpg" alt="Fig. 16.10" />
  <figcaption><strong>Fig. 16.10</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — MVVM lets you design for binding and data<br><strong>Hình 16.10</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — MVVM cho thiết kế vừa liên kết vừa xử lý dữ liệu</figcaption>
</figure>

<figure id="fig-16-011" data-figs="16.11">
  <img src="/figs-vi/ch16/fig-16-011.jpg" alt="Fig. 16.11" />
  <figcaption><strong>Fig. 16.11</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — MVVM lets you design for binding and data<br><strong>Hình 16.11</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — MVVM cho thiết kế vừa liên kết vừa xử lý dữ liệu</figcaption>
</figure>

<figure id="fig-16-012" data-figs="16.12">
  <img src="/figs-vi/ch16/fig-16-012.jpg" alt="Fig. 16.12" />
  <figcaption><strong>Fig. 16.12</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — MVVM lets you design for binding and data<br><strong>Hình 16.12</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — MVVM cho thiết kế vừa liên kết vừa xử lý dữ liệu</figcaption>
</figure>

<h2><span class="hh-en">Any object that the user directly interacts with goes in the View.</span> <span class="hh-vi">Mọi đối tượng người dùng trực tiếp tương tác nằm ở View.</span></h2>

<Parallel>
<template #en>

That includes pages, buttons, text, grids, StackPanels, ListViews, and any other controls that can be laid out using XAML. The controls are bound to objects in the ViewModel, and the controls' event handlers call methods in the ViewModel objects.

</template>
<template #vi>

Gồm trang, nút, chữ, lưới, StackPanel, ListView và mọi điều khiển bố cục bằng XAML. Điều khiển liên kết đối tượng ViewModel, handler gọi phương thức ViewModel.

</template>
</Parallel>

<h2><span class="hh-en">The ViewModel has the properties that can bind to the controls in the View.</span> <span class="hh-vi">ViewModel có thuộc tính liên kết với điều khiển trong View.</span></h2>

<Parallel>
<template #en>

The properties in the view get their data from the objects in the Model, convert that data into a form that the View's controls can understand, and notify the View when the data changes.

</template>
<template #vi>

Thuộc tính trong View lấy dữ liệu từ đối tượng Model, chuyển thành dạng điều khiển View hiểu được, báo View khi đổi.

</template>
</Parallel>

<h2><span class="hh-en">All of the objects that hold the state of the app live in the Model.</span> <span class="hh-vi">Mọi đối tượng giữ trạng thái ứng dụng nằm ở Model.</span></h2>

<Parallel>
<template #en>

This is where your app keeps its data. The ViewModel calls the properties and methods in the Model. If there are objects that change over the course of the app's lifetime, or if data needs to be saved or loaded from files, those things go here.

MVVM is a pattern that uses the existing tools you already have, just like the callback and Observer patterns in the last chapter.

The ViewModel is like the plumbing that connects the objects in the View to the objects in the Model, using tools you already know how to work with.

</template>
<template #vi>

Đây là chỗ app giữ dữ liệu. ViewModel gọi thuộc tính, phương thức của Model. Đối tượng đổi trong vòng đời, hay dữ liệu cần lưu/tải tệp, đều ở đây.

MVVM dùng công cụ có sẵn, như callback, Observer chương trước.

ViewModel như hệ ống nối đối tượng View với Model bằng công cụ bạn đã quen.

</template>
</Parallel>

<h2><span class="hh-en">Use the MVVM pattern to start building the basketball roster app</span> <span class="hh-vi">Dùng MVVM bắt đầu xây ứng dụng danh sách cầu thủ</span></h2>

<Parallel>
<template #en>

Create a new Windows Store app and make sure it's called BasketballRoster (because we'll be using the namespace BasketballRoster in the code, and this will make sure your code matches what's on the next few pages).

</template>
<template #vi>

Tạo ứng dụng Windows Store tên BasketballRoster (code dùng namespace BasketballRoster, đặt tên này để khớp mấy trang sau).

</template>
</Parallel>

<figure id="fig-16-013" data-figs="16.13">
  <img src="/figs-vi/ch16/fig-16-013.jpg" alt="Fig. 16.13" />
  <figcaption><strong>Fig. 16.13</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Use the MVVM pattern to start building the basketball roster app<br><strong>Hình 16.13</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Dùng MVVM bắt đầu xây ứng dụng danh sách cầu thủ</figcaption>
</figure>

<h2><span class="hh-en">Create the Model, View, and ViewModel folders in the project.</span> <span class="hh-vi">Tạo thư mục Model, View, ViewModel.</span></h2>

<Parallel>
<template #en>

Right-click on the project in the Solution Explorer and choose New Folder from the Add menu:

</template>
<template #vi>

Chuột phải dự án trong Solution Explorer chọn New Folder từ Add:

</template>
</Parallel>

<figure id="fig-16-014" data-figs="16.14">
  <img src="/figs-vi/ch16/fig-16-014.jpg" alt="Fig. 16.14" />
  <figcaption><strong>Fig. 16.14</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Create the Model, View, and ViewModel folders in the project.<br><strong>Hình 16.14</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Tạo thư mục Model, View, ViewModel.</figcaption>
</figure>

<figure id="fig-16-015" data-figs="16.15">
  <img src="/figs-vi/ch16/fig-16-015.jpg" alt="Fig. 16.15" />
  <figcaption><strong>Fig. 16.15</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Create the Model, View, and ViewModel folders in the project.<br><strong>Hình 16.15</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Tạo thư mục Model, View, ViewModel.</figcaption>
</figure>

<figure id="fig-16-016" data-figs="16.16">
  <img src="/figs-vi/ch16/fig-16-016.jpg" alt="Fig. 16.16" />
  <figcaption><strong>Fig. 16.16</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Create the Model, View, and ViewModel folders in the project.<br><strong>Hình 16.16</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Tạo thư mục Model, View, ViewModel.</figcaption>
</figure>

<figure id="fig-16-017" data-figs="16.17">
  <img src="/figs-vi/ch16/fig-16-017.jpg" alt="Fig. 16.17" />
  <figcaption><strong>Fig. 16.17</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Create the Model, View, and ViewModel folders in the project.<br><strong>Hình 16.17</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Tạo thư mục Model, View, ViewModel.</figcaption>
</figure>

<Parallel>
<template #en>

We added an underscore to the beginning of the name of the \_players field. Adding an underscore to the beginning of private We're going to use it throughout this chapter so you can get used to seeing it.

</template>
<template #vi>

Ta thêm gạch dưới đầu trường _players, dùng xuyên chương để quen mắt. / Thêm gạch dưới đầu tên private

</template>
</Parallel>

<figure id="fig-16-018" data-figs="16.18">
  <img src="/figs-vi/ch16/fig-16-018.jpg" alt="Fig. 16.18" />
  <figcaption><strong>Fig. 16.18</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Create the Model, View, and ViewModel folders in the project.<br><strong>Hình 16.18</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Tạo thư mục Model, View, ViewModel.</figcaption>
</figure>

<figure id="fig-16-019" data-figs="16.19">
  <img src="/figs-vi/ch16/fig-16-019.jpg" alt="Fig. 16.19" />
  <figcaption><strong>Fig. 16.19</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Create the Model, View, and ViewModel folders in the project.<br><strong>Hình 16.19</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Tạo thư mục Model, View, ViewModel.</figcaption>
</figure>

<h2><span class="hh-en">Start building the model by adding the Player class.</span> <span class="hh-vi">Bắt đầu Model bằng lớp Player.</span></h2>

<Parallel>
<template #en>

Right-click on the Model folder and add a class called Player. When you add a class into a folder, the IDE updates the namespace to add the folder name to the end. Here's the Player class:

</template>
<template #vi>

Chuột phải Model thêm lớp Player. IDE tự nối tên thư mục vào namespace. Player:

</template>
</Parallel>

<figure id="fig-16-020" data-figs="16.20">
  <img src="/figs-vi/ch16/fig-16-020.jpg" alt="Fig. 16.20" />
  <figcaption><strong>Fig. 16.20</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Start building the model by adding the Player class.<br><strong>Hình 16.20</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Bắt đầu Model bằng lớp Player.</figcaption>
</figure>

```
Player Name: string Number: int Starter: bool Roster TeamName: string Players: IEnumerable<string> namespace BasketballRoster.Model { class Player { public string Name { get; private set; } public int Number { get; private set; } public bool Starter { get; private set; } public Player(string name, int number, bool starter) { Name = name; Number = number; Starter = starter; } } } namespace BasketballRoster.Model { class Roster { public string TeamName { get; private set; } private readonly List<Player> _players = new List<Player>(); public IEnumerable<Player> Players { get { return new List<Player>(_players); } } public Roster(string teamName, IEnumerable<Player> players) { TeamName = teamName; _players.AddRange(players); } } } Finish the model by adding the Roster class Next, add the Roster class to the Model folder. Here's the code for it. 3 Your Model folder should now look like this: When you add a class file into a folder, the IDE adds the folder name to the namespace. These classes are small because they're only concerned with keeping track of which players are in each roster. None of the classes in the Model are concerned with displaying the data, just managing it. fields is a very common naming convention. The _ tells you that this field is private. Different classes concerned with different things? This sounds familiar...
```

<Parallel>
<template #en>

We'll add the view on the next page

</template>
<template #vi>

Ta thêm View ở trang sau

</template>
</Parallel>

<h2><span class="hh-en">Add the main page to the View folder.</span> <span class="hh-vi">Thêm trang chính vào View.</span></h2>

<Parallel>
<template #en>

Right-click on the View folder and add a new Basic Page called LeaguePage.xaml. You'll be prompted to add missing pages and will need to rebuild the solution, just like when you replace MainPage.xaml with a new Basic Page. Edit the XAML and give the page the title "Head First Basketball Conference" by changing the AppName static resource (as usual). We're not going to use MainPage.xaml, so you'll delete it in the next step.

</template>
<template #vi>

Chuột phải View thêm Basic Page LeaguePage.xaml. IDE nhắc thêm tệp thiếu, rebuild như khi thay MainPage. Sửa XAML đặt tiêu đề "Head First Basketball Conference" qua AppName. Không dùng MainPage.xaml, xóa ở bước sau.

</template>
</Parallel>

<figure id="fig-16-021" data-figs="16.21">
  <img src="/figs-vi/ch16/fig-16-021.jpg" alt="Fig. 16.21" />
  <figcaption><strong>Fig. 16.21</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Add the main page to the View folder.<br><strong>Hình 16.21</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Thêm trang chính vào View.</figcaption>
</figure>

<h2><span class="hh-en">Delete the main page and replace it with your new LeaguePage.xaml page.</span> <span class="hh-vi">Xóa trang chính thay bằng LeaguePage.xaml.</span></h2>

<Parallel>
<template #en>

Delete the MainPage.xaml file from the project. Now try rebuilding your project-you'll get an error:

Double-click on the error to jump to the line that broke when you deleted MainPage.xaml:

Wait a minute, you know what that code does! You modified it when you built the app for Jimmy. It's looking for a MainPage class to navigate to when the app launches, but you just deleted the XAML file that defines that class. No problem! Just specify the class that you want to launch:

Hmm, that's strange. You added the LeaguePage to the project, but it's not being recognized. That's because you added it to a folder, so the IDE added it to the View namespace. So all you need to do is specify the namespace when you refer to the class:

Now try rebuilding your app. It compiles! You can run it to see your new main page show up.

</template>
<template #vi>

Xóa MainPage.xaml. Rebuild gặp lỗi: / Nhấp đúp lỗi nhảy dòng hỏng:

Khoan, bạn biết đoạn này! Sửa khi xây app cho Jimmy: tìm MainPage để điều hướng lúc khởi động, mà bạn vừa xóa XAML định nghĩa nó. Dễ! Chỉ định lớp cần khởi động:

Hmm, lạ, thêm LeaguePage không nhận? Vì nằm trong thư mục nên IDE đặt namespace View. Chỉ cần ghi namespace:

Rebuild biên dịch được, chạy thấy trang chính mới.

</template>
</Parallel>

<figure id="fig-16-022" data-figs="16.22">
  <img src="/figs-vi/ch16/fig-16-022.jpg" alt="Fig. 16.22" />
  <figcaption><strong>Fig. 16.22</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Delete the main page and replace it with your new LeaguePage.xaml page.<br><strong>Hình 16.22</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Xóa trang chính thay bằng LeaguePage.xaml.</figcaption>
</figure>

<figure id="fig-16-023" data-figs="16.23">
  <img src="/figs-vi/ch16/fig-16-023.jpg" alt="Fig. 16.23" />
  <figcaption><strong>Fig. 16.23</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Delete the main page and replace it with your new LeaguePage.xaml page.<br><strong>Hình 16.23</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Xóa trang chính thay bằng LeaguePage.xaml.</figcaption>
</figure>

<figure id="fig-16-024" data-figs="16.24">
  <img src="/figs-vi/ch16/fig-16-024.jpg" alt="Fig. 16.24" />
  <figcaption><strong>Fig. 16.24</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Delete the main page and replace it with your new LeaguePage.xaml page.<br><strong>Hình 16.24</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Xóa trang chính thay bằng LeaguePage.xaml.</figcaption>
</figure>

<h2><span class="hh-en">User controls let you create your own controls</span> <span class="hh-vi">User control cho tự tạo điều khiển</span></h2>

<Parallel>
<template #en>

Take a look at the basketball roster program that you're building. Each team gets an identical set of controls: a TextBlock, another TextBlock, a ListView, another TextBlock, and another ListView, all wrapped up by a StackPanel inside a Border. Do we really need to add two identical sets of controls to the page? What if we want to add a third and fourth team-that's going to mean a whole lot of duplication. And that's where user controls come in. A user control is a class that you can use to create your own controls. You use XAML and code-behind to build a user control, just like you do when you build a page. Let's get started and add a user control to your BasketballRoster project.

</template>
<template #vi>

Nhìn app danh sách bóng rổ: mỗi đội bộ điều khiển giống hệt: TextBlock, TextBlock, ListView, TextBlock, ListView bọc StackPanel trong Border. Có cần thêm hai bộ y hệt? Thêm đội ba, tư thì lặp quá. Đó là lúc user control vào: lớp tự tạo điều khiển, dùng XAML + code-behind như trang. Thêm user control vào BasketballRoster.

</template>
</Parallel>

<h2><span class="hh-en">Add a new user control to your View folder. 1</span> <span class="hh-vi">Thêm user control vào View. 1</span></h2>

<Parallel>
<template #en>

Right-click on the View folder and add a new item. Choose the dialog and call it RosterControl.xaml.

</template>
<template #vi>

Chuột phải View thêm item mới, chọn User Control đặt RosterControl.xaml.

</template>
</Parallel>

<figure id="fig-16-025" data-figs="16.25">
  <img src="/figs-vi/ch16/fig-16-025.jpg" alt="Fig. 16.25" />
  <figcaption><strong>Fig. 16.25</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Add a new user control to your View folder. 1<br><strong>Hình 16.25</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Thêm user control vào View. 1</figcaption>
</figure>

<h2><span class="hh-en">Look at the code-behind for the new user control. 2</span> <span class="hh-vi">Xem code-behind user control. 2</span></h2>

<Parallel>
<template #en>

Open up RosterControl.xaml.cs. Your new control extends the UserControl base class. Any code-behind that defines the user control's behavior goes here.

</template>
<template #vi>

Mở RosterControl.xaml.cs. Control mới kế thừa UserControl. Code-behind định nghĩa hành vi ở đây.

</template>
</Parallel>

<h2><span class="hh-en">Look at the XAML for the new user control. 3</span> <span class="hh-vi">Xem XAML user control. 3</span></h2>

<Parallel>
<template #en>

The IDE added a user control with an empty &lt;Grid&gt;. Your XAML will go here.

Before you flip the page, see if you can figure out what XAML should go into the new RosterControl by looking at the screenshot of the program that you're building.

- ≥ ≥ It will have a &lt;StackPanel&gt; to stack up the controls that live inside a blue &lt;Border&gt;. Can you figure out which property gives a Border control rounded corners?
- ≥ ≥ It has two ListView controls that display data for players, so it also needs a &lt;UserControl.Resources&gt; section that contains a DataTemplate. We called it PlayerItemTemplate.
- ≥ ≥ Bind the ListView items to properties called Starters and Bench, and the top TextBlock to a property called TeamName.

</template>
<template #vi>

IDE thêm user control với &lt;Grid&gt; rỗng, XAML vào đây.

Trước khi lật, đoán XAML cho RosterControl từ ảnh chụp:

- ≥ ≥ Có &lt;StackPanel&gt; xếp điều khiển trong &lt;Border&gt; xanh. Thuộc tính nào bo góc Border?
- ≥ ≥ Hai ListView hiện cầu thủ, cần &lt;UserControl.Resources&gt; chứa DataTemplate tên PlayerItemTemplate.
- ≥ ≥ Liên kết ListView với Starters, Bench; TextBlock trên với TeamName.

</template>
</Parallel>

<Parallel>
<template #en>

- ≥ ≥ The Border control lives inside a &lt;Grid&gt; with a single row that has Height="Auto" to keep it from expanding past the bottom of the ListView controls to fill up the entire page.

</template>
<template #vi>

- ≥ ≥ Border nằm trong &lt;Grid&gt; một hàng Height="Auto" để không giãn quá đáy ListView lấp trang.

</template>
</Parallel>

<figure id="fig-16-026" data-figs="16.26">
  <img src="/figs-vi/ch16/fig-16-026.jpg" alt="Fig. 16.26" />
  <figcaption><strong>Fig. 16.26</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Look at the XAML for the new user control. 3<br><strong>Hình 16.26</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Xem XAML user control. 3</figcaption>
</figure>

<Parallel>
<template #en>

UserControl is a base class that gives you a way to encapsulate controls that are related to each other, and lets you build logic that defines the behavior of the control.

</template>
<template #vi>

UserControl là lớp cơ sở đóng gói điều khiển liên quan, cho xây logic hành vi.

</template>
</Parallel>

<h2><span class="hh-en">"Teach a man to fish..."</span> <span class="hh-vi">"Dạy người ta câu cá..."</span></h2>

<Parallel>
<template #en>

We're nearing the end of the book, so we want to challenge you with problems that are similar to ones you'll face in the real world. A good programmer takes a lot of educated guesses, so we're giving you barely enough information about how a UserControl works. You don't even have binding set up, so you won't see data in the designer! How much of the XAML can you build before you flip the page to see the code for RosterControl?

</template>
<template #vi>

Sách sắp xong, muốn thử bạn với bài giống thực tế. Lập trình viên giỏi đoán có học; ta chỉ đưa vừa đủ về UserControl. Chưa có binding, designer không hiện dữ liệu! Xây được bao nhiêu XAML trước khi lật xem code?

</template>
</Parallel>

<h2><span class="hh-en">Finish the RosterControl XAML. 4</span> <span class="hh-vi">Hoàn thiện XAML RosterControl. 4</span></h2>

<Parallel>
<template #en>

Here's the code for the RosterControl user control that you added to the View folder. Did you notice how we gave you properties for binding, but no data context? That should make sense. The two controls on the page show different data, so the page will set different data contexts for each of them.

</template>
<template #vi>

Đây là code RosterControl trong View. Để ý ta đưa thuộc tính liên kết nhưng không data context — hợp lý: hai control trên trang hiện dữ liệu khác nhau, trang đặt data context riêng.

</template>
</Parallel>

```
<UserControl x:Class="BasketballRoster.View.RosterControl" xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation" xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml" xmlns:local="using:BasketballRoster.View" xmlns:d="http://schemas.microsoft.com/expression/blend/2008" xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006" mc:Ignorable="d" d:DesignHeight="300" d:DesignWidth="400"> <UserControl.Resources> <DataTemplate x:Key="PlayerItemTemplate"> <TextBlock Style="{StaticResource ItemTextStyle}"> <Run Text="{Binding Name}"/> <Run Text=" #"/> <Run Text="{Binding Number}"/> </TextBlock> </DataTemplate> </UserControl.Resources> <Grid> <Grid.RowDefinitions> <RowDefinition Height="Auto"/> </Grid.RowDefinitions> <Border BorderThickness="2" BorderBrush="Blue" CornerRadius="6" Margin="0,0,40,0"> <StackPanel Margin="20"> <TextBlock Text="{Binding TeamName}" Style="{StaticResource HeaderTextStyle}"/> <TextBlock Text="Starting Players" Style="{StaticResource GroupHeaderTextStyle}" Margin="0,20,0,0"/> <ListView ItemsSource="{Binding Starters}" ItemTemplate="{StaticResource PlayerItemTemplate}" Margin="0,20,0,0"/> <TextBlock Text="Bench Players" Style="{StaticResource GroupHeaderTextStyle}" Margin="0,20,0,0"/> <ListView ItemsSource="{Binding Bench}" ItemTemplate="{StaticResource PlayerItemTemplate}" Margin="0,20,0,0"/> </StackPanel> </Border> </Grid> </UserControl> Here's the template for the items in the ListView controls. Each line has a single TextBlock with three runs to display the player's name and number. You already know that controls change size based on their Height and Width properties. You can change these numbers to alter how the control is displayed in the IDE's Designer window when you're modifying it. You can use the CornerRadius property to give a Border rounded corners. Both ListView controls use the same template defined as a static resource.
```

<figure id="fig-16-027" data-figs="16.27">
  <img src="/figs-vi/ch16/fig-16-027.jpg" alt="Fig. 16.27" />
  <figcaption><strong>Fig. 16.27</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Finish the RosterControl XAML. 4<br><strong>Hình 16.27</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Hoàn thiện XAML RosterControl. 4</figcaption>
</figure>

<figure id="fig-16-028" data-figs="16.28">
  <img src="/figs-vi/ch16/fig-16-028.jpg" alt="Fig. 16.28" />
  <figcaption><strong>Fig. 16.28</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Finish the RosterControl XAML. 4<br><strong>Hình 16.28</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Hoàn thiện XAML RosterControl. 4</figcaption>
</figure>

<figure id="fig-16-029" data-figs="16.29">
  <img src="/figs-vi/ch16/fig-16-029.jpg" alt="Fig. 16.29" />
  <figcaption><strong>Fig. 16.29</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Finish the RosterControl XAML. 4<br><strong>Hình 16.29</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Hoàn thiện XAML RosterControl. 4</figcaption>
</figure>

```
v namespace BasketballRoster.ViewModel { using Model; using System.Collections.ObjectModel; class LeagueViewModel { public RosterViewModel BriansTeam { get; private set; } public RosterViewModel JimmysTeam { get; private set; } public LeagueViewModel() { Roster briansRoster = new Roster("The Bombers", GetBomberPlayers()); BriansTeam = new RosterViewModel(briansRoster); Roster jimmysRoster= new Roster("The Amazins", GetAmazinPlayers()); JimmysTeam = new RosterViewModel(jimmysRoster); } private IEnumerable<Player> GetBomberPlayers() { List<Player> bomberPlayers = new List<Player>() { new Player("Brian", 31, true), new Player("Lloyd", 23, true), new Player("Kathleen",6, true), new Player("Mike", 0, true), new Player("Joe", 42, true), new Player("Herb",32, false), new Player("Fingers",8, false), }; return bomberPlayers; } private IEnumerable<Player> GetAmazinPlayers() { List<Player> amazinPlayers = new List<Player>() { new Player("Jimmy",42, true), new Player("Henry",11, true), new Player("Bob",4, true), new Player("Lucinda", 18, true), new Player("Kim", 16, true), new Player("Bertha", 23, false), new Player("Ed",21, false), }; return amazinPlayers; } } } namespace BasketballRoster.ViewModel { class PlayerViewModel { public string Name { get; private set; } public int Number { get; private set; } public PlayerViewModel(string name, int number) { Name = name; Number = number; } } } The ViewModel for the BasketballRoster app has three classes: LeagueViewModel, PlayerViewModel, and RosterViewModel. They all live in the ViewModel folder. This private method generates dummy data for the Bombers by creating a new List of Player objects. You use classes from the View to store your data, which is why this method returns Player objects and not PlayerViewModel objects. LeagueViewModel exposes RosterViewModel objects that a RosterControl can use as its data context. It creates the Roster model object for the RosterViewModel to use. Here's the PlayerViewModel. It's just a simple data object with properties for the data template to bind to. Dummy data typically goes in the ViewModel because the state of an MVVM application is managed using instances of the Model classes that are encapsulated inside the ViewModel objects. If you left out the using Model; line then you'd have to use Model.Roster instead of Roster everywhere.
```

```
namespace BasketballRoster.ViewModel { using Model; using System.Collections.ObjectModel; using System.ComponentModel; class RosterViewModel : INotifyPropertyChanged { public ObservableCollection<PlayerViewModel> Starters { get; private set; } public ObservableCollection<PlayerViewModel> Bench { get; private set; } private Roster _roster; private string _teamName; public string TeamName { get { return _teamName; } set { _teamName = value; OnPropertyChanged("TeamName"); } } public RosterViewModel(Roster roster) { _roster = roster; Starters = new ObservableCollection<PlayerViewModel>(); Bench = new ObservableCollection<PlayerViewModel>(); TeamName = _roster.TeamName; UpdateRosters(); } private void UpdateRosters() { var startingPlayers = from player in _roster.Players where player.Starter select player; Starters.Clear(); foreach (Player player in startingPlayers) Starters.Add(new PlayerViewModel(player.Name, player.Number)); var benchPlayers = from player in _roster.Players where player.Starter == false select player; Bench.Clear(); foreach (Player player in benchPlayers) Bench.Add(new PlayerViewModel(player.Name, player.Number)); } public event PropertyChangedEventHandler PropertyChanged; protected void OnPropertyChanged(string propertyName) { PropertyChangedEventHandler propertyChanged = PropertyChanged; if (propertyChanged != null) propertyChanged(this, new PropertyChangedEventArgs(propertyName)); } } } This LINQ query finds all the starting players and adds them to the Starters ObservableCollection property. Here's a similar LINQ query to find the bench players. Whenever the TeamName property changes, the RosterViewModel fires off a PropertyChanged event so any object bound to it will get updated. This is where the app stores its state-in Roster objects encapsulated inside the ViewModel. The rest of the class translates the Model data into properties that the View can bind to. In a typical MVVM app, only classes in the ViewModel implement INotifyPropertyChanged because those are the only objects that XAML controls are bound to.
```

<Parallel>
<template #en>

Isn't a user control basically just a way to split your XAML across a few files?

</template>
<template #vi>

User control chẳng phải chỉ cách chia XAML ra vài tệp thôi sao?

</template>
</Parallel>

<h2><span class="hh-en">User controls are fully functional controls that you build.</span> <span class="hh-vi">User control là điều khiển đầy đủ chức năng do bạn tự xây.</span></h2>

<Parallel>
<template #en>

And like every other control, a user control is an object-in this case, an object that extends the UserControl base class, which gives you familiar properties like Height and Visibility, and routed events like Tapped and PointerEntered. You can also add your own properties, and you can use the other XAML controls to make very intricate, even visually stunning, user interfaces. But most importantly, a user control lets you encapsulate those other controls into a single XAML control that you can reuse.

</template>
<template #vi>

Như mọi điều khiển, user control là đối tượng kế thừa UserControl, có Height, Visibility, routed Tapped, PointerEntered. Thêm thuộc tính riêng, lắp điều khiển XAML thành giao diện phức tạp, đẹp mắt. Quan trọng nhất: đóng gói các điều khiển thành một control tái dùng.

</template>
</Parallel>

<figure id="fig-16-030" data-figs="16.30">
  <img src="/figs-vi/ch16/fig-16-030.jpg" alt="Fig. 16.30" />
  <figcaption><strong>Fig. 16.30</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — User controls are fully functional controls that you build.<br><strong>Hình 16.30</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — User control là điều khiển đầy đủ chức năng do bạn tự xây.</figcaption>
</figure>

<Parallel>
<template #en>

Wait a minute...this stuff about encapsulation and separating objects into layers sounds really familiar. Does this have something to do with separation of concerns?

</template>
<template #vi>

Khoan... chuyện đóng gói, chia tầng nghe quen quá. Có liên quan tách biệt trách nhiệm không?

</template>
</Parallel>

<figure id="fig-16-031" data-figs="16.31">
  <img src="/figs-vi/ch16/fig-16-031.jpg" alt="Fig. 16.31" />
  <figcaption><strong>Fig. 16.31</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — User controls are fully functional controls that you build.<br><strong>Hình 16.31</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — User control là điều khiển đầy đủ chức năng do bạn tự xây.</figcaption>
</figure>

<h2><span class="hh-en">That's right! The Model, View, and ViewModel divide up the concerns of the program.</span> <span class="hh-vi">Đúng! Model, View, ViewModel chia trách nhiệm chương trình.</span></h2>

<Parallel>
<template #en>

One of the most challenging parts of designing a large, robust app is choosing which objects do what. There are an almost infinite number of ways to design your app. That's great, because it means that C# gives you flexible tools to work with. But it's also a challenge, because today's decisions can make tomorrow's changes very difficult to manage. MVVM helps you separate the concerns about the data in your app from the concerns about its UI. This makes it easier to design your app by helping you figure out exactly where data goes and where UI elements go, and by giving you patterns to help connect them together.

When a change to one class requires changes to two more, which then require more changes to additional classes, there's a name for that. Programmers call it "shotgun surgery," and it's very frustrating-especially when you're in a hurry.

</template>
<template #vi>

Phần khó khi thiết kế app lớn, vững là quyết định đối tượng nào làm gì. Cách vô hạn — C# linh hoạt, nhưng quyết định hôm nay gây khó sửa ngày mai. MVVM tách trách nhiệm dữ liệu khỏi UI, chỉ rõ dữ liệu ở đâu, UI ở đâu, cách nối. / Khi sửa một lớp kéo sửa hai lớp nữa rồi lại kéo nữa, gọi là "phẫu thuật shotgun" — rất bực, nhất là vội.

</template>
</Parallel>

<figure id="fig-16-032" data-figs="16.32">
  <img src="/figs-vi/ch16/fig-16-032.jpg" alt="Fig. 16.32" />
  <figcaption><strong>Fig. 16.32</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — That's right! The Model, View, and ViewModel divide up the concerns of the program.<br><strong>Hình 16.32</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Đúng! Model, View, ViewModel chia trách nhiệm chương trình.</figcaption>
</figure>

<Parallel>
<template #en>

Separation of concerns is a great way to prevent problems like that, and MVVM is a very useful tool to help you separate some important things that almost every app is concerned with.

Q:So what's stopping me from putting controls in the ViewModel or ObservableCollections in the Model?

A:Nothing at all-except that once you do, you're no longer using the MVVM pattern. Classes like controls and pages are concerned with displaying the data. If you put them in the View, that makes it easier for you to manage your codebase as your app grows larger. When you trust the MVVM pattern today, your life is better tomorrow because your code is easier to manage.

- Q:I still don't get what state means.

A:When people talk about state they mean the objects in memory that determine how your app functions: the text in a text editor, the location of the enemies and player and the score in a video game, the values of the cells in a spreadsheet. This is actually a tough concept to wrap your brain around, because it's sometimes difficult to say "this object is part of the state" and "that object isn't." One of the goals of the next project in this chapter is to help you get a practical, realistic handle on what state really means.

</template>
<template #vi>

Tách biệt trách nhiệm ngừa lỗi ấy, MVVM tách mối quan tâm gần như mọi app.

Hỏi: Sao không đặt điều khiển vào ViewModel, ObservableCollection vào Model?

Đ: Được chứ, nhưng thế là không còn MVVM. Điều khiển, trang lo hiển thị; đặt ở View dễ quản lý khi app lớn. Tin MVVM hôm nay, ngày mai dễ sống hơn.

- Hỏi: State là gì vậy?

Đ: Đối tượng trong bộ nhớ quyết định app chạy: chữ trong editor, vị trí địch, người chơi, điểm trong game, giá ô bảng tính. Khái niệm khó nắm vì đôi khi khó nói "cái này thuộc state", "cái kia không". Một mục tiêu dự án tới là nắm state thực tế.

</template>
</Parallel>

<Parallel>
<template #en>

- Q:Why do I need using Model; at the top of my ViewModel classes?

A:When you created classes in the Model folder, the IDE automatically created them in the BasketballRoster.Model namespace. The dot in the middle of that namespace means that Model is underneath BasketballRoster. Any other class in a namespace under BasketballRoster can access classes in Model by either adding Model. to the beginning or adding a using line. Outside the BasketballRoster namespace, classes will need to add using BasketballRoster.Model; instead.

Q:Can my user control contain other controls?

A:Yes, it can. You can add content, just like you add content to any other control:

&lt;view:RosterControl&gt; &lt;TextBlock&gt;Hello!&lt;/TextBlock&gt; &lt;/view:RosterControl&gt;

</template>
<template #vi>

- Hỏi: Sao ViewModel cần using Model; đầu tệp?

Đ: Lớp trong Model folder có namespace BasketballRoster.Model. Dấu chấm nghĩa Model nằm dưới BasketballRoster. Lớp trong namespace dưới BasketballRoster dùng được bằng thêm Model. hoặc using. Ngoài BasketballRoster thì using BasketballRoster.Model;.

Hỏi: User control chứa điều khiển khác được không?

Đ: Được, thêm nội dung như control khác:

&lt;view:RosterControl&gt; &lt;TextBlock&gt;Hello!&lt;/TextBlock&gt; &lt;/view:RosterControl&gt;

</template>
</Parallel>

<Parallel>
<template #en>

This sets the Content property of the user control to the TextBlock object. But if you try doing this, your RosterControl will suddenly be replaced with a TextBlock!

Adding a &lt;UserControl. ContentTemplate&gt; section to your UserControl's XAML fixes this. Stick a DataTemplate in that section with the XAML for your control. This line:

&lt;ContentPresenter Content="{TemplateBinding Content}"/&gt; will be replaced with the contents.

Q:I keep seeing a triangle with an exclamation point on my page. What's that about?

A:The IDE's XAML designer is a pretty sophisticated piece of machinery. It works so well that we sometimes forget just how much work it has to do to display a page and update it as we modify the XAML. Now that the BasketballRoster program is finished, the designer shows you the dummy data for both teams. But wait a minute-isn't that dummy data created in private methods in the ViewModel? That means the designer must be running those methods every time it updates the page. So in order for it to be able to run properly, those methods have to be compiled. If you modify the controls that are on the page, then the latest C# code, hasn't been compiled yet, so the designer is telling you that the page that it's displaying may be out of date. Rebuild the code and the exclamation points usually disappear.

</template>
<template #vi>

Đặt Content của user control thành TextBlock, nhưng RosterControl sẽ bị thay bằng TextBlock! / Thêm &lt;UserControl.ContentTemplate&gt; với DataTemplate chứa XAML control, dòng &lt;ContentPresenter Content="{TemplateBinding Content}"/&gt; sẽ thay bằng nội dung.

Hỏi: Sao trang hiện tam giác dấu chấm than?

Đ: Designer XAML rất tinh vi, chạy cả phương thức private trong ViewModel để hiện dữ liệu giả. Đổi điều khiển mà code C# chưa build thì designer báo trang có thể lỗi thời. Rebuild là hết.

</template>
</Parallel>

<Parallel>
<template #en>

Q:The BasketballRoster app I just built only has dummy data that's created when it starts up. What if I want to add a feature to modify the data in the Model-how would that work?

A:Let's say you wanted to modify your BasketballRoster program to let Jimmy and Brian trade players. You already know that the ListView controls in the View are bound to ObservableCollection objects, so the ViewModel communicates with the View using PropertyChanged and CollectionChanged events. And you can have the Model communicate with the ViewModel in exactly the same way. You could add an event, RosterUpdated, to the Roster object. The RosterViewModel would listen to that event, and its event handler would refresh the Starters and Bench collections, which would then fire off CollectionChanged events, which would update the ListView controls.

</template>
<template #vi>

Hỏi: App BasketballRoster chỉ có dữ liệu giả lúc khởi động. Thêm tính năng sửa dữ liệu Model thế nào?

Đ: Giả sử cho Jimmy, Brian đổi cầu thủ. ListView trong View liên kết ObservableCollection, ViewModel dùng PropertyChanged, CollectionChanged. Model báo ViewModel y hệt: thêm sự kiện RosterUpdated vào Roster, RosterViewModel nghe, làm mới Starters, Bench → bắn CollectionChanged → cập nhật ListView.

</template>
</Parallel>

<Parallel>
<template #en>

Events are a good way for the Model to communicate to the rest of the app because the Model doesn't need to know if any other classes are listening to the event. It can go about its business managing the state, and let some other class worry about getting input and updating the user interface because it's decoupled from the classes in the ViewModel and the View.

When you trust the MVVM pattern today, your project will be better tomorrow, because your app's code will be easier to manage.

</template>
<template #vi>

Sự kiện giúp Model báo phần còn lại mà không cần biết ai nghe; cứ lo quản lý state, lớp khác lo input, UI vì tách khỏi ViewModel, View.

Tin MVVM hôm nay, dự án ngày mai dễ quản lý hơn.

</template>
</Parallel>

<figure id="fig-16-033" data-figs="16.33">
  <img src="/figs-vi/ch16/fig-16-033.jpg" alt="Fig. 16.33" />
  <figcaption><strong>Fig. 16.33</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — That's right! The Model, View, and ViewModel divide up the concerns of the program.<br><strong>Hình 16.33</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Đúng! Model, View, ViewModel chia trách nhiệm chương trình.</figcaption>
</figure>

<h2><span class="hh-en">Model:</span> <span class="hh-vi">Model:</span></h2>

<Parallel>
<template #en>

I'm not quite sure why we're even having this discussion. Where would you be without me? I've got the data; I've got the important logic that determines how the app works. Without me, you'd have nothing to do.

Well, as far as you're concerned, I may as well be.

You wouldn't dare.

Now you know why I only speak to you through events. You're just so annoying!

Of course I do! If I didn't encapsulate my data, who knows what damage you might cause?

Absolutely! I don't trust anything except my own private methods to manage my data; otherwise, the whole state of our app could go haywire. But I'm not the only one who plays this game! Why don't you ever let me talk to the View? He seems like a good guy.

</template>
<template #vi>

Tôi chẳng hiểu sao còn tranh. Thiếu tôi anh ở đâu? Dữ liệu và logic quyết định app đều ở tôi. / Với anh thì tôi cũng như vậy thôi. / Anh dám! / Nên biết sao tôi chỉ nói với anh qua sự kiện. Anh phiền quá! / Đương nhiên! Không đóng gói dữ liệu thì ai biết anh gây thiệt gì? / Chuẩn! Tôi chỉ tin phương thức private mình quản lý dữ liệu, không thì state hỗn loạn. Nhưng tôi không phải người duy nhất! Sao không cho tôi nói chuyện với View? Anh ấy có vẻ tử tế.

</template>
</Parallel>

<Parallel>
<template #en>

How dare you! Why, raise PropertyChanged events? No self-respecting Model has ever raised a PropertyChanged event! I'm insulted you'd even suggest I'm concerned with anything but data. What kind of layer do you think I am?

Tonight's talk: A Model and a ViewModel have a heated debate over the critical issue of the day, "Who's needed more?"

</template>
<template #vi>

Cả dám! Sao lại bắn PropertyChanged? Model tự trọng nào làm vậy! Tôi bị xúc phạm khi bị nghĩ lo gì ngoài dữ liệu. Anh tưởng tôi là tầng gì?

Tối nay: Model và ViewModel tranh "Ai cần hơn ai?"

</template>
</Parallel>

<h2><span class="hh-en">ViewModel:</span> <span class="hh-vi">ViewModel:</span></h2>

<Parallel>
<template #en>

There you go again, thinking that you're the center of the universe.

Ha! What would happen if I decided to stay home?

Try me! Without me, you'd be useless. The View would have no idea how to talk to you. The controls would be empty, and the user would be left in the dark.

You know what? Let's talk about that for a minute. Why is it that you can't even let me see your internals? You only expose methods and properties to me, and you'll only ever send me messages through event arguments.

It sounds like someone has trust issues.

You barely even speak the same language as the View! I've never seen you fire a PropertyChanged event-in fact, I don't think any of your objects even implement INotifyPropertyChanged.

</template>
<template #vi>

Lại tự cho mình trung tâm vũ trụ. / Ha! Nếu tôi nghỉ một ngày thì sao? / Thử đi! Thiếu tôi anh vô dụng. View không biết nói chuyện với anh, điều khiển rỗng, người dùng bơ vơ. / Nói về chuyện đó một chút: sao không cho tôi thấy bên trong? Chỉ lộ phương thức, thuộc tính, nhắn qua event args. / Nghe như có vấn đề tin tưởng. / Anh chẳng cùng ngôn ngữ với View! Chưa thấy anh bắn PropertyChanged, chắc đối tượng anh chẳng triển khai INotifyPropertyChanged.

</template>
</Parallel>

<h2><span class="hh-en">The ref needs a stopwatch</span> <span class="hh-vi">Trọng tài cần đồng hồ bấm giờ</span></h2>

<Parallel>
<template #en>

Jimmy and Brian had to call off their last game because the referee forgot his stopwatch. Can we use the MVVM pattern to build a stopwatch app for them?

</template>
<template #vi>

Jimmy, Brian phải hủy trận vì trọng tài quên đồng hồ bấm giờ. Dùng MVVM xây app đồng hồ cho họ được không?

</template>
</Parallel>

<figure id="fig-16-034" data-figs="16.34">
  <img src="/figs-vi/ch16/fig-16-034.jpg" alt="Fig. 16.34" />
  <figcaption><strong>Fig. 16.34</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — The ref needs a stopwatch<br><strong>Hình 16.34</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Trọng tài cần đồng hồ bấm giờ</figcaption>
</figure>

<figure id="fig-16-035" data-figs="16.35">
  <img src="/figs-vi/ch16/fig-16-035.jpg" alt="Fig. 16.35" />
  <figcaption><strong>Fig. 16.35</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — The ref needs a stopwatch<br><strong>Hình 16.35</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Trọng tài cần đồng hồ bấm giờ</figcaption>
</figure>

<h2><span class="hh-en">MVVM means thinking about the state of the app</span> <span class="hh-vi">MVVM là suy nghĩ về trạng thái ứng dụng</span></h2>

<Parallel>
<template #en>

MVVM apps use the Model and View to separate the state from the user interface. So when you start building an MVVM app, the first thing you usually do is think about exactly what it means to manage the state of the app. Once you've got the state under control in your brain, you can start building the Model, which will use fields and properties to keep track of the state-or everything the app needs to keep track of to do its job. Most apps need to modify the state as well, so the Model exposes public methods that change the state. The rest of the app needs to be able to see the current state, so the Model provides public properties.

So what does it mean to manage the state of a stopwatch?

</template>
<template #vi>

App MVVM dùng Model, View tách state khỏi UI. Khi bắt đầu, thường nghĩ đầu tiên: quản lý state nghĩa là gì. Nắm state rồi mới xây Model dùng trường, thuộc tính giữ state — mọi thứ app cần theo dõi. Hầu hết cần đổi state nên Model lộ phương thức public, và thuộc tính public để phần còn lại xem.

Quản lý state đồng hồ nghĩa là gì?

</template>
</Parallel>

<h2><span class="hh-en">The stopwatch knows whether or not it's running.</span> <span class="hh-vi">Đồng hồ biết đang chạy hay không.</span></h2>

<Parallel>
<template #en>

You can see at a glance whether or not the hands are moving, so the stopwatch Model needs to have a way to tell whether or not it's running.

</template>
<template #vi>

Nhìn lát là biết kim đang chạy không, nên Model cần biết đang chạy hay không.

</template>
</Parallel>

<figure id="fig-16-036" data-figs="16.36">
  <img src="/figs-vi/ch16/fig-16-036.jpg" alt="Fig. 16.36" />
  <figcaption><strong>Fig. 16.36</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — The stopwatch knows whether or not it's running.<br><strong>Hình 16.36</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Đồng hồ biết đang chạy hay không.</figcaption>
</figure>

<h2><span class="hh-en">The elapsed time is always available.</span> <span class="hh-vi">Thời gian đã trôi luôn sẵn có.</span></h2>

<Parallel>
<template #en>

Whether it's the hands on an analog stopwatch or numbers on a digital one, you can always see the elapsed time.

</template>
<template #vi>

Dù kim cơ hay số điện tử, luôn thấy thời gian đã trôi.

</template>
</Parallel>

<h2><span class="hh-en">The lap time can be set and viewed.</span> <span class="hh-vi">Thời gian vòng có thể đặt và xem.</span></h2>

<Parallel>
<template #en>

Most stopwatches have a lap time function that lets you save the current time without stopping the clock. Analog stopwatches use an extra set of hands to show the lap time, while digital stopwatches usually have a separate lap time readout.

</template>
<template #vi>

Đồng hồ thường có tính năng vòng (lap) lưu thời gian hiện tại không dừng đồng hồ. Cơ dùng bộ kim phụ, điện tử có ô riêng.

</template>
</Parallel>

<h2><span class="hh-en">The stopwatch can stop, start, and reset.</span> <span class="hh-vi">Đồng hồ dừng, bắt đầu, đặt lại được.</span></h2>

<Parallel>
<template #en>

The app will need to provide a way to start the stopwatch, stop it, and reset the time, which means the Model will need to give the rest of the app a way to do this.

The Model keeps track of the state of the app: what the app knows right now. It provides actions that modify the app's state and properties to let the rest of the app see the current state.

</template>
<template #vi>

App cần bắt đầu, dừng, đặt lại — Model cung cấp cách cho phần còn lại. / Model giữ state: app biết gì hiện tại. Cung cấp hành động đổi state, thuộc tính để xem state.

</template>
</Parallel>

<h2><span class="hh-en">Start building the stopwatch app's Model</span> <span class="hh-vi">Bắt đầu xây Model đồng hồ</span></h2>

<Parallel>
<template #en>

Now that we know what it means to define the state of a stopwatch, we have enough information to start to build out the Model layer of the stopwatch app. Create a new Windows Store app. Name the app Stopwatch so your namespaces match the code on the next few pages. Then create the Model, View, and ViewModel folders. Add the StopwatchModel class to the Model folder:

</template>
<template #vi>

Biết định nghĩa state đồng hồ rồi, bắt đầu xây Model. Tạo Windows Store app tên Stopwatch để namespace khớp code. Tạo thư mục Model, View, ViewModel. Thêm StopwatchModel vào Model:

</template>
</Parallel>

<figure id="fig-16-037" data-figs="16.37">
  <img src="/figs-vi/ch16/fig-16-037.jpg" alt="Fig. 16.37" />
  <figcaption><strong>Fig. 16.37</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Start building the stopwatch app's Model<br><strong>Hình 16.37</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Bắt đầu xây Model đồng hồ</figcaption>
</figure>

<figure id="fig-16-038" data-figs="16.38">
  <img src="/figs-vi/ch16/fig-16-038.jpg" alt="Fig. 16.38" />
  <figcaption><strong>Fig. 16.38</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Start building the stopwatch app's Model<br><strong>Hình 16.38</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Bắt đầu xây Model đồng hồ</figcaption>
</figure>

```
class StopwatchModel { private DateTime? _started; private TimeSpan? _previousElapsedTime; public bool Running { get { return _started.HasValue; } } public TimeSpan? Elapsed { get { if (_started.HasValue) { if (_previousElapsedTime.HasValue) return CalculateTimeElapsedSinceStarted() + _previousElapsedTime; else return CalculateTimeElapsedSinceStarted(); } else return _previousElapsedTime; } } private TimeSpan CalculateTimeElapsedSinceStarted() { return DateTime.Now - _started.Value; } public void Start() { _started = DateTime.Now; if (!_previousElapsedTime.HasValue) _previousElapsedTime = new TimeSpan(0); } public void Stop() { if (_started.HasValue) _previousElapsedTime += DateTime.Now - _started.Value; _started = null; } public void Reset() { _previousElapsedTime = null; _started = null; } public StopwatchModel() { Reset(); } } Do this Make sure you create the Stopwatch class in the Model folder. We'll leave out the extra namespace { } lines because you know what they look like. These two private fields hold the state of the stopwatch. They're both nullable. We could use an extra Boolean field to keep track of whether or not the stopwatch is running. But that field would only be true if the _started field has a value, so why not just use _started.HasValue instead? TimeSpan and DateTime structs There are two very useful structs for managing time in an app. You've already worked with DateTime, which stores a date. TimeSpan represents an interval of time. The interval is stored in ticks (a tick is one ten-millionth of a second, or 10,000 ticks per millisecond), so the TimeSpan has methods to convert it to seconds, milliseconds, days, etc. This read-only property uses the two private fields to calculate the elapsed time. Look closely at it. Can you figure out how it works? The rest of the app needs to be able to start and stop the stopwatch, so the Model provides methods to do that. Resetting the state means setting its fields to null. This initializes each new instance of a StopwatchModel as reset and stopped. Here's a hint: when you add or subtract DateTime or TimeSpan values, you always get a TimeSpan.
```

<figure id="fig-16-039" data-figs="16.39">
  <img src="/figs-vi/ch16/fig-16-039.jpg" alt="Fig. 16.39" />
  <figcaption><strong>Fig. 16.39</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Start building the stopwatch app's Model<br><strong>Hình 16.39</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Bắt đầu xây Model đồng hồ</figcaption>
</figure>

<h2><span class="hh-en">Events alert the rest of the app to state changes</span> <span class="hh-vi">Sự kiện báo phần còn lại trạng thái đổi</span></h2>

<Parallel>
<template #en>

The stopwatch needs to track the lap time, so it needs to store that time as part of the state. It also needs a method to get the lap time. But what happens if we want the rest of the app to do a few things when the lap time is triggered? The ViewModel may want to turn on an indicator or show a quick animation. The Model will often use an event to tell the rest of the app about important state changes. So let's add an event to the Model that gets fired whenever the lap time is updated. Start by adding the LapEventArgs to the Model folder:

</template>
<template #vi>

Đồng hồ cần theo dõi thời gian vòng, lưu vào state, có phương thức lấy. Nhưng muốn phần còn lại làm việc khi lap xảy ra (ViewModel bật đèn, chạy hoạt ảnh)? Model thường dùng sự kiện báo thay đổi state quan trọng. Thêm LapEventArgs vào Model:

</template>
</Parallel>

```
class LapEventArgs : EventArgs { public TimeSpan? LapTime { get; private set; } public LapEventArgs(TimeSpan? lapTime) { LapTime = lapTime; } } When the lap time is updated, the app needs to know the time elapsed, so it has a TimeSpan property to store that.
```

<Parallel>
<template #en>

Here's the LapEventArgs class. Make sure to add it to the Model folder so it ends up in the correct namespace.

Modify your StopwatchModel class to add a Lap() method that sets the LapTime property and fires a LapTimeUpdated event.

Make sure the

</template>
<template #vi>

Đây là LapEventArgs, thêm vào Model đúng namespace. / Sửa StopwatchModel thêm Lap() đặt LapTime và bắn LapTimeUpdated. / Đảm bảo

</template>
</Parallel>

```
public void Reset() { _previousElapsedTime = null; _started = null; LapTime = null; } public TimeSpan? LapTime { get; private set; } public void Lap() { LapTime = Elapsed; OnLapTimeUpdated(LapTime); } public event EventHandler<LapEventArgs> LapTimeUpdated; private void OnLapTimeUpdated(TimeSpan? lapTime) { EventHandler<LapEventArgs> lapTimeUpdated = LapTimeUpdated; if (lapTimeUpdated != null) { lapTimeUpdated(this, new LapEventArgs(lapTime)); } } LapTime property is reset when the rest of the stopwatch state gets reset. An automatic property will be just fine. We don't need a private backing field because there aren't any calculations that need to be encapsulated. The Lap() method updates the property and fires the event. This is just the usual code to fire an event. A nice side effect of decoupled layers is that your project can build as soon as the Model is complete.
```

<Parallel>
<template #en>

The Model can fire an event to tell the rest of the app about important state changes without any references to classes outside the Model. It's easier to build because it's decoupled from the rest of the MVVM layers.

</template>
<template #vi>

Model bắn sự kiện báo thay đổi state mà không cần tham chiếu lớp ngoài Model. Dễ xây vì tách khỏi tầng MVVM khác.

</template>
</Parallel>

<figure id="fig-16-040" data-figs="16.40">
  <img src="/figs-vi/ch16/fig-16-040.jpg" alt="Fig. 16.40" />
  <figcaption><strong>Fig. 16.40</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Events alert the rest of the app to state changes<br><strong>Hình 16.40</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Sự kiện báo phần còn lại trạng thái đổi</figcaption>
</figure>

<figure id="fig-16-041" data-figs="16.41">
  <img src="/figs-vi/ch16/fig-16-041.jpg" alt="Fig. 16.41" />
  <figcaption><strong>Fig. 16.41</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Events alert the rest of the app to state changes<br><strong>Hình 16.41</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Sự kiện báo phần còn lại trạng thái đổi</figcaption>
</figure>

<h2><span class="hh-en">Build the view for a simple stopwatch</span> <span class="hh-vi">Xây View đồng hồ đơn giản</span></h2>

<Parallel>
<template #en>

Here's the XAML for a simple stopwatch control. Add a user control to the View folder called BasicStopwatch.xaml and add this code. The control has TextBlock controls to display the elapsed and lap times, and buttons to start, stop, reset, and take the lap time.

</template>
<template #vi>

XAML đồng hồ đơn giản: thêm user control BasicStopwatch.xaml vào View. Có TextBlock hiện elapsed, lap; nút Start, Stop, Reset, Lap.

</template>
</Parallel>

<figure id="fig-16-042" data-figs="16.42">
  <img src="/figs-vi/ch16/fig-16-042.jpg" alt="Fig. 16.42" />
  <figcaption><strong>Fig. 16.42</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Build the view for a simple stopwatch<br><strong>Hình 16.42</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Xây View đồng hồ đơn giản</figcaption>
</figure>

<figure id="fig-16-043" data-figs="16.43">
  <img src="/figs-vi/ch16/fig-16-043.jpg" alt="Fig. 16.43" />
  <figcaption><strong>Fig. 16.43</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Build the view for a simple stopwatch<br><strong>Hình 16.43</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Xây View đồng hồ đơn giản</figcaption>
</figure>

<Parallel>
<template #en>

The code for the ViewModel is on the next page. How much of the ViewModel code can you build just from the View and Model code before you flip the page? Add a BasicStopwatch control to the main page (for now) and see how far you can get.

</template>
<template #vi>

Code ViewModel ở trang sau. Xây được bao nhiêu từ View + Model trước khi lật? Thêm BasicStopwatch vào trang chính thử.

</template>
</Parallel>

<h2><span class="hh-en">Add the stopwatch ViewModel</span> <span class="hh-vi">Thêm ViewModel đồng hồ</span></h2>

```
class StopwatchViewModel : INotifyPropertyChanged { private StopwatchModel _stopwatchModel = new StopwatchModel(); private DispatcherTimer _timer = new DispatcherTimer(); public bool Running { get { return _stopwatchModel.Running; } } public StopwatchViewModel() { _timer.Interval = TimeSpan.FromMilliseconds(50); _timer.Tick += TimerTick; _timer.Start(); Start(); _stopwatchModel.LapTimeUpdated += LapTimeUpdatedEventHandler; } public void Start() { _stopwatchModel.Start(); } public void Stop() { _stopwatchModel.Stop(); } public void Lap() { _stopwatchModel.Lap(); } public void Reset() { bool running = Running; _stopwatchModel.Reset(); if (running) _stopwatchModel.Start(); } int _lastHours; int _lastMinutes; decimal _lastSeconds; void TimerTick(object sender, object e) { if (_lastHours != Hours) { _lastHours = Hours; OnPropertyChanged("Hours"); } if (_lastMinutes != Minutes) { _lastMinutes = Minutes; OnPropertyChanged("Minutes"); } if (_lastSeconds != Seconds) { _lastSeconds = Seconds; OnPropertyChanged("Seconds"); } } public int Hours { get { return _stopwatchModel.Elapsed.HasValue ? _stopwatchModel.Elapsed.Value.Hours : 0; } } VIEW MODEL Here's the ViewModel for the stopwatch. Make sure it goes in the ViewModel namespace. using Model; using System.ComponentModel; using Windows.UI.Xaml; This ?: syntax lets you fit a conditional on a single line, and it works just like an if statement. Flip to leftover #2 in the appendix to learn more about how it works. You'll need these using statements for the class to compile. Every time the DispatcherTimer ticks, the ViewModel checks to see if the hours, minutes, and seconds have changed. If they have, it fires off the right PropertyChanged event so the View can update itself. The Start(), Stop(), and Lap() methods just pass through to methods on the model. The Reset() method first calls the Model's Reset() method, then calls its Start() method if the stopwatch was already running. The Running property checks the Model to see if the stopwatch is running.
```

<figure id="fig-16-044" data-figs="16.44">
  <img src="/figs-vi/ch16/fig-16-044.jpg" alt="Fig. 16.44" />
  <figcaption><strong>Fig. 16.44</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Add the stopwatch ViewModel<br><strong>Hình 16.44</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Thêm ViewModel đồng hồ</figcaption>
</figure>

<figure id="fig-16-045" data-figs="16.45">
  <img src="/figs-vi/ch16/fig-16-045.jpg" alt="Fig. 16.45" />
  <figcaption><strong>Fig. 16.45</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Add the stopwatch ViewModel<br><strong>Hình 16.45</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Thêm ViewModel đồng hồ</figcaption>
</figure>

<figure id="fig-16-046" data-figs="16.46">
  <img src="/figs-vi/ch16/fig-16-046.jpg" alt="Fig. 16.46" />
  <figcaption><strong>Fig. 16.46</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Add the stopwatch ViewModel<br><strong>Hình 16.46</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Thêm ViewModel đồng hồ</figcaption>
</figure>

<figure id="fig-16-047" data-figs="16.47">
  <img src="/figs-vi/ch16/fig-16-047.jpg" alt="Fig. 16.47" />
  <figcaption><strong>Fig. 16.47</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Add the stopwatch ViewModel<br><strong>Hình 16.47</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Thêm ViewModel đồng hồ</figcaption>
</figure>

<figure id="fig-16-048" data-figs="16.48">
  <img src="/figs-vi/ch16/fig-16-048.jpg" alt="Fig. 16.48" />
  <figcaption><strong>Fig. 16.48</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Add the stopwatch ViewModel<br><strong>Hình 16.48</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Thêm ViewModel đồng hồ</figcaption>
</figure>

<Parallel>
<template #en>

}

</template>
<template #vi>

}

</template>
</Parallel>

<figure id="fig-16-049" data-figs="16.49">
  <img src="/figs-vi/ch16/fig-16-049.jpg" alt="Fig. 16.49" />
  <figcaption><strong>Fig. 16.49</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Add the stopwatch ViewModel<br><strong>Hình 16.49</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Thêm ViewModel đồng hồ</figcaption>
</figure>

```
public int Minutes { get { return _stopwatchModel.Elapsed.HasValue ? _stopwatchModel.Elapsed.Value.Minutes : 0; } } public decimal Seconds { get { if (_stopwatchModel.Elapsed.HasValue) { return (decimal)_stopwatchModel.Elapsed.Value.Seconds + (_stopwatchModel.Elapsed.Value.Milliseconds * .001M); } else return 0.0M; } } public int LapHours { get { return _stopwatchModel.LapTime.HasValue ? _stopwatchModel.LapTime.Value.Hours : 0; } } public int LapMinutes { get { return _stopwatchModel.LapTime.HasValue ? _stopwatchModel.LapTime.Value.Minutes : 0; } } public decimal LapSeconds { get { if (_stopwatchModel.LapTime.HasValue) { return (decimal)_stopwatchModel.LapTime.Value.Seconds + (_stopwatchModel.LapTime.Value.Milliseconds * .001M); } else return 0.0M; } } int _lastLapHours; int _lastLapMinutes; decimal _lastLapSeconds; private void LapTimeUpdatedEventHandler(object sender, LapEventArgs e) { if (_lastLapHours != LapHours) { _lastLapHours = LapHours; OnPropertyChanged("LapHours"); } if (_lastLapMinutes != LapMinutes) { _lastLapMinutes = LapMinutes; OnPropertyChanged("LapMinutes"); } if (_lastLapSeconds != LapSeconds) { _lastLapSeconds = LapSeconds; OnPropertyChanged("LapSeconds"); } } public event PropertyChangedEventHandler PropertyChanged; protected void OnPropertyChanged(string propertyName) { PropertyChangedEventHandler propertyChanged = PropertyChanged; if (propertyChanged != null) propertyChanged(this, new PropertyChangedEventArgs(propertyName)); } Elapsed.Value returns a TimeSpan, and its Minutes property returns an int. The Seconds property returns the seconds plus hundredths of a second as a decimal. Set a breakpoint and use the debugger to explore how it works. These properties work just like the elapsed time properties, except they're based on LapTime instead of Elapsed. Here's the event handler for the Model's LapTimeUpdated event. It works just like the DispatcherTimer's event handler by checking the lap time properties and raising PropertyChanged events for only the ones that have changed. Here's the familiar code for PropertyChanged.
```

<h2><span class="hh-en">Finish the stopwatch app</span> <span class="hh-vi">Hoàn thiện ứng dụng đồng hồ</span></h2>

<Parallel>
<template #en>

There are just a few more loose ends to tie together. Your BasicStopwatch user control doesn't have event handlers, so you need to add them. And then you just need to add the control to your main page.

First, go back to BasicStopwatch.xaml.cs and add these event handlers to the code-behind:

</template>
<template #vi>

Còn vài sợi dây: BasicStopwatch chưa có handler, thêm rồi đưa control vào trang chính.

Về BasicStopwatch.xaml.cs thêm handler:

</template>
</Parallel>

```
private void StartButton_Click(object sender, RoutedEventArgs e) { viewModel.Start(); } private void StopButton_Click(object sender, RoutedEventArgs e) { viewModel.Stop(); } private void ResetButton_Click(object sender, RoutedEventArgs e) { viewModel.Reset(); } private void LapButton_Click(object sender, RoutedEventArgs e) { viewModel.Lap(); }
```

<Parallel>
<template #en>

- Next, delete the MainPage.xaml file and replace it with a Basic Page, just like you've done in your other projects (don't forget to rebuild the solution). 2
- xmlns:view="using:Stopwatch.View" Open the new MainPage.xaml and add the XML namespace to the top-level tag: 3
- Modify the AppName resource in MainPage.xaml to set the page name: 4 &lt;Page.Resources&gt; &lt;x:String x:Key="AppName"&gt;Stopwatch&lt;/x:String&gt; &lt;/Page.Resources&gt;
- &lt;view:BasicStopwatch Grid.Row="1" Margin="120,0"/&gt; Add a BasicStopwatch control to the XAML code in MainPage.xaml: 5

Your app should now run. Click the Start, Stop, Reset, and Lap buttons to see your stopwatch work.

Is something missing? Here's what your Solution Explorer should look like.

</template>
<template #vi>

- Xóa MainPage.xaml thay Basic Page như dự án trước (nhớ rebuild). 2
- xmlns:view="using:Stopwatch.View" thêm vào thẻ gốc MainPage.xaml: 3
- Sửa AppName thành Stopwatch: 4 &lt;Page.Resources&gt; &lt;x:String x:Key="AppName"&gt;Stopwatch&lt;/x:String&gt; &lt;/Page.Resources&gt;
- &lt;view:BasicStopwatch Grid.Row="1" Margin="120,0"/&gt; thêm vào XAML: 5

Chạy được rồi, nhấn Start, Stop, Reset, Lap. / Thiếu gì không? Solution Explorer:

</template>
</Parallel>

<figure id="fig-16-050" data-figs="16.50">
  <img src="/figs-vi/ch16/fig-16-050.jpg" alt="Fig. 16.50" />
  <figcaption><strong>Fig. 16.50</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Finish the stopwatch app<br><strong>Hình 16.50</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Hoàn thiện ứng dụng đồng hồ</figcaption>
</figure>

<figure id="fig-16-051" data-figs="16.51">
  <img src="/figs-vi/ch16/fig-16-051.jpg" alt="Fig. 16.51" />
  <figcaption><strong>Fig. 16.51</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Finish the stopwatch app<br><strong>Hình 16.51</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Hoàn thiện ứng dụng đồng hồ</figcaption>
</figure>

<figure id="fig-16-052" data-figs="16.52">
  <img src="/figs-vi/ch16/fig-16-052.jpg" alt="Fig. 16.52" />
  <figcaption><strong>Fig. 16.52</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Finish the stopwatch app<br><strong>Hình 16.52</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Hoàn thiện ứng dụng đồng hồ</figcaption>
</figure>

```
The buttons in the view just call methods in the ViewModel. This is a pretty typical pattern for the View.
```

<figure id="fig-16-053" data-figs="16.53">
  <img src="/figs-vi/ch16/fig-16-053.jpg" alt="Fig. 16.53" />
  <figcaption><strong>Fig. 16.53</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Finish the stopwatch app<br><strong>Hình 16.53</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Hoàn thiện ứng dụng đồng hồ</figcaption>
</figure>

<Parallel>
<template #en>

All of the behavior is in the user control, so there's no code-behind for the main page.

</template>
<template #vi>

Mọi hành vi nằm trong user control, nên trang chính không có code-behind.

</template>
</Parallel>

<figure id="fig-16-054" data-figs="16.54">
  <img src="/figs-vi/ch16/fig-16-054.jpg" alt="Fig. 16.54" />
  <figcaption><strong>Fig. 16.54</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Finish the stopwatch app<br><strong>Hình 16.54</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Hoàn thiện ứng dụng đồng hồ</figcaption>
</figure>

<figure id="fig-16-055" data-figs="16.55">
  <img src="/figs-vi/ch16/fig-16-055.jpg" alt="Fig. 16.55" />
  <figcaption><strong>Fig. 16.55</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Finish the stopwatch app<br><strong>Hình 16.55</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Hoàn thiện ứng dụng đồng hồ</figcaption>
</figure>

<figure id="fig-16-056" data-figs="16.56">
  <img src="/figs-vi/ch16/fig-16-056.jpg" alt="Fig. 16.56" />
  <figcaption><strong>Fig. 16.56</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Finish the stopwatch app<br><strong>Hình 16.56</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Hoàn thiện ứng dụng đồng hồ</figcaption>
</figure>

<figure id="fig-16-057" data-figs="16.57">
  <img src="/figs-vi/ch16/fig-16-057.jpg" alt="Fig. 16.57" />
  <figcaption><strong>Fig. 16.57</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Finish the stopwatch app<br><strong>Hình 16.57</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Hoàn thiện ứng dụng đồng hồ</figcaption>
</figure>

<figure id="fig-16-058" data-figs="16.58">
  <img src="/figs-vi/ch16/fig-16-058.jpg" alt="Fig. 16.58" />
  <figcaption><strong>Fig. 16.58</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Finish the stopwatch app<br><strong>Hình 16.58</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Hoàn thiện ứng dụng đồng hồ</figcaption>
</figure>

<Parallel>
<template #en>

OK, we need to take a minute and talk about how you decided what goes where. Why did you decide to put the page in the View folder for the basketball program, but not for the stopwatch? why did you use a timer for the elapsed time, but an event for the lap time? And why did you put the timer in the ViewModel and not the Model? it all seems so arbitrary!

</template>
<template #vi>

OK, dừng nói về cách bạn quyết định cái gì đặt đâu. Sao trang bóng rổ đặt trong View, đồng hồ thì không? Sao dùng timer cho elapsed, sự kiện cho lap? Sao timer ở ViewModel không ở Model? Tưởng tùy tiện quá!

</template>
</Parallel>

<h2><span class="hh-en">Using a pattern like MVVM means making decisions.</span> <span class="hh-vi">Dùng mẫu MVVM nghĩa là phải quyết định.</span></h2>

<Parallel>
<template #en>

MVVM is a pattern, which means there are conventions, but not hard-andfast rules that can be checked with a compiler. And it's a flexible pattern, which means that there are a lot of different ways that you can implement it. Throughout the examples in this chapter, we'll show you some of the more common things that you'll see in an app with an MVVM architecture. And where we do vary things, we'll explain why we made those decisions. The goal is to show you how much flexibility is-and isn't-in the MVVM pattern, so that you can make good decisions when you build your own apps.

</template>
<template #vi>

MVVM là pattern: có quy ước, không luật cứng trình biên dịch kiểm được, linh hoạt, nhiều cách cài. Xuyên chương chỉ các việc thường gặp, chỗ khác giải thích lý do. Mục tiêu cho thấy chỗ nào linh hoạt, chỗ nào không, để bạn quyết định tốt khi tự xây.

</template>
</Parallel>

<h2><span class="hh-en">Here are a few rules that we're following when building our MVVM apps:</span> <span class="hh-vi">Vài quy tắc ta theo khi xây MVVM:</span></h2>

<Parallel>
<template #en>

- ≥ ≥ The Model, ViewModel, and View classes live in separate namespaces.
- ≥ ≥ Controls and pages in the View can keep references to the ViewModel, so they can call its methods and bind to its properties with one- or two-way binding.
- ≥ ≥ Objects in the ViewModel don't store any references to objects in the View.
- ≥ ≥ If the ViewModel has information to pass to the View, it uses PropertyChanged and CollectionChanged events so the bindings can update automatically.
- ≥ ≥ ViewModel objects have references to Model objects, and can call their methods, as well as get and set their properties.
- ≥ ≥ If the Model has information to pass to the ViewModel, it can raise an event.
- ≥ ≥ Objects in the Model don't have references to objects in the ViewModel.

</template>
<template #vi>

- ≥ ≥ Lớp Model, ViewModel, View nằm namespace riêng.
- ≥ ≥ Điều khiển, trang ở View giữ tham chiếu ViewModel, gọi phương thức, liên kết một/two-way.
- ≥ ≥ ViewModel không giữ tham chiếu đối tượng View.
- ≥ ≥ ViewModel có tin gửi View dùng PropertyChanged, CollectionChanged để binding tự cập nhật.
- ≥ ≥ ViewModel giữ tham chiếu Model, gọi phương thức, get/set thuộc tính.
- ≥ ≥ Model có tin gửi ViewModel thì bắn sự kiện.
- ≥ ≥ Model không giữ tham chiếu ViewModel.

</template>
</Parallel>

<Parallel>
<template #en>

- ≥ ≥ The Model must be well encapsulated so that it only depends on other objects in the Model. If you delete all of the other code in the program, everything in the Model folder should still compile.
- ≥ ≥ DispatcherTimers and asynchronous code typically go in the ViewModel and not the Model. Code related to timing usually drives how the state of the app changes but is not actually part of the state of the app most of the time.

</template>
<template #vi>

- ≥ ≥ Model đóng gói tốt chỉ phụ thuộc đối tượng trong Model. Xóa hết code khác, Model vẫn biên dịch.
- ≥ ≥ DispatcherTimer, code bất đồng bộ thường ở ViewModel không Model. Code định thời chủ yếu điều khiển state đổi, không phải bản thân state.

</template>
</Parallel>

<h2><span class="hh-en">Converters automatically convert values for binding</span> <span class="hh-vi">Converter tự chuyển giá trị cho liên kết</span></h2>

<Parallel>
<template #en>

Anyone with a digital clock knows that it typically shows the minutes with a leading zero. Our stopwatch should also show the minutes with two digits. And it should also show the seconds with two digits, and roud to the nearest hundredth of a second. We could modify the ViewModel to expose string values that are formatted properly, but that would mean that we'd need to keep adding more and more properties each time we wanted to reformat the same data. That's where value converters come in very handy. A value converter is an object that the XAML binding uses to modify data before it's passed to the control. You can build a value converter by implementing the IValueConverter interface (which is in the Windows.UI.Xaml.Data namespace). Add a value converter to your stopwatch now.

- Add the TimeNumberFormatConverter class to the ViewModel folder. 1

</template>
<template #vi>

Đồng hồ số hiện phút có số 0 đầu. Đồng hồ ta cũng hiện hai chữ số phút, giây, làm tròn tới 1/100 giây. Sửa ViewModel lộ chuỗi định dạng thì mỗi lần đổi định dạng lại thêm thuộc tính. Đó là lúc value converter hữu ích: đối tượng XAML binding dùng sửa dữ liệu trước khi đưa control. Triển khai IValueConverter (Windows.UI.Xaml.Data). Thêm converter:

- Thêm TimeNumberFormatConverter vào ViewModel. 1

</template>
</Parallel>

<Parallel>
<template #en>

Add using Windows.UI.Xaml.Data; to the top of the class, then have it implement the IValueConverter interface. Use the IDE to automatically implement the interface. This will add two method stubs for the Convert() and ConvertBack() methods.

- Implement the Convert() method in the value converter. 2

Converters are useful tools for building your ViewModel.

</template>
<template #vi>

Thêm using Windows.UI.Xaml.Data; triển khai IValueConverter, IDE sinh stub Convert(), ConvertBack().

- Triển khai Convert(). 2 / Converter hữu ích xây ViewModel.

</template>
</Parallel>

<Parallel>
<template #en>

The Convert() method takes several parameters-we'll use two of them. The value parameter is the raw value that's passed into the binding, and parameter lets you specify a parameter in XAML. using Windows.UI.Xaml.Data;

</template>
<template #vi>

Convert() vài tham số, dùng hai: value là giá trị thô vào binding, parameter chỉ tham số từ XAML. using Windows.UI.Xaml.Data;

</template>
</Parallel>

```
class TimeNumberFormatConverter : IValueConverter { public object Convert(object value, Type targetType, object parameter, string language) { if (value is decimal) return ((decimal)value).ToString("00.00"); else if (value is int) { if (parameter == null) return ((int)value).ToString("d1"); else return ((int)value).ToString(parameter.ToString()); } return value; } public object ConvertBack(object value, Type targetType, object parameter, string language) { throw new NotImplementedException(); } } This converter knows how to convert decimal and int values. For int values, you can optionally pass in a parameter. The ConvertBack() method is used for two-way binding. We're not using that in this project, so you can leave the method stub as is.
```

<Parallel>
<template #en>

Is it a good idea to leave this NotImplementedException in your code? For this project, this is code that is never supposed to be run. If it does get run, is it better to fail silently, so the user never sees it? Or is it better to throw an exception so that you can track down the problem? Which of those gives you a more robust app? There's not necessarily one right answer.

</template>
<template #vi>

Để NotImplementedException lại có tốt không? Với dự án này code không bao giờ chạy. Nếu lỡ chạy, im lặng hay ném lỗi để lần ra? Cái nào robust hơn? Không nhất thiết một đáp án.

</template>
</Parallel>

<figure id="fig-16-059" data-figs="16.59">
  <img src="/figs-vi/ch16/fig-16-059.jpg" alt="Fig. 16.59" />
  <figcaption><strong>Fig. 16.59</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Converters automatically convert values for binding<br><strong>Hình 16.59</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Converter tự chuyển giá trị cho liên kết</figcaption>
</figure>

<h2><span class="hh-en">Add the converter to your stopwatch control as a static resource. 3</span> <span class="hh-vi">Thêm converter làm tài nguyên tĩnh. 3</span></h2>

<Parallel>
<template #en>

It should go right below the ViewModel object:

</template>
<template #vi>

Đặt ngay dưới đối tượng ViewModel:

</template>
</Parallel>

```
<UserControl.Resources> <viewmodel:StopwatchViewModel x:Name="viewModel"/>
```

<figure id="fig-16-060" data-figs="16.60">
  <img src="/figs-vi/ch16/fig-16-060.jpg" alt="Fig. 16.60" />
  <figcaption><strong>Fig. 16.60</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Add the converter to your stopwatch control as a static resource. 3<br><strong>Hình 16.60</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Thêm converter làm tài nguyên tĩnh. 3</figcaption>
</figure>

<Parallel>
<template #en>

&lt;viewmodel:TimeNumberFormatConverter x:Name="timeNumberFormatConverter"/&gt;

&lt;/UserControl.Resources&gt;

The designer may make you rebuild the solution after you add this line. In rare cases, you might even need to unload and reload the project.

</template>
<template #vi>

&lt;viewmodel:TimeNumberFormatConverter x:Name="timeNumberFormatConverter"/&gt; / &lt;/UserControl.Resources&gt; / Designer có thể bắt rebuild, hiếm khi phải unload/reload dự án.

</template>
</Parallel>

<h2><span class="hh-en">Update the XAML code to use the value converter. 4</span> <span class="hh-vi">Cập nhật XAML dùng value converter. 4</span></h2>

```
Modify the {Binding} markup by adding the Converter= to it in each of the <Run> tags.
```

```
<TextBlock> <Run>Elapsed time: </Run> <Run Text="{Binding Hours, Converter={StaticResource timeNumberFormatConverter}}"/> <Run>:</Run> <Run Text="{Binding Minutes, Converter={StaticResource timeNumberFormatConverter}, ConverterParameter=d2}"/> <Run>:</Run> <Run Text="{Binding Seconds, Converter={StaticResource timeNumberFormatConverter}}"/> </TextBlock> <TextBlock> <Run>Lap time: </Run> <Run Text="{Binding LapHours, Converter={StaticResource timeNumberFormatConverter}}"/> <Run>:</Run> <Run Text="{Binding LapMinutes, Converter={StaticResource timeNumberFormatConverter}, ConverterParameter=d2}"/> <Run>:</Run> <Run Text="{Binding LapSeconds, Converter={StaticResource timeNumberFormatConverter}}"/> </TextBlock> Use the ConverterParameter syntax to pass a parameter into the converter. If there's no parameter specified, don't forget the extra closing bracket }}. Now the stopwatch runs the values through the converter before passing them into the TextBlock controls, and the numbers are formatted correctly on the page.
```

<figure id="fig-16-061" data-figs="16.61">
  <img src="/figs-vi/ch16/fig-16-061.jpg" alt="Fig. 16.61" />
  <figcaption><strong>Fig. 16.61</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Update the XAML code to use the value converter. 4<br><strong>Hình 16.61</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Cập nhật XAML dùng value converter. 4</figcaption>
</figure>

<h2><span class="hh-en">Converters can work with many different types</span> <span class="hh-vi">Converter làm được với nhiều kiểu</span></h2>

<Parallel>
<template #en>

TextBlock and TextBox controls work with text, so binding strings or numbers to the Text property makes sense. But there are many other properties, and you can bind to those as well. If your ViewModel has a Boolean property, it can be bound to any true/false property. You can even bind properties that use enums-the IsVisible property uses the Visibility enum, which means you can also write value converters for it. Let's add Boolean and Visibility binding and conversion to the stopwatch.

</template>
<template #vi>

TextBlock, TextBox làm với chữ, liên kết chuỗi/số vào Text hợp lý. Nhiều thuộc tính khác cũng liên kết được: Boolean vào thuộc tính true/false, enum vào IsVisible (Visibility) — cũng viết converter. Thêm Boolean, Visibility vào đồng hồ.

</template>
</Parallel>

```
Here are two converters that will come in handy. Sometimes you want to bind Boolean properties like IsEnabled so that a control is enabled if the bound property is false. We'll add a new converter called BooleanNotConverter, which uses the ! operator to invert a Boolean target property. IsEnabled="{Binding Running, Converter={StaticResource notConverter}}" You'll often want to have controls show or hide themselves based on a boolean property in the data context. You can only bind the Visibility property of a control to a target property that's of the type Visibility (meaning it returns values like Visibility.Collapsed). We'll add a converter called BooleanVisibilityConverter that will let us bind a control's Visibility property to a Boolean target property to make it visible or invisible. Visibility="{Binding Running, Converter={StaticResource visibilityConverter}}"
```

<h2><span class="hh-en">Modify the ViewModel's Tick event handler. 1</span> <span class="hh-vi">Sửa handler Tick của ViewModel. 1</span></h2>

<Parallel>
<template #en>

Modify the DispatcherTimer's Tick event handler to raise a PropertyChanged event if the value of the Running property has changed:

</template>
<template #vi>

Sửa handler Tick của DispatcherTimer bắn PropertyChanged nếu Running đổi:

</template>
</Parallel>

```
int _lastHours; int _lastMinutes; decimal _lastSeconds; bool _lastRunning; void TimerTick(object sender, object e) { if (_lastRunning != Running) { _lastRunning = Running; OnPropertyChanged("Running"); } if (_lastHours != Hours) { _lastHours = Hours; OnPropertyChanged("Hours"); } if (_lastMinutes != Minutes) { _lastMinutes = Minutes; OnPropertyChanged("Minutes"); } if (_lastSeconds != Seconds) { _lastSeconds = Seconds; OnPropertyChanged("Seconds"); } }
```

<Parallel>
<template #en>

We added the Running check to the timer. Would it make more sense to have the Model fire an event instead?

</template>
<template #vi>

Ta thêm kiểm tra Running vào timer. Model bắn sự kiện thay thế có hợp hơn không?

</template>
</Parallel>

<figure id="fig-16-062" data-figs="16.62">
  <img src="/figs-vi/ch16/fig-16-062.jpg" alt="Fig. 16.62" />
  <figcaption><strong>Fig. 16.62</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Modify the ViewModel's Tick event handler. 1<br><strong>Hình 16.62</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Sửa handler Tick của ViewModel. 1</figcaption>
</figure>

```
If you have trouble seeing your user control in the designer, try picking a different theme in the Device window.
```

<h2><span class="hh-en">Add a converter that inverts Boolean values.</span> <span class="hh-vi">Thêm converter đảo Boolean.</span></h2>

<Parallel>
<template #en>

Here's a value converter that converts true to false and vice versa. You can use it with Boolean properties on your controls like IsEnabled.

</template>
<template #vi>

Converter đảo true↔false, dùng với thuộc tính Boolean như IsEnabled.

</template>
</Parallel>

<figure id="fig-16-063" data-figs="16.63">
  <img src="/figs-vi/ch16/fig-16-063.jpg" alt="Fig. 16.63" />
  <figcaption><strong>Fig. 16.63</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Add a converter that inverts Boolean values.<br><strong>Hình 16.63</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Thêm converter đảo Boolean.</figcaption>
</figure>

```
using Windows.UI.Xaml.Data; class BooleanNotConverter : IValueConverter { public object Convert(object value, Type targetType, object parameter, string language) { if ((value is bool) && ((bool)value) == false) return true; else return false; } public object ConvertBack(object value, Type targetType, object parameter, string language) { throw new NotImplementedException(); } } VIEW MODEL
```

<h2><span class="hh-en">Add a converter that converts Booleans to Visibility enums.</span> <span class="hh-vi">Thêm converter Boolean sang Visibility.</span></h2>

<Parallel>
<template #en>

You've already seen how you can make a control visible or invisible by setting its Visibility property to Visible or Collapsed. These values come from an enum in the Windows.UI.Xaml namespace called Visibility. Here's a converter that converts Boolean values to Visibility values:

</template>
<template #vi>

Đặt Visibility = Visible/Collapsed ẩn hiện control, từ enum Visibility (Windows.UI.Xaml). Converter Boolean → Visibility:

</template>
</Parallel>

```
using Windows.UI.Xaml; using Windows.UI.Xaml.Data; class BooleanVisibilityConverter : IValueConverter { public object Convert(object value, Type targetType, object parameter, string language) { if ((value is bool) && ((bool)value) == true) return Visibility.Visible; else return Visibility.Collapsed; } public object ConvertBack(object value, Type targetType, object parameter, string language) { throw new NotImplementedException(); } }
```

<figure id="fig-16-064" data-figs="16.64">
  <img src="/figs-vi/ch16/fig-16-064.jpg" alt="Fig. 16.64" />
  <figcaption><strong>Fig. 16.64</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Add a converter that converts Booleans to Visibility enums.<br><strong>Hình 16.64</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Thêm converter Boolean sang Visibility.</figcaption>
</figure>

<h2><span class="hh-en">Modify your basic stopwatch control to use the converters.</span> <span class="hh-vi">Sửa control dùng các converter.</span></h2>

<Parallel>
<template #en>

Modify BasicStopwatch.xaml to add instances of these converters as static resources:

</template>
<template #vi>

Sửa BasicStopwatch.xaml thêm instance converter làm static resource:

</template>
</Parallel>

```
<viewmodel:BooleanVisibilityConverter x:Key="visibilityConverter"/> <viewmodel:BooleanNotConverter x:Key="notConverter"/>
```

<Parallel>
<template #en>

Now you can bind the controls' IsEnabled and Visibility properties to the ViewModel's Running property:

</template>
<template #vi>

Giờ liên kết IsEnabled, Visibility của điều khiển với Running của ViewModel:

</template>
</Parallel>

```
you are here 4 773 <StackPanel Orientation="Horizontal"> <Button IsEnabled="{Binding Running, Converter={StaticResource notConverter}}" Click="StartButton_Click">Start</Button> <Button IsEnabled="{Binding Running}" Click="StopButton_Click">Stop</Button> <Button Click="ResetButton_Click">Reset</Button> <Button IsEnabled="{Binding Running}" Click="LapButton_Click">Lap</Button> </StackPanel> <TextBlock Text="Stopwatch is running" Visibility="{Binding Running, Converter={StaticResource visibilityConverter}}"/> This enables the Start button only if the stopwatch is not running. This causes a TextBlock to become visible when the stopwatch is running.
```

<h2><span class="hh-en">A style alters the appearance of a type of control</span> <span class="hh-vi">Style đổi diện mạo một loại điều khiển</span></h2>

<Parallel>
<template #en>

When you build out the View layer of your app, you're typically writing mostly XAML code. Those XAML controls are just objects, so it's definitely possible to build the entire View using nothing but C# code, but XAML is really optimized to make that job a lot easier. Let's take a closer look at how this works, using an example you've already seen: app bar buttons.

Start by modifying the buttons in BasicStopwatch.xaml to look like app bar buttons, just like you did in your other apps by adding Style="{StaticResource AppBarButtonStyle}" and setting the button contents to the hex value of an icon from the Segoe UI Symbol font:

</template>
<template #vi>

Xây View thường viết chủ yếu XAML. Điều khiển XAML chỉ là đối tượng, xây toàn View bằng C# cũng được, nhưng XAML tối ưu cho việc này hơn. Xem nút app bar: / Sửa nút BasicStopwatch.xaml trông như app bar: Style="{StaticResource AppBarButtonStyle}", nội dung là mã hex biểu tượng Segoe UI Symbol:

</template>
</Parallel>

<figure id="fig-16-065" data-figs="16.65">
  <img src="/figs-vi/ch16/fig-16-065.jpg" alt="Fig. 16.65" />
  <figcaption><strong>Fig. 16.65</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — A style alters the appearance of a type of control<br><strong>Hình 16.65</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Style đổi diện mạo một loại điều khiển</figcaption>
</figure>

```
<Button Style="{StaticResource AppBarButtonStyle}" IsEnabled="{Binding Running, Converter={StaticResource notConverter}}" AutomationProperties.Name="Start" Click="StartButton_Click">&#xE102;</Button> <Button Style="{StaticResource AppBarButtonStyle}" AutomationProperties.Name="Stop" IsEnabled="{Binding Running}" Click="StopButton_Click">&#xE103;</Button> <Button Style="{StaticResource AppBarButtonStyle}" AutomationProperties.Name="Reset" Click="ResetButton_Click">&#xE10E;</Button> <Button Style="{StaticResource AppBarButtonStyle}" AutomationProperties.Name="Lap" IsEnabled="{Binding Running}" Click="LapButton_Click">&#xE16D;</Button>
```

<Parallel>
<template #en>

Now the buttons are round and have icons and names, just like app bar buttons:

</template>
<template #vi>

Giờ nút tròn, có biểu tượng, tên như app bar:

</template>
</Parallel>

<figure id="fig-16-066" data-figs="16.66">
  <img src="/figs-vi/ch16/fig-16-066.jpg" alt="Fig. 16.66" />
  <figcaption><strong>Fig. 16.66</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — A style alters the appearance of a type of control<br><strong>Hình 16.66</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Style đổi diện mạo một loại điều khiển</figcaption>
</figure>

<Parallel>
<template #en>

You learned back in Chapter 11 that there's a static resource called AppBarButtonStyle defined in the file StandardStyles.xaml that got added to your project when you added the Basic Page. But exactly what is going on? Like everything else in your C# app, nothing is magic and everything has an explanation: app bar buttons use styles and control templates to define the look and feel for a button once and then easily apply it many times.

- Open up StandardStyles.xaml in the IDE. The opening tag tells you that the file contains a ResourceDictionary, which is an object that provides your app with static resources. 1
- Search for AppBarButtonStyle to find the static resource that you applied to your buttons. You'll find that it's defined with a &lt;Style&gt; tag. A style contains setters that set properties for any control the style is applied to. The TargetType property of the style determines what kind of control it applies to-in this case, it's ButtonBase, which the Button class inherits from. The style contains &lt;Setter&gt; tags to set properties of any control the style is applied to. 2

</template>
<template #vi>

Chương 11 biết AppBarButtonStyle trong StandardStyles.xaml thêm khi tạo Basic Page. Chẳng có ma thuật: style, control template định diện mạo một lần, áp nhiều lần.

- Mở StandardStyles.xaml: thẻ mở là ResourceDictionary chứa static resource. 1
- Tìm AppBarButtonStyle định nghĩa bằng &lt;Style&gt;, chứa setter đặt thuộc tính. TargetType = ButtonBase (Button kế thừa), &lt;Setter&gt; đặt thuộc tính: 2

</template>
</Parallel>

```
<ResourceDictionary
```

```
xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation" xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml">
```

<Parallel>
<template #en>

&lt;Style x:Key="AppBarButtonStyle" TargetType="ButtonBase"&gt;

</template>
<template #vi>

&lt;Style x:Key="AppBarButtonStyle" TargetType="ButtonBase"&gt;

</template>
</Parallel>

```
<Setter Property="Foreground" Value="{StaticResource AppBarItemForegroundThemeBrush}"/> <Setter Property="VerticalAlignment" Value="Stretch"/> <Setter Property="FontFamily" Value="Segoe UI Symbol"/> <Setter Property="FontWeight" Value="Normal"/> <Setter Property="FontSize" Value="20"/> <Setter Property="AutomationProperties.ItemType" Value="App Bar Button"/> This static resource is set to either a light or dark color, depending on which theme is being used to display the control.
```

<Parallel>
<template #en>

These setters set the color, alignment, and font of any button the style is applied to.

Other controls can use this property to figure out that this is an app bar button.

- The next &lt;Setter&gt; sets the Template property to a &lt;ControlTemplate&gt;. This defines the template for the control. When the button is drawn on the page, Windows looks in the control template to see what to draw, and it shows all of the controls contained in the template. 3

</template>
<template #vi>

Setter đặt màu, căn, font. / Thuộc tính khác nhận diện đây app bar button. / - Setter kế đặt Template = &lt;ControlTemplate&gt; định khung điều khiển. Khi vẽ nút, Windows xem template để vẽ mọi control bên trong: 3

</template>
</Parallel>

```
<Setter Property="Template"> <Setter.Value> <ControlTemplate TargetType="ButtonBase">
```

<figure id="fig-16-067" data-figs="16.67">
  <img src="/figs-vi/ch16/fig-16-067.jpg" alt="Fig. 16.67" />
  <figcaption><strong>Fig. 16.67</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — A style alters the appearance of a type of control<br><strong>Hình 16.67</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Style đổi diện mạo một loại điều khiển</figcaption>
</figure>

<Parallel>
<template #en>

This control template applies to ButtonBase objects or

</template>
<template #vi>

Control template áp cho ButtonBase hoặc

</template>
</Parallel>

```
their subclasses (like Button).
```

<Parallel>
<template #en>

Wait a minute, this seems familiar. Didn't I use a ControlTemplate in chapter 1?

</template>
<template #vi>

Khoan, quen quá. Chương 1 mình dùng ControlTemplate rồi mà?

</template>
</Parallel>

<h2><span class="hh-en">Yes! You used the IDE to create a template for the enemies.</span> <span class="hh-vi">Đúng! Bạn dùng IDE tạo template cho kẻ thù.</span></h2>

<Parallel>
<template #en>

If you look back at that code, you can see exactly how this worked. The IDE added the control template as a static resource named EnemyTemplate, and you were able to make the enemy control look like an alien by setting its Template property to point to the template. The IDE created the template with an x:Key instead of x:Name, so your code used the Resources collection to look it up by name.

- The template uses a StackPanel to draw the actual button, which contains a Grid and a TextBlock. The Grid doesn't contain any columns or rows-it's taking advantage of the fact that controls in the cell of a grid are drawn on top of each other (like you saw in the last chapter with routed events). It uses two glyphs from the Segoe UI Symbol font to draw the circular button: &amp;#xE0A8; is a filled circle, and &amp;#xE0A7; is an empty circle. (See for yourself in Charmap.) On top of the glyphs is a ContentPresenter control. When the Button object is created, this is replaced with any content you put between the opening and closing tags or using the Content property-it literally presents the content. 4

</template>
<template #vi>

Nhìn lại: IDE thêm control template tên EnemyTemplate, bạn đặt Template trỏ tới để kẻ thù thành người ngoài hành tinh, dùng x:Key nên tra qua Resources. / - Template dùng StackPanel vẽ nút, chứa Grid, TextBlock. Grid không cột hàng, tận dụng chồng điều khiển trong ô (như routed chương trước). Hai glyph Segoe UI Symbol: &amp;#xE0A8; hình tròn đặc, &amp;#xE0A7; rỗng. Trên là ContentPresenter: khi tạo Button, thay bằng nội dung giữa thẻ hay Content: 4

</template>
</Parallel>

<figure id="fig-16-068" data-figs="16.68">
  <img src="/figs-vi/ch16/fig-16-068.jpg" alt="Fig. 16.68" />
  <figcaption><strong>Fig. 16.68</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Yes! You used the IDE to create a template for the enemies.<br><strong>Hình 16.68</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Đúng! Bạn dùng IDE tạo template cho kẻ thù.</figcaption>
</figure>

<Parallel>
<template #en>

The AutomationProperties class is a convenient way to pass additional values into a control template, but it was actually intended to be used for accessibility. Read more here: http://msdn.microsoft.com/en-us/library/windows/apps/xaml/hh868160.aspx

- The last two controls draw a rectangle around the whole control. One is named FocusVisualWhite, and is drawn with dashed lines. The other is named FocusVisualBlack, and is also drawn with dashed lines, but with a smaller dash pattern. You can see these rectangles when you run the stopwatch and hit the Tab key to switch between the buttons. 5

</template>
<template #vi>

AutomationProperties truyền giá trị vào template, vốn cho accessibility: http://msdn.microsoft.com/en-us/library/windows/apps/xaml/hh868160.aspx / - Hai control cuối vẽ chữ nhật quanh nút: FocusVisualWhite nét đứt, FocusVisualBlack nét đứt nhỏ hơn. Thấy khi chạy nhấn Tab chuyển nút: 5

</template>
</Parallel>

```
<Rectangle x:Name="FocusVisualWhite" IsHitTestVisible="False" Stroke="{StaticResource FocusVisualWhiteStrokeThemeBrush}" StrokeEndLineCap="Square" StrokeDashArray="1,1" Opacity="0" StrokeDashOffset="1.5"/> <Rectangle x:Name="FocusVisualBlack IsHitTestVisible="False" Stroke="{StaticResource FocusVisualBlackStrokeThemeBrush}" StrokeEndLineCap="Square" StrokeDashArray="1,1" Opacity="0" StrokeDashOffset="0.5"/>
```

<h2><span class="hh-en">Styles can alter every control of a specific type</span> <span class="hh-vi">Style đổi mọi điều khiển cùng kiểu</span></h2>

<Parallel>
<template #en>

Have a look at the way the AppBarButtonStyle was defined in StandardStyles.xaml:

</template>
<template #vi>

Xem AppBarButtonStyle trong StandardStyles.xaml:

</template>
</Parallel>

```
<Style x:Key="AppBarButtonStyle" TargetType="ButtonBase">
```

<Parallel>
<template #en>

The style is added as a static resource, and given the key AppBarButtonStyle so it could be applied to buttons (or any class that extends ButtonBase) via the Style property. But what happens if you were to leave off the key? Then the style will automatically be applied to all classes that match the TargetType. Let's add a style to see this in action.

- Open your BasicStopwatch.xaml file and edit the &lt;UserControl.Resources&gt; section to add a style as a static resource with a TargetType of TextBlock. Have the style set the font size and weight: 6

</template>
<template #vi>

Style thêm làm static resource, khóa AppBarButtonStyle áp cho nút (lớp kế thừa ButtonBase) qua Style. Bỏ khóa thì tự áp mọi lớp khớp TargetType. Thử thêm style:

- Mở BasicStopwatch.xaml sửa &lt;UserControl.Resources&gt; thêm style TargetType TextBlock đặt cỡ chữ, độ đậm: 6

</template>
</Parallel>

```
<Style TargetType="TextBlock"> <Setter Property="FontSize" Value="16"/> <Setter Property="FontWeight" Value="Bold"/> </Style>
```

<Parallel>
<template #en>

As soon as you add the style, all of the TextBlock controls in BasicStopwatch set their FontSize and FontWeight properties to match the style:

</template>
<template #vi>

Vừa thêm style, mọi TextBlock trong BasicStopwatch tự lấy FontSize, FontWeight:

</template>
</Parallel>

<figure id="fig-16-069" data-figs="16.69">
  <img src="/figs-vi/ch16/fig-16-069.jpg" alt="Fig. 16.69" />
  <figcaption><strong>Fig. 16.69</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Styles can alter every control of a specific type<br><strong>Hình 16.69</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Style đổi mọi điều khiển cùng kiểu</figcaption>
</figure>

<h2><span class="hh-en">Visual states make controls respond to changes</span> <span class="hh-vi">Trạng thái thị giác giúp điều khiển phản ứng</span></h2>

<Parallel>
<template #en>

When you hover over a button, it changes from being transparent to being opaque. When you tab to switch focus to the button, a dashed line appears around it. These things happen because you changed the state of the button. When you hover over it, that puts it into a state called PointerOver, and when you change focus it puts it into a focus state. There are lots of different states that a control can be in, and most controls don't need to respond to every state.

Controls and control templates use visual state groups to change the way the control looks and acts when it's in a specific state. Buttons have a visual state group called CommonStates that include a state called Normal, one called PointerOver (when the pointer is hovering over the button), one called Pressed (when the user is actually pressing the button), and one called Disabled (when the button is disabled). The control template in the AppBarButtonStyle style has a &lt;VisualStateGroup&gt; section that determines how the button's properties change when it's in one of those common states.

</template>
<template #vi>

Rê chuột nút chuyển trong suốt sang đặc, Tab hiện nét đứt — trạng thái nút đổi. Rê vào là PointerOver, chuyển focus là focus state. Nhiều trạng thái, hầu hết control không cần phản ứng hết.

Control, template dùng visual state groups đổi diện mạo theo trạng thái. Nút có CommonStates: Normal, PointerOver, Pressed, Disabled. Template AppBarButtonStyle có &lt;VisualStateGroup&gt; quy định đổi thuộc tính.

</template>
</Parallel>

<figure id="fig-16-070" data-figs="16.70">
  <img src="/figs-vi/ch16/fig-16-070.jpg" alt="Fig. 16.70" />
  <figcaption><strong>Fig. 16.70</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Visual states make controls respond to changes<br><strong>Hình 16.70</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Trạng thái thị giác giúp điều khiển phản ứng</figcaption>
</figure>

```
<VisualStateGroup x:Name="CommonStates"> The control doesn't need to do anything special when it's in the normal state.
```

```
<VisualState x:Name="Normal"/> <VisualState x:Name="PointerOver"> <Storyboard>
```

<Parallel>
<template #en>

Animation for a property when the pointer is over the button Another animation for a different property for the same state

</template>
<template #vi>

Hoạt ảnh cho thuộc tính khi rê chuột / Hoạt ảnh thuộc tính khác cùng trạng thái

</template>
</Parallel>

```
</Storyboard> </VisualState> <VisualState x:Name="Pressed"> <Storyboard>
```

<Parallel>
<template #en>

Each state is handled with a &lt;VisualState&gt; tag, which contains a Storyboard. Storyboards control animations, and can use a timeline to determine when animations begin and end.

Animation for a property when the button is pressed Another animation for a different property for the same state And another-it can have many animations for properties

</template>
<template #vi>

Mỗi trạng thái &lt;VisualState&gt; chứa Storyboard điều khiển hoạt ảnh theo timeline. / Hoạt ảnh khi nhấn / Thêm hoạt ảnh khác...

</template>
</Parallel>

```
</Storyboard> </VisualState> <VisualState x:Name="Disabled"> <Storyboard>
```

<Parallel>
<template #en>

Each Storyboard uses animations to modify properties. When the control enters the state, the Storyboard starts the animations, which change the values of the properties.

Animation for a property when the button is pressed Another animation for a different property for the same state etc.

</template>
<template #vi>

Storyboard dùng animation đổi thuộc tính. Vào trạng thái là chạy, đổi giá trị. / Hoạt ảnh khi nhấn, thuộc tính khác...

</template>
</Parallel>

```
</Storyboard> </VisualState> </VisualStateGroup>
```

<h2><span class="hh-en">Use DoubleAnimation to animate double values</span> <span class="hh-vi">Dùng DoubleAnimation cho giá trị double</span></h2>

<Parallel>
<template #en>

When you set a numeric property like Width or Height on a control in XAML, that sets the value of a double property on the control object. DoubleAnimation gives you a way to gradually change that double value from one value to another over a time period, and is often used to modify the control when it enters a visual state. The control template in AppBarButtonStyle uses DoubleAnimation to animate the focused state by changing the opacity of the two rectangles around the edge of the control from 0 (clear) to 1 (opaque). The duration is zero, which means the animation happens instantly:

</template>
<template #vi>

Đặt Width, Height trong XAML là đặt double. DoubleAnimation đổi dần double trong khoảng thời gian, thường dùng khi vào visual state. AppBarButtonStyle dùng DoubleAnimation đổi opacity hai chữ nhật viền 0→1, thời lượng 0 (tức thì):

</template>
</Parallel>

<figure id="fig-16-071" data-figs="16.71">
  <img src="/figs-vi/ch16/fig-16-071.jpg" alt="Fig. 16.71" />
  <figcaption><strong>Fig. 16.71</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Use DoubleAnimation to animate double values<br><strong>Hình 16.71</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Dùng DoubleAnimation cho giá trị double</figcaption>
</figure>

<Parallel>
<template #en>

Let's experiment with this animation to get a feel for how it works by copying the entire style to your user control, modifying the buttons to use the new style, and then modifying the animation:

</template>
<template #vi>

Thử chép style vào user control, đổi nút dùng style mới, sửa hoạt ảnh:

</template>
</Parallel>

<figure id="fig-16-072" data-figs="16.72">
  <img src="/figs-vi/ch16/fig-16-072.jpg" alt="Fig. 16.72" />
  <figcaption><strong>Fig. 16.72</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Use DoubleAnimation to animate double values<br><strong>Hình 16.72</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Dùng DoubleAnimation cho giá trị double</figcaption>
</figure>

<h2><span class="hh-en">Use object animations to animate object values</span> <span class="hh-vi">Dùng object animation cho giá trị đối tượng</span></h2>

<Parallel>
<template #en>

While some properties on your controls use double values, others use objects. For example, when you set the Foreground property to Black, you're actually setting it to a SolidColorBrush object. You can see an example of this in the animation for your StopwatchButtonStyle's Pressed visual state, which uses an ObjectAnimationUsingKeyFrames animation to change the color of the circle background glyph when the button is pressed:

</template>
<template #vi>

Có thuộc tính double, có thuộc tính object: Foreground = Black thực ra là SolidColorBrush. Thấy ở trạng thái Pressed của StopwatchButtonStyle dùng ObjectAnimationUsingKeyFrames đổi màu glyph nền khi nhấn:

</template>
</Parallel>

```
<VisualState x:Name="Pressed"> <Storyboard> <ObjectAnimationUsingKeyFrames Storyboard.TargetName="BackgroundGlyph" Storyboard.TargetProperty="Foreground"> <DiscreteObjectKeyFrame KeyTime="0" Value="{StaticResource AppBarItemPointerOverBackgroundThemeBrush}"/> </ObjectAnimationUsingKeyFrames> <ObjectAnimationUsingKeyFrames Storyboard.TargetName="Content" Storyboard.TargetProperty="Foreground"> <DiscreteObjectKeyFrame KeyTime="0" Value="{StaticResource AppBarItemPointerOverForegroundThemeBrush}"/> </ObjectAnimationUsingKeyFrames> </Storyboard> </VisualState>
```

<figure id="fig-16-073" data-figs="16.73">
  <img src="/figs-vi/ch16/fig-16-073.jpg" alt="Fig. 16.73" />
  <figcaption><strong>Fig. 16.73</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Use object animations to animate object values<br><strong>Hình 16.73</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Dùng object animation cho giá trị đối tượng</figcaption>
</figure>

<Parallel>
<template #en>

Key frame animations work by creating key frames. A key frame is a discrete event that happens at a specific times during the animation. You can see how this works by adding a third animation to the Pressed storyboard. Add this right above the closing &lt;/Storyboard&gt; tag:

</template>
<template #vi>

Key frame animation tạo key frame — sự kiện rời rạc tại thời điểm xác định. Thêm hoạt ảnh thứ ba vào Pressed storyboard trước &lt;/Storyboard&gt;:

</template>
</Parallel>

```
<ObjectAnimationUsingKeyFrames Storyboard.TargetName="Content" Storyboard.TargetProperty="Visibility"> <DiscreteObjectKeyFrame KeyTime="0:0:0" Value="Visible"/> <DiscreteObjectKeyFrame KeyTime="0:0:0.2" Value="Collapsed"/> <DiscreteObjectKeyFrame KeyTime="0:0:0.4" Value="Visible"/> <DiscreteObjectKeyFrame KeyTime="0:0:0.6" Value="Collapsed"/> <DiscreteObjectKeyFrame KeyTime="0:0:0.8" Value="Visible"/> </ObjectAnimationUsingKeyFrames>
```

<Parallel>
<template #en>

Run your program again. Now when you press a button, the Content glyph in the button will flash. Notice how the animation stops partway through if you stop pressing the button? That's because the state changed back to Normal, so the animation reset to its starting point.

Here's an example of how a control template for a checkbox uses visual states: http://msdn.microsoft.com/en-us/library/windows/apps/xaml/hh465374.aspx

</template>
<template #vi>

Chạy lại, nhấn nút glyph Content nhấp nháy. Nhả sớm thì hoạt ảnh dừng giữa vì về Normal, reset về đầu. / Ví dụ control template checkbox dùng visual states: http://msdn.microsoft.com/en-us/library/windows/apps/xaml/hh465374.aspx

</template>
</Parallel>

<h2><span class="hh-en">Build an analog stopwatch using the same ViewModel</span> <span class="hh-vi">Xây đồng hồ kim dùng cùng ViewModel</span></h2>

<Parallel>
<template #en>

The MVVM pattern decouples the View from the ViewModel, and the ViewModel from the Model. This is really useful if you need to make changes to one of the layers. Because of that decoupling, you can be very confident that the changes you make will not cause the "shotgun surgery" effect and ripple into the other layers. So did we do a good job decoupling the stopwatch program's View from its ViewModel? There's one way to be sure: let's build an entirely new View without changing the existing classes in the ViewModel. The only change you'll need in the C# code is a new converter in the ViewModel that converts minutes and seconds into angles.

</template>
<template #vi>

MVVM tách View khỏi ViewModel, ViewModel khỏi Model, dễ sửa từng tầng không gây shotgun surgery. Đã tách tốt View đồng hồ khỏi ViewModel chưa? Cách chắc: xây View hoàn toàn mới không đổi lớp ViewModel, chỉ thêm converter đổi phút, giây sang góc.

</template>
</Parallel>

<h2><span class="hh-en">Add a converter to convert time to angles.</span> <span class="hh-vi">Thêm converter thời gian sang góc.</span></h2>

<Parallel>
<template #en>

Add the AngleConverter class to the ViewModel folder. You'll use it for the hands on the face.

Remember how you used the data classes you built for Jimmy's Comics in Chapter 14 and reused them to create a Split App without making any changes? This is the same idea.

</template>
<template #vi>

Thêm AngleConverter vào ViewModel cho kim. / Nhớ dùng lớp dữ liệu Jimmy's Comics Chương 14 tái dùng xây Split App không đổi gì? Cùng ý.

</template>
</Parallel>

<figure id="fig-16-074" data-figs="16.74">
  <img src="/figs-vi/ch16/fig-16-074.jpg" alt="Fig. 16.74" />
  <figcaption><strong>Fig. 16.74</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Add a converter to convert time to angles.<br><strong>Hình 16.74</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Thêm converter thời gian sang góc.</figcaption>
</figure>

<figure id="fig-16-075" data-figs="16.75">
  <img src="/figs-vi/ch16/fig-16-075.jpg" alt="Fig. 16.75" />
  <figcaption><strong>Fig. 16.75</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Add a converter to convert time to angles.<br><strong>Hình 16.75</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Thêm converter thời gian sang góc.</figcaption>
</figure>

<figure id="fig-16-076" data-figs="16.76">
  <img src="/figs-vi/ch16/fig-16-076.jpg" alt="Fig. 16.76" />
  <figcaption><strong>Fig. 16.76</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Add a converter to convert time to angles.<br><strong>Hình 16.76</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Thêm converter thời gian sang góc.</figcaption>
</figure>

```
d:DesignHeight="300" d:DesignWidth="400" xmlns:viewmodel="using:Stopwatch.ViewModel"> using Windows.UI.Xaml.Data; class AngleConverter : IValueConverter { public object Convert(object value, Type targetType, object parameter, string language) { double parsedValue; if ((value != null) && double.TryParse(value.ToString(), out parsedValue) && (parameter != null)) switch (parameter.ToString()) { case "Hours": return parsedValue * 30; case "Minutes": case "Seconds": return parsedValue * 6; } return 0; } public object ConvertBack(object value, Type targetType, object parameter, string language) { throw new NotImplementedException(); } } An hour value ranges from 0 to 11, so to convert to an angle it's multiplied by 30. Minutes and seconds range from 0 to 60, so the angle conversion means multiplying by 6. And add the ViewModel, two converters, and a style to the user control's static resources. VIEW MODEL VIEW Add the new UserControl. Add a new user control called AnalogStopwatch to the View folder and add the ViewModel namespace to the <UserControl> tag. Also, change the design width and height: 2
```

```
<UserControl.Resources> <viewmodel:StopwatchViewModel x:Name="viewModel"/> <viewmodel:BooleanNotConverter x:Key="notConverter"/> <viewmodel:AngleConverter x:Key="angleConverter"/> <Style TargetType="TextBlock"> <Setter Property="RenderTransformOrigin" Value="0.5,0.5"/> <Setter Property="Foreground" Value="Black"/> <Setter Property="FontSize" Value="20"/> </Style> </UserControl.Resources>
```

<h2><span class="hh-en">Add the face and hands to the Grid. 3</span> <span class="hh-vi">Thêm mặt và kim vào Grid. 3</span></h2>

<Parallel>
<template #en>

Modify the &lt;Grid&gt; tag to add the stopwatch face, using four rectangles for hands.

</template>
<template #vi>

Sửa &lt;Grid&gt; thêm mặt đồng hồ, bốn hình chữ nhật làm kim.

</template>
</Parallel>

<figure id="fig-16-077" data-figs="16.77">
  <img src="/figs-vi/ch16/fig-16-077.jpg" alt="Fig. 16.77" />
  <figcaption><strong>Fig. 16.77</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Add the face and hands to the Grid. 3<br><strong>Hình 16.77</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Thêm mặt và kim vào Grid. 3</figcaption>
</figure>

```
<Grid x:Name="baseGrid" DataContext="{StaticResource ResourceKey=viewModel}"> <Grid.ColumnDefinitions> <ColumnDefinition Width="400"/> </Grid.ColumnDefinitions> <Ellipse Width="300" Height="300" Stroke="Black" StrokeThickness="2"> <Ellipse.Fill> <LinearGradientBrush EndPoint="0.5,1" StartPoint="0.5,0"> <LinearGradientBrush.RelativeTransform> <CompositeTransform CenterY="0.5" CenterX="0.5" Rotation="45"/> </LinearGradientBrush.RelativeTransform> <GradientStop Color="#FFB03F3F"/> <GradientStop Color="#FFE4CECE" Offset="1"/> </LinearGradientBrush> </Ellipse.Fill> </Ellipse> <Rectangle RenderTransformOrigin="0.5,0.5" Width="2" Height="150" Fill="Black"> <Rectangle.RenderTransform> <TransformGroup> <TranslateTransform Y="-60"/> <RotateTransform Angle="{Binding Seconds, Converter={StaticResource ResourceKey=angleConverter}, ConverterParameter=Seconds}"/> </TransformGroup> </Rectangle.RenderTransform> </Rectangle> <Rectangle RenderTransformOrigin="0.5,0.5" Width="4" Height="100" Fill="Black"> <Rectangle.RenderTransform> <TransformGroup> <TranslateTransform Y="-50"/> <RotateTransform Angle="{Binding Minutes, Converter={StaticResource ResourceKey=angleConverter}, ConverterParameter=Minutes}"/> </TransformGroup> </Rectangle.RenderTransform> </Rectangle> <Rectangle RenderTransformOrigin="0.5,0.5" Width="1" Height="150" Fill="Yellow"> <Rectangle.RenderTransform> <TransformGroup> <TranslateTransform Y="-60"/> <RotateTransform Angle="{Binding LapSeconds, Converter={StaticResource ResourceKey=angleConverter}, ConverterParameter=Seconds}"/> </TransformGroup> </Rectangle.RenderTransform> </Rectangle> <Rectangle RenderTransformOrigin="0.5,0.5" Width="2" Height="100" Fill="Yellow"> <Rectangle.RenderTransform> <TransformGroup> <TranslateTransform Y="-50"/> <RotateTransform Angle="{Binding LapMinutes, Converter={StaticResource ResourceKey=angleConverter}, ConverterParameter=Minutes}"/> </TransformGroup> </Rectangle.RenderTransform> </Rectangle> <Ellipse Width="10" Height="10" Fill="Black"/> </Grid> This draws an extra circle in the middle to cover up where the hands overlap. Since it's at the bottom of the Grid, it's drawn last and ends up on top. This is the face of the stopwatch. It has a black outline and a grayish gradient background. Setting the column width keeps it from expanding to fill whatever container it's in. Here's the second hand. It's a long, thin Rectangle with a translate and rotate transform. Here's the minute hand. There are two yellow hands for the lap time. Every control can have one RenderTransform section. The TransformGroup tag lets you apply multiple transforms to the same control.
```

<figure id="fig-16-078" data-figs="16.78">
  <img src="/figs-vi/ch16/fig-16-078.jpg" alt="Fig. 16.78" />
  <figcaption><strong>Fig. 16.78</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Add the face and hands to the Grid. 3<br><strong>Hình 16.78</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Thêm mặt và kim vào Grid. 3</figcaption>
</figure>

<h2><span class="hh-en">Add the buttons to the stopwatch. 4</span> <span class="hh-vi">Thêm nút vào đồng hồ. 4</span></h2>

<Parallel>
<template #en>

Let's add buttons to the analog stopwatch. They'll use the same style you copied into BasicStopwatch.xaml, but copying and pasting it again doesn't make any sense at all. Luckily, you've already seen a way to deal with this: using a resource dictionary, just like the one that you saw in StandardStyles.xaml. So add a new Resource Dictionary item called StopwatchStyles.xaml into the View folder (it's in the same New Item dialog as User Control). Then cut the entire StopwatchButtonStyle from BasicStopwatch. xaml and paste it into your new StopwatchStyles.xaml file.

</template>
<template #vi>

Thêm nút đồng hồ kim, dùng style đã chép vào BasicStopwatch — chép dán lại vô nghĩa. Dùng Resource Dictionary như StandardStyles.xaml. Thêm StopwatchStyles.xaml vào View (cùng dialog User Control), cắt StopwatchButtonStyle dán vào.

</template>
</Parallel>

```
<ResourceDictionary xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation" xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml" xmlns:local="using:Stopwatch.View"> <Style x:Key="StopwatchButtonStyle" TargetType="ButtonBase"> <Setter Property="Foreground" Value="{StaticResource AppBarItemForegroundThemeBrush}"/> ...
```

<h2><span class="hh-en">&lt;/Style&gt;</span> <span class="hh-vi">&lt;/Style&gt;</span></h2>

<Parallel>
<template #en>

&lt;/ResoucreDictionary&gt;

Next, edit App.xaml to add your dictionary to your app's resources. When you create a new Windows Store app, the IDE creates the App.xaml file with a single &lt;Application.Resources&gt; tag, and this is how your app knows about the styles in StandardStyles.xaml. Modify the tag to add your new resource dictionary:

</template>
<template #vi>

&lt;/ResoucreDictionary&gt; / Sửa App.xaml thêm dictionary vào tài nguyên. App mới có &lt;Application.Resources&gt; chứa StandardStyles.xaml. Sửa thêm dictionary:

</template>
</Parallel>

```
<Application.Resources> <ResourceDictionary> <ResourceDictionary.MergedDictionaries> <!-- Styles that define common aspects of the platform look and feel Required by Visual Studio project and item templates --> <ResourceDictionary Source="Common/StandardStyles.xaml"/> <ResourceDictionary Source="View/StopwatchStyles.xaml"/> </ResourceDictionary.MergedDictionaries> </ResourceDictionary> </Application.Resources> When you add this line to App.xaml, it merges the styles from your new StopwatchStyles. xaml into the app's resources.
```

<Parallel>
<template #en>

Now you can add the buttons. You can just copy and paste the whole StackPanel into the new control.

</template>
<template #vi>

Giờ thêm nút, chép dán cả StackPanel:

</template>
</Parallel>

```
<StackPanel Orientation="Horizontal" VerticalAlignment="Bottom"> <Button Style="{StaticResource StopwatchButtonStyle}" IsEnabled="{Binding Running, Converter={StaticResource notConverter}}" AutomationProperties.Name="Start" Click="StartButton_Click">&#xE102;</Button> <Button Style="{StaticResource StopwatchButtonStyle}" AutomationProperties.Name="Stop" IsEnabled="{Binding Running}" Click="StopButton_Click">&#xE103;</Button> <Button Style="{StaticResource StopwatchButtonStyle}" AutomationProperties.Name="Reset" Click="ResetButton_Click">&#xE10E;</Button> <Button Style="{StaticResource StopwatchButtonStyle}" AutomationProperties.Name="Lap" IsEnabled="{Binding Running}" Click="LapButton_Click">&#xE16D;</Button> Add the vertical alignment to put the buttons on the bottom. We like the way the buttons look when they overlap the face. You can also add them to a second row in the grid to put them below the face.
```

<Parallel>
<template #en>

&lt;/StackPanel&gt;

</template>
<template #vi>

&lt;/StackPanel&gt;

</template>
</Parallel>

<h2><span class="hh-en">Modify the code-behind and update the main page. 5</span> <span class="hh-vi">Sửa code-behind cập nhật trang chính. 5</span></h2>

<Parallel>
<template #en>

You added buttons, but you still need to add their event handler methods. The code-behind for the buttons is the same as in the basic stopwatch:

</template>
<template #vi>

Thêm nút rồi cần handler, code-behind y hệt đồng hồ cơ bản:

</template>
</Parallel>

```
private void StartButton_Click(object sender, RoutedEventArgs e) { viewModel.Start(); } private void StopButton_Click(object sender, RoutedEventArgs e) { viewModel.Stop(); } private void ResetButton_Click(object sender, RoutedEventArgs e) { viewModel.Reset(); } private void LapButton_Click(object sender, RoutedEventArgs e) { viewModel.Lap(); }
```

<Parallel>
<template #en>

Now you just need to modify your MainPage.xaml to add an AnalogStopwatch control:

</template>
<template #vi>

Sửa MainPage.xaml thêm AnalogStopwatch:

</template>
</Parallel>

```
<StackPanel Orientation="Vertical" Grid.Row="1" Margin="120,0"> <view:BasicStopwatch Margin="0,0,0,40" /> <view:AnalogStopwatch/> </StackPanel>
```

<Parallel>
<template #en>

Run your app. Now you have two stopwatch controls on the page.

</template>
<template #vi>

Chạy: trang có hai đồng hồ.

</template>
</Parallel>

<figure id="fig-16-079" data-figs="16.79">
  <img src="/figs-vi/ch16/fig-16-079.jpg" alt="Fig. 16.79" />
  <figcaption><strong>Fig. 16.79</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Modify the code-behind and update the main page. 5<br><strong>Hình 16.79</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Sửa code-behind cập nhật trang chính. 5</figcaption>
</figure>

<h2><span class="hh-en">UI controls can be instantiated with C# code, too</span> <span class="hh-vi">Điều khiển UI cũng tạo bằng C# được</span></h2>

<Parallel>
<template #en>

You already know that your XAML code instantiates classes in the Windows.UI namespace, and you even used the Watch window in the IDE back in Chapter 10 to explore them. But what if you want to create controls from inside your code? Well, controls are just objects, so you can create them and work with them just like you would with any other object. Go ahead and modify the code-behind to add markings to the face of your analog stopwatch.

</template>
<template #vi>

XAML khởi tạo lớp Windows.UI, Watch Chương 10 soi được. Muốn tạo điều khiển từ code? Điều khiển chỉ là đối tượng, tạo thao tác như thường. Sửa code-behind thêm vạch cho mặt đồng hồ kim.

</template>
</Parallel>

```
using Windows.UI; using Windows.UI.Xaml.Shapes; using Windows.UI.Xaml.Media; public sealed partial class AnalogStopwatch : UserControl { public AnalogStopwatch() { this.InitializeComponent(); AddMarkings(); } private void AddMarkings() { for (int i = 0; i < 360; i += 3) { Rectangle rectangle = new Rectangle(); rectangle.Width = (i % 30 == 0) ? 3 : 1; rectangle.Height = 15; rectangle.Fill = new SolidColorBrush(Colors.Black); rectangle.RenderTransformOrigin = new Point(0.5, 0.5); TransformGroup transforms = new TransformGroup(); transforms.Children.Add(new TranslateTransform() { Y = -140 }); transforms.Children.Add(new RotateTransform() { Angle = i }); rectangle.RenderTransform = transforms; baseGrid.Children.Add(rectangle); } } // ... the button event handlers stay the same You need the Windows.UI namespace for the Colors class, the Windows.UI.Xaml.Shapes namespace for the Rectangle and transforms, and the Windows.UI.Xaml.Media namespace for SolidColorBrush. Modify the constructor to call a method that adds the markings. This creates instances of the same Rectangle object that you created with the <Rectangle> tag. This statement uses the % modulo operator to make the marks for the hours thicker than the ones for the minutes. i % 30 returns 0 only if i is divisible by 30. Flip back to the XAML for the hour and minute hands. This code sets up exactly the same transform, except instead of binding the Angle property it sets it to a value.
```

<Parallel>
<template #en>

Controls like Grid, StackPanel, and Canvas have a Children collection with references to all of the other controls contained inside them. You can add controls to the grid with its Add() method, and remove all controls by calling its Clear() method. You add transforms to a TransformGroup the same way.

You used a Binding object to set up data binding in C# code back in Chapter 11. Can you figure out how to remove the XAML to create the Rectangle controls for the hour and minute hands and replace it with C# code to do the same thing?

</template>
<template #vi>

Grid, StackPanel, Canvas có Children chứa điều khiển con; Add(), Clear(). TransformGroup cũng vậy. / Dùng Binding trong C# Chương 11. Thử bỏ XAML tạo Rectangle kim giờ, phút thay bằng C#:

</template>
</Parallel>

<figure id="fig-16-080" data-figs="16.80">
  <img src="/figs-vi/ch16/fig-16-080.jpg" alt="Fig. 16.80" />
  <figcaption><strong>Fig. 16.80</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — UI controls can be instantiated with C# code, too<br><strong>Hình 16.80</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Điều khiển UI cũng tạo bằng C# được</figcaption>
</figure>

<h2><span class="hh-en">C# can build "real" animations, too</span> <span class="hh-vi">C# cũng xây "thật" hoạt ảnh được</span></h2>

<Parallel>
<template #en>

In the C# and XAML world, animation can refer to any property that changes over a specific time period. But in the real world, it means drawings that move and change. So let's build a simple program to do some "real" animation.

</template>
<template #vi>

Trong C#, XAML, animation là thuộc tính đổi theo thời gian; đời thực là hình vẽ chuyển động. Xây chương trình "thật" để vẽ chuyển động.

</template>
</Parallel>

<figure id="fig-16-081" data-figs="16.81">
  <img src="/figs-vi/ch16/fig-16-081.jpg" alt="Fig. 16.81" />
  <figcaption><strong>Fig. 16.81</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — C# can build "real" animations, too<br><strong>Hình 16.81</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — C# cũng xây "thật" hoạt ảnh được</figcaption>
</figure>

<figure id="fig-16-082" data-figs="16.82">
  <img src="/figs-vi/ch16/fig-16-082.jpg" alt="Fig. 16.82" />
  <figcaption><strong>Fig. 16.82</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — C# can build "real" animations, too<br><strong>Hình 16.82</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — C# cũng xây "thật" hoạt ảnh được</figcaption>
</figure>

<Parallel>
<template #en>

Each of these animated bees is a single frame of animation that's slightly different than the one before and after it. If we show them quickly in order and back (frame #1, then #2, #3, #4, and then back to #3 and #2), it will look like it's flapping its wings.

</template>
<template #vi>

Mỗi ong hoạt ảnh là một khung khác nhẹ so khung trước, sau. Chiếu nhanh theo thứ tự rồi lùi (1,2,3,4,3,2) sẽ như vỗ cánh.

</template>
</Parallel>

<figure id="fig-16-083" data-figs="16.83">
  <img src="/figs-vi/ch16/fig-16-083.jpg" alt="Fig. 16.83" />
  <figcaption><strong>Fig. 16.83</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — C# can build "real" animations, too<br><strong>Hình 16.83</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — C# cũng xây "thật" hoạt ảnh được</figcaption>
</figure>

<h2><span class="hh-en">Download the images for this chapter from the Head First Labs website:</span> <span class="hh-vi">Tải ảnh chương này từ Head First Labs:</span></h2>

<Parallel>
<template #en>

www.headfirstlabs.com/books/ hfcsharp/ This is more like what comes to mind when I think animation...

</template>
<template #vi>

www.headfirstlabs.com/books/hfcsharp/ Đây mới là hoạt ảnh tôi nghĩ tới...

</template>
</Parallel>

<h2><span class="hh-en">Keep an open mind about animation.</span> <span class="hh-vi">Cởi mở với hoạt ảnh.</span></h2>

<Parallel>
<template #en>

Watch carefully when you bring up the Windows Start page, open an About window, hover over a button, or do any number of things in Windows apps. Animations are everywhere, and once you start looking for them, you'll keep seeing them.

2

</template>
<template #vi>

Chú ý khi mở Start, About, rê nút, làm gì đó trong Windows: hoạt ảnh khắp nơi, một khi để ý là thấy hoài. / 2

</template>
</Parallel>

<h2><span class="hh-en">Create a project and add the pictures</span> <span class="hh-vi">Tạo dự án thêm ảnh</span></h2>

<Parallel>
<template #en>

Let's get started with the project. Create a new Windows Store project called AnimatedBee. Download the four images (they're .png files) from the Head First Labs website. Then add each one to the Assets folder. You'll also need to create View, Model, and ViewModel folders.

Your bees will be happily flapping their wings when you flip the page.

</template>
<template #vi>

Bắt đầu dự án AnimatedBee. Tải bốn ảnh .png từ Head First Labs vào Assets. Tạo View, Model, ViewModel. / Ong sẽ vỗ cánh khi lật trang.

</template>
</Parallel>

<figure id="fig-16-084" data-figs="16.84">
  <img src="/figs-vi/ch16/fig-16-084.jpg" alt="Fig. 16.84" />
  <figcaption><strong>Fig. 16.84</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Create a project and add the pictures<br><strong>Hình 16.84</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Tạo dự án thêm ảnh</figcaption>
</figure>

<figure id="fig-16-085" data-figs="16.85">
  <img src="/figs-vi/ch16/fig-16-085.jpg" alt="Fig. 16.85" />
  <figcaption><strong>Fig. 16.85</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Create a project and add the pictures<br><strong>Hình 16.85</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Tạo dự án thêm ảnh</figcaption>
</figure>

<h2><span class="hh-en">Create a user control to animate a picture</span> <span class="hh-vi">Tạo user control hoạt ảnh cho ảnh</span></h2>

```
Let's encapsulate all of the frame-by-frame animation code. Add a user control called AnimatedImage to your View folder. It has very little XAML-all of the intelligence is in the code-behind. Here's everything inside the <UserControl> tag in the XAML: using Windows.UI.Xaml.Media.Animation; using Windows.UI.Xaml.Media.Imaging; public sealed partial class AnimatedImage : UserControl { public AnimatedImage() { this.InitializeComponent(); } public AnimatedImage(IEnumerable<string> imageNames, TimeSpan interval) : this() { StartAnimation(imageNames, interval); } public void StartAnimation(IEnumerable<string> imageNames, TimeSpan interval) { Storyboard storyboard = new Storyboard(); ObjectAnimationUsingKeyFrames animation = new ObjectAnimationUsingKeyFrames(); Storyboard.SetTarget(animation, image); Storyboard.SetTargetProperty(animation, "Source"); TimeSpan currentInterval = TimeSpan.FromMilliseconds(0); foreach (string imageName in imageNames) { ObjectKeyFrame keyFrame = new DiscreteObjectKeyFrame(); keyFrame.Value = CreateImageFromAssets(imageName); keyFrame.KeyTime = currentInterval; animation.KeyFrames.Add(keyFrame); currentInterval = currentInterval.Add(interval); } storyboard.RepeatBehavior = RepeatBehavior.Forever; storyboard.AutoReverse = true; storyboard.Children.Add(animation); storyboard.Begin(); } private static BitmapImage CreateImageFromAssets(string imageFilename) { return new BitmapImage(new Uri("ms-appx:///Assets/" + imageFilename)); } } <Grid> <Image x:Name="image" Stretch="Fill"/> </Grid> The work is done in the code-behind. Notice its overloaded constructor that calls the StartAnimation() method, which creates storyboard and key frame animation objects to animate the Source property of the Image control. BitmapImage is in the Media.Imaging namespace. Storyboard and the other animation classes are in the Media.Animation namespace. Every control must have a parameterless constructor if you want to create an instance of the control using XAML. You can still add overloaded constructors, but that's only useful if you're writing code to create the control. The static SetTarget() and SetTargetProperty() methods from the Storyboard class set the target object being animated ("image") and the property that will change ("Source"). Once the Storyboard object is set up and animations have been added to its Children collection, call its Begin() method to start the animation.
```

<h2><span class="hh-en">Make your bees fly around a page</span> <span class="hh-vi">Cho ong bay quanh trang</span></h2>

<Parallel>
<template #en>

Let's take your AnimatedImage control out for a test flight.

</template>
<template #vi>

Đưa AnimatedImage ra thử chuyến bay.

</template>
</Parallel>

<figure id="fig-16-086" data-figs="16.86">
  <img src="/figs-vi/ch16/fig-16-086.jpg" alt="Fig. 16.86" />
  <figcaption><strong>Fig. 16.86</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Make your bees fly around a page<br><strong>Hình 16.86</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Cho ong bay quanh trang</figcaption>
</figure>

<h2><span class="hh-en">Replace MainPage.xaml with a basic page in the View folder. 1</span> <span class="hh-vi">Thay MainPage.xaml bằng Basic Page trong View. 1</span></h2>

<Parallel>
<template #en>

Add a Basic Page to your View folder called FlyingBees.xaml. Delete MainPage.xaml from the project. Then modify App.xaml.cs to navigate to your new page on startup:

</template>
<template #vi>

Thêm Basic Page FlyingBees.xaml vào View, xóa MainPage.xaml, sửa App.xaml.cs điều hướng lúc khởi động:

</template>
</Parallel>

```
if (!rootFrame.Navigate(typeof(View.FlyingBees), args.Arguments))
```

<h2><span class="hh-en">The bees will fly around a Canvas control. 2</span> <span class="hh-vi">Ong bay quanh Canvas. 2</span></h2>

<Parallel>
<template #en>

First, change the AppName static resource to Flying Bees. Then add an xmlns property to the new page's &lt;common:LayoutAwarePage&gt; tag to let it access the View namespace:

Unload and reload the project if this doesn't compile.

</template>
<template #vi>

Đổi AppName Flying Bees, thêm xmlns vào &lt;common:LayoutAwarePage&gt; truy cập View:

Unload/reload nếu không biên dịch.

</template>
</Parallel>

```
xmlns:view="using:AnimatedBee.View" If you used a different project name, make sure you use the correct namespace instead of AnimatedBee.
```

<Parallel>
<template #en>

Next, add a Canvas control to FlyingBees.xaml. A Canvas control is a container, so it can contain other controls like a Grid or StackPanel. The difference is that a Canvas lets you set the coordinates of the controls using the Canvas.Left and Canvas.Top properties. You used a Canvas back in Chapter 1 to create the play area for Save the Humans. Here's the XAML to add to FlyingBees.xaml:

</template>
<template #vi>

Thêm Canvas vào FlyingBees.xaml (container như Grid, StackPanel, khác ở chỗ đặt tọa độ Canvas.Left, Canvas.Top; dùng Chương 1 làm khu chơi Save the Humans):

</template>
</Parallel>

```
<Canvas Grid.Row="1" Background="SkyBlue" Width="600" HorizontalAlignment="Left" Margin="120,0,120,120"> <view:AnimatedImage Canvas.Left="55" Canvas.Top="40" x:Name="firstBee" Width="50" Height="50"/> <view:AnimatedImage Canvas.Left="80" Canvas.Top="260" x:Name="secondBee" Width="200" Height="200"/> <view:AnimatedImage Canvas.Left="230" Canvas.Top="100" x:Name="thirdBee" Width="300" Height="125"/> </Canvas>
```

<Parallel>
<template #en>

The AnimatedImage control is invisible until its CreateFrameImages() method is called, so the controls in the Canvas will only show up as outlines. You can select them using the Document Outline. Try dragging the controls around the canvas to see the Canvas.Left and Canvas.Top properties change.

</template>
<template #vi>

AnimatedImage vô hình tới khi CreateFrameImages() gọi, nên control trong Canvas chỉ hiện viền. Chọn bằng Document Outline, kéo thử xem Left, Top đổi.

</template>
</Parallel>

<figure id="fig-16-087" data-figs="16.87">
  <img src="/figs-vi/ch16/fig-16-087.jpg" alt="Fig. 16.87" />
  <figcaption><strong>Fig. 16.87</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — The bees will fly around a Canvas control. 2<br><strong>Hình 16.87</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Ong bay quanh Canvas. 2</figcaption>
</figure>

<h2><span class="hh-en">Add the code-behind for the page.</span> <span class="hh-vi">Thêm code-behind trang.</span></h2>

<Parallel>
<template #en>

You'll need this using statement for the namespace that contains Storyboard and DoubleAnimation:

</template>
<template #vi>

Cần using cho namespace chứa Storyboard, DoubleAnimation:

</template>
</Parallel>

```
using Windows.UI.Xaml.Media.Animation;
```

<Parallel>
<template #en>

Now you can modify the constructor in FlyingBees.xaml.cs to start up the bee animation. Let's also create a DoubleAnimation to animate the Canvas.Left property. Compare the code for creating a storyboard and animation to the XAML code with &lt;DoubleAnimation&gt; earlier in the chapter.

Instead of using a &lt;Storyboard&gt; tag and a

</template>
<template #vi>

Sửa hàm khởi tạo FlyingBees.xaml.cs khởi động hoạt ảnh ong, tạo DoubleAnimation cho Canvas.Left. So sánh code tạo storyboard, animation với &lt;DoubleAnimation&gt; đầu chương. / Thay vì &lt;Storyboard&gt; và

</template>
</Parallel>

```
public FlyingBees() { this.InitializeComponent(); List<string> imageNames = new List<string>(); imageNames.Add("Bee animation 1.png"); imageNames.Add("Bee animation 2.png"); imageNames.Add("Bee animation 3.png"); imageNames.Add("Bee animation 4.png"); firstBee.StartAnimation(imageNames, TimeSpan.FromMilliseconds(50)); secondBee.StartAnimation(imageNames, TimeSpan.FromMilliseconds(10)); thirdBee.StartAnimation(imageNames, TimeSpan.FromMilliseconds(100)); Storyboard storyboard = new Storyboard(); DoubleAnimation animation = new DoubleAnimation(); Storyboard.SetTarget(animation, firstBee); Storyboard.SetTargetProperty(animation, "(Canvas.Left)"); animation.From = 50; animation.To = 450; animation.Duration = TimeSpan.FromSeconds(3); animation.RepeatBehavior = RepeatBehavior.Forever; animation.AutoReverse = true; storyboard.Children.Add(animation); storyboard.Begin(); The CreateFrameImages() method takes a sequence of asset names and a TimeSpan to set the rate that the frames are updated. The Storyboard is garbagecollected after the animation completes. You can see this for yourself by using to watch it and clicking to refresh it after the animation ends.
```

```
} <DoubleAnimation> tag like earlier in the chapter, you can create the Storyboard and DoubleAnimation objects and set their properties in code.
```

<Parallel>
<template #en>

Run your program. Now you can see three bees flapping their wings. You gave them different intervals, so they flap at different rates because their timers are waiting for different timespans before changing frames. The top bee has its Canvas. Left property animated from 50 to 450 and back, which causes it to move around the page. Take a close look at the properties that are set on the DoubleAnimation object and compare them to the XAML properties you used earlier in the chapter.

</template>
<template #vi>

Chạy: ba ong vỗ cánh với tốc độ khác nhau vì timer đợi khoảng khác. Ong trên có Canvas.Left 50→450→50 nên bay qua trang. Soi thuộc tính DoubleAnimation với XAML đầu chương.

</template>
</Parallel>

<figure id="fig-16-088" data-figs="16.88">
  <img src="/figs-vi/ch16/fig-16-088.jpg" alt="Fig. 16.88" />
  <figcaption><strong>Fig. 16.88</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Add the code-behind for the page.<br><strong>Hình 16.88</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Thêm code-behind trang.</figcaption>
</figure>

<h2><span class="hh-en">Something's not right: there's nothing in your Model or ViewModel folder, and you're creating dummy data in the View. That's not MVVM!</span> <span class="hh-vi">Có gì sai: Model, ViewModel rỗng, dữ liệu giả lại tạo trong View. Đó không phải MVVM!</span></h2>

<Parallel>
<template #en>

If we wanted to add more bees, we'd have to create more controls in the View and then initialize them individually. What if we want different sizes or kinds of bees? Or other things to be animated? If we had a Model that was optimized for data, it would be a lot easier. How can we make this project follow the MVVM pattern?

</template>
<template #vi>

Thêm ong thì tạo thêm control View rồi khởi tạo từng cái. Muốn kích cỡ, loại khác, hay thứ khác chuyển động? Có Model tối ưu dữ liệu dễ hơn. Áp MVVM thế nào?

</template>
</Parallel>

<figure id="fig-16-089" data-figs="16.89">
  <img src="/figs-vi/ch16/fig-16-089.jpg" alt="Fig. 16.89" />
  <figcaption><strong>Fig. 16.89</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Something's not right: there's nothing in your Model or ViewModel folder, and you're creating dummy data in...<br><strong>Hình 16.89</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Có gì sai: Model, ViewModel rỗng, dữ liệu giả lại tạo trong View. Đó không phải MVVM!</figcaption>
</figure>

<figure id="fig-16-090" data-figs="16.90">
  <img src="/figs-vi/ch16/fig-16-090.jpg" alt="Fig. 16.90" />
  <figcaption><strong>Fig. 16.90</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Something's not right: there's nothing in your Model or ViewModel folder, and you're creating dummy data in...<br><strong>Hình 16.90</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Có gì sai: Model, ViewModel rỗng, dữ liệu giả lại tạo trong View. Đó không phải MVVM!</figcaption>
</figure>

<figure id="fig-16-091" data-figs="16.91">
  <img src="/figs-vi/ch16/fig-16-091.jpg" alt="Fig. 16.91" />
  <figcaption><strong>Fig. 16.91</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Something's not right: there's nothing in your Model or ViewModel folder, and you're creating dummy data in...<br><strong>Hình 16.91</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Có gì sai: Model, ViewModel rỗng, dữ liệu giả lại tạo trong View. Đó không phải MVVM!</figcaption>
</figure>

<Parallel>
<template #en>

This is easy. Just add an ObservableCollection of controls, and bind the Children property of the Canvas to it. Why are you making such a big deal about it?

</template>
<template #vi>

Dễ: thêm ObservableCollection điều khiển, liên kết Children của Canvas vào. Sao làm lớn chuyện thế?

</template>
</Parallel>

<h2><span class="hh-en">That won't work. Data binding doesn't work with container controls' Children property-and for good reason.</span> <span class="hh-vi">Không được. Liên kết dữ liệu không làm với Children của container — có lý do chính đáng.</span></h2>

<Parallel>
<template #en>

Data binding is built to work with attached properties, which are the properties that show up in the XAML code. The Canvas object does have a public Children property, but if you try to set it using XAML (Children="{Binding ...}") your code won't compile.

However, you already know how to bind a collection of objects to a XAML control, because you did that with ListView and GridView controls using the ItemsSource property. We can take advantage of that data binding to add child controls to a Canvas.

</template>
<template #vi>

Liên kết dữ liệu làm với attached property trong XAML. Canvas có Children public, nhưng gán Children="{Binding ...}" không biên dịch. / Nhưng bạn đã biết liên kết tập hợp vào ListView, GridView qua ItemsSource. Tận dụng để thêm control con vào Canvas.

</template>
</Parallel>

<h2><span class="hh-en">Use ItemsPanelTemplate to bind controls to a Canvas</span> <span class="hh-vi">Dùng ItemsPanelTemplate liên kết điều khiển vào Canvas</span></h2>

<Parallel>
<template #en>

When you used the ItemsSource property to bind items to a ListView, GridView, or ListBox it didn't matter which one you were binding to, because the ItemsSource property always worked the same way. If you were going to build three classes that had exactly the same behavior, you would put that behavior in a base class and have the three classes extend it, right? Well, the Microsoft team did exactly the same thing when they built the selector controls. The ListView, GridView, and ListBox all extend a class called Selector, which is a subclass of the ItemsControl class that displays a collection of items.

</template>
<template #vi>

ItemsSource trên ListView, GridView, ListBox hoạt động y hệt. Ba lớp cùng hành vi → đưa vào lớp cơ sở. Microsoft làm thế: cả ba kế thừa Selector ← ItemsControl hiển thị tập mục.

</template>
</Parallel>

```
<ItemsControl DataContext="{StaticResource viewModel}" ItemsSource="{Binding Path=Sprites}" Grid.Row="1" Margin="120,0,120,120"> <ItemsControl.ItemsPanel> <ItemsPanelTemplate> <Canvas Background="SkyBlue" /> </ItemsPanelTemplate> </ItemsControl.ItemsPanel> </ItemsControl> xmlns:viewmodel="using:AnimatedBee.ViewModel" <viewmodel:BeeViewModel x:Key="viewModel"/> Next, add an empty class called BeeViewModel to your ViewModel folder, and then add an instance of that class as a static resource to FlyingBees.xaml: 2 We're going to use its ItemsPanel property to set up a template for the panel that controls the layout of the items. Start by adding the ViewModel namespace to FlyingBees.xaml: 1 Edit FlyingBees.xaml.cs and delete all the additional code that you added to the FlyingBees() constructor in the FlyingBees control. Make sure that you don't delete the InitializeComponents() method! Here's the XAML for the ItemsControl. Open FlyingBees.xaml, delete the <Canvas> tag you added, and replace it with this ItemsControl: 43 Use the ItemsPanel property to set up an ItemsPanelTemplate. This contains a single Panel control, and both Grid and Canvas extend the Panel class. Any items bound to ItemsSource will be added to the Panel's Children. You can set up the panel however you want. We'll use a Canvas with a sky blue background. Use the static ViewModel resource as the data context, and bind the ItemsSource to a property called Sprites. When the ItemsControl is created, it creates a Panel to hold all of its items and uses the ItemsPanelTemplate as the control template. If you used a different project name, change AnimatedBee to the correct namespace.
```

<h2><span class="hh-en">The factory method pattern</span> <span class="hh-vi">Mẫu Factory Method</span></h2>

```
using Windows.UI.Xaml.Controls; using Windows.UI.Xaml.Media.Animation; static class BeeHelper { public static AnimatedImage BeeFactory( double width, double height, TimeSpan flapInterval) { List<string> imageNames = new List<string>(); imageNames.Add("Bee animation 1.png"); imageNames.Add("Bee animation 2.png"); imageNames.Add("Bee animation 3.png"); imageNames.Add("Bee animation 4.png"); AnimatedImage bee = new AnimatedImage(imageNames, flapInterval); bee.Width = width; bee.Height = height; return bee; } public static void SetBeeLocation(AnimatedImage bee, double x, double y) { Create a new class in the View folder called BeeHelper. Make sure it's a static class, because it'll only have static methods to help your ViewModel manage its bees. 4 MVVM is just one of many design patterns. One of the most common-and most useful-patterns is the factory method pattern, where you have a "factory" method that creates objects. The factory method is usually static, and the name often ends with "Factory" so it's obvious what's going on. This factory method creates Bee controls. It makes sense to keep this in the View, because it's all UI-related code. When you take a small block of code that's reused a lot and put it in its own (often static) method, it's sometimes called a helper method. Putting helper methods in a static class with a name that ends with "Helper" makes your code easier to read.
```

```
Canvas.SetLeft(bee, x); Canvas.SetTop(bee, y); } public static void MakeBeeMove(AnimatedImage bee, double fromX, double toX, double y) { Canvas.SetTop(bee, y); Storyboard storyboard = new Storyboard(); DoubleAnimation animation = new DoubleAnimation(); Storyboard.SetTarget(animation, bee); Storyboard.SetTargetProperty(animation, "(Canvas.Left)"); animation.From = fromX; animation.To = toX; animation.Duration = TimeSpan.FromSeconds(3); animation.RepeatBehavior = RepeatBehavior.Forever; animation.AutoReverse = true; storyboard.Children.Add(animation); storyboard.Begin(); } } This is the same code that was in the page's constructor. Now it's in
```

<Parallel>
<template #en>

a static helper method.

</template>
<template #vi>

a static helper method.

</template>
</Parallel>

<figure id="fig-16-092" data-figs="16.92">
  <img src="/figs-vi/ch16/fig-16-092.jpg" alt="Fig. 16.92" />
  <figcaption><strong>Fig. 16.92</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — The factory method pattern<br><strong>Hình 16.92</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Mẫu Factory Method</figcaption>
</figure>

<Parallel>
<template #en>

All XAML controls inherit from the UIElement base class in the Windows.UI.Xaml namespace. We explicitly used the namespace (Windows.UI.Xaml.UIElement) in the body of the class instead of adding a using statement to limit the amount of UI-related code we added to the ViewModel.

We used UIElement because it's the most abstract class that all of the sprites extend. For some projects, a subclass like FrameworkElement may be more appropriate, because that's where many properties are defined, including Width, Height, Opacity, HorizontalAlignment, etc.

- Here's the code for the empty BeeViewModel class that you added to the ViewModel folder. By moving the UI-specific code to the View, we can keep the code in the ViewModel simple and specific to managing bee-related logic. 5

A sprite is the term for any 2D image or animation that gets incorporated into a larger game or animation.

</template>
<template #vi>

Mọi control XAML kế thừa UIElement (Windows.UI.Xaml), gõ đầy namespace thay using để hạn chế code UI trong ViewModel. / Dùng UIElement vì trừu tượng nhất các sprite. Dự án khác dùng FrameworkElement hợp hơn (có Width, Height, Opacity, HorizontalAlignment...). / - Đây là BeeViewModel rỗng trong ViewModel. Chuyển code UI sang View giữ ViewModel đơn giản, lo logic ong. 5 / Sprite là ảnh 2D hay hoạt ảnh ghép vào game.

</template>
</Parallel>

```
using View; using System.Collections.ObjectModel; using System.Collections.Specialized; class BeeViewModel { private readonly ObservableCollection<Windows.UI.Xaml.UIElement> _sprites = new ObservableCollection<Windows.UI.Xaml.UIElement>(); public INotifyCollectionChanged Sprites { get { return _sprites; } } public BeeViewModel() { AnimatedImage firstBee = BeeHelper.BeeFactory(50, 50, TimeSpan.FromMilliseconds(50)); _sprites.Add(firstBee); AnimatedImage secondBee = BeeHelper.BeeFactory(200, 200, TimeSpan.FromMilliseconds(10)); _sprites.Add(secondBee); AnimatedImage thirdBee = BeeHelper.BeeFactory(300, 125, TimeSpan.FromMilliseconds(100)); _sprites.Add(thirdBee); BeeHelper.MakeBeeMove(firstBee, 50, 450, 40); BeeHelper.SetBeeLocation(secondBee, 80, 260); BeeHelper.SetBeeLocation(thirdBee, 230, 100); } v We're taking two steps to encapsulate Sprites property. The backing field is marked readonly so it can't be overwritten later, and we expose it as an INotifyCollectionChanged property so other classes can only observe it but not modify it. When the AnimatedImage control is added to the _sprites ObservableCollection that's bound to the ItemsControl's ItemsSource property, the control is added to the item panel, which is created based on the ItemsPanelTemplate. You're changing properties and adding animations on the controls after they were added to the ObservableCollection. Why does that work?
```

<Parallel>
<template #en>

Run your app. It should look exactly the same as before, but now the behavior is split across the layers, with UI-specific code in the View and code that deals with bees and moving in the ViewModel. you are here 4 795 An important reason that we use encapsulation is to prevent one class from accidentally overwriting another class's data. But what's preventing a class from overwriting its own data? The readonly keyword can help with that. Any field that you mark readonly can only be modified in its declaration or in the constructor.

</template>
<template #vi>

Chạy: y hệt trước, nhưng hành vi chia tầng: UI ở View, logic ong, di chuyển ở ViewModel. you are here 4 795 Đóng gói ngừa lớp này ghi đè dữ liệu lớp kia. Nhưng cái gì ngừa lớp tự ghi đè dữ liệu mình? readonly: trường readonly chỉ sửa khi khai báo hoặc hàm khởi tạo.

</template>
</Parallel>

<h2><span class="hh-en">The readonly keyword</span> <span class="hh-vi">Từ khóa readonly</span></h2>

<figure id="fig-16-093" data-figs="16.93">
  <img src="/figs-vi/ch16/fig-16-093.jpg" alt="Fig. 16.93" />
  <figcaption><strong>Fig. 16.93</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — The readonly keyword<br><strong>Hình 16.93</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Từ khóa readonly</figcaption>
</figure>

<Parallel>
<template #en>

This is the last exercise in the book. Your job is to build a program that animates bees and stars. There's a lot of code to write, but you're up to the task...and once you have this working, you'll have all the tools you need to build a complete video game. (Can you guess what's in Lab #3?)

</template>
<template #vi>

Bài tập cuối sách: hoạt ảnh ong và sao. Code nhiều, nhưng bạn đủ sức... xong là có đủ công cụ xây game hoàn chỉnh. (Đoán Lab #3 là gì?)

</template>
</Parallel>

<h2><span class="hh-en">Here's the app you'll create.</span> <span class="hh-vi">Đây là ứng dụng bạn sẽ xây.</span></h2>

<Parallel>
<template #en>

Bees with flapping wings fly around a dark blue canvas, while behind them, stars fade in and out. You'll build a View that contains the bees, stars, and page to display them, a Model that keeps track of where they are and fires off events when bees move or stars change, and a ViewModel to connect the two together.

</template>
<template #vi>

Ong vỗ cánh bay quanh canvas xanh đậm, sau lưng sao mờ dần sáng dần. Xây View chứa ong, sao, trang; Model giữ vị trí, bắn sự kiện khi ong đi, sao đổi; ViewModel nối hai bên.

</template>
</Parallel>

<figure id="fig-16-094" data-figs="16.94">
  <img src="/figs-vi/ch16/fig-16-094.jpg" alt="Fig. 16.94" />
  <figcaption><strong>Fig. 16.94</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Here's the app you'll create.<br><strong>Hình 16.94</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Đây là ứng dụng bạn sẽ xây.</figcaption>
</figure>

<Parallel>
<template #en>

- Create a new Windows Store app project. 2

Create a new project called StarryNight. Next, add the Model, View, and ViewModel folders. Once that's done, you'll need to add an empty class called BeeStarViewModel to the ViewModel folder.

- Create a new Basic Page in the View folder. 3

</template>
<template #vi>

- Tạo Windows Store app StarryNight, thêm Model, View, ViewModel, thêm BeeStarViewModel rỗng. / - Tạo Basic Page trong View. 3

</template>
</Parallel>

<Parallel>
<template #en>

Add a Basic Page in the View folder called BeesOnAStarryNight.xaml. Add the namespace to the toplevel tag in the BeesOnAStarryNight.xaml (it should match your project's name, StarryNight): xmlns:viewmodel="using:StarryNight.ViewModel"

Add the ViewModel as a static resource and change the page name:

&lt;Page.Resources&gt; &lt;viewmodel:BeeStarViewModel x:Name="viewModel"/&gt; &lt;x:String x:Key="AppName"&gt;Bees on a Starry Night&lt;/x:String&gt; &lt;/Page.Resources&gt;

The XAML for the page is exactly the same as FlyingBees.xaml in the last project, except the Canvas control's background is Blue and it has a SizeChanged event handler:

&lt;Canvas Background="Blue" SizeChanged="SizeChangedHandler" /&gt;

</template>
<template #vi>

Thêm Basic Page BeesOnAStarryNight.xaml, xmlns:viewmodel="using:StarryNight.ViewModel", static resource đổi tên:

&lt;Page.Resources&gt; &lt;viewmodel:BeeStarViewModel x:Name="viewModel"/&gt; &lt;x:String x:Key="AppName"&gt;Bees on a Starry Night&lt;/x:String&gt; &lt;/Page.Resources&gt;

XAML y hệt FlyingBees.xaml, Canvas Background="Blue" kèm SizeChanged:

&lt;Canvas Background="Blue" SizeChanged="SizeChangedHandler" /&gt;

</template>
</Parallel>

<Parallel>
<template #en>

The SizeChanged event is fired when a control changes size, with EventArgs properties for the new size.

Chapter 16 Visual Studio comes with a fantastic tool to help you experiment with shapes! Fire up Blend for Visual Studio 2012 and use the pen, pencil, and toolbox to create XAML shapes that you can copy and paste into your C# projects.

There are even more shapes beyond ellipses, rectangles, and polygons: http://msdn.microsoft.com/en-us/library/windows/apps/xaml/hh465055.aspx

</template>
<template #vi>

SizeChanged bắn khi control đổi kích thước, EventArgs có kích mới. / Chương 16 VS2012 có Blend vẽ hình để chép vào C#.

Thêm hình: http://msdn.microsoft.com/en-us/library/windows/apps/xaml/hh465055.aspx

</template>
</Parallel>

<figure id="fig-16-095" data-figs="16.95">
  <img src="/figs-vi/ch16/fig-16-095.jpg" alt="Fig. 16.95" />
  <figcaption><strong>Fig. 16.95</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Here's the app you'll create.<br><strong>Hình 16.95</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Đây là ứng dụng bạn sẽ xây.</figcaption>
</figure>

<figure id="fig-16-096" data-figs="16.96">
  <img src="/figs-vi/ch16/fig-16-096.jpg" alt="Fig. 16.96" />
  <figcaption><strong>Fig. 16.96</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Here's the app you'll create.<br><strong>Hình 16.96</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Đây là ứng dụng bạn sẽ xây.</figcaption>
</figure>

<h2><span class="hh-en">(continued)</span> <span class="hh-vi">(tiếp theo)</span></h2>

<h2><span class="hh-en">Add the BeeStarHelper class to the View.</span> <span class="hh-vi">Thêm BeeStarHelper vào View.</span></h2>

<figure id="fig-16-097" data-figs="16.97">
  <img src="/figs-vi/ch16/fig-16-097.jpg" alt="Fig. 16.97" />
  <figcaption><strong>Fig. 16.97</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Add the BeeStarHelper class to the View.<br><strong>Hình 16.97</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Thêm BeeStarHelper vào View.</figcaption>
</figure>

```
Here's a useful helper class. It's got some familiar tools, and a couple of new ones. Put it in the View folder. using Windows.UI.Xaml; using Windows.UI.Xaml.Controls; using Windows.UI.Xaml.Media.Animation; using Windows.UI.Xaml.Shapes; static class BeeStarHelper { public static AnimatedImage BeeFactory(double width, double height, TimeSpan flapInterval) { List<string> imageNames = new List<string>(); imageNames.Add("Bee animation 1.png"); imageNames.Add("Bee animation 2.png"); imageNames.Add("Bee animation 3.png"); imageNames.Add("Bee animation 4.png"); AnimatedImage bee = new AnimatedImage(imageNames, flapInterval); bee.Width = width; bee.Height = height; return bee; } public static void SetCanvasLocation(UIElement control, double x, double y) { Canvas.SetLeft(control, x); Canvas.SetTop(control, y); } public static void MoveElementOnCanvas(UIElement uiElement, double toX, double toY) { double fromX = Canvas.GetLeft(uiElement); double fromY = Canvas.GetTop(uiElement); Storyboard storyboard = new Storyboard(); DoubleAnimation animationX = CreateDoubleAnimation(uiElement, fromX, toX, "(Canvas.Left)"); DoubleAnimation animationY = CreateDoubleAnimation(uiElement, fromY, toY, "(Canvas.Top)"); storyboard.Children.Add(animationX); storyboard.Children.Add(animationY); storyboard.Begin(); } public static DoubleAnimation CreateDoubleAnimation(UIElement uiElement, double from, double to, string propertyToAnimate) { DoubleAnimation animation = new DoubleAnimation(); Storyboard.SetTarget(animation, uiElement); Storyboard.SetTargetProperty(animation, propertyToAnimate); animation.From = from; animation.To = to; animation.Duration = TimeSpan.FromSeconds(3); return animation; } public static void SendToBack(StarControl newStar) { Canvas.SetZIndex(newStar, -1000); } } "Z Index" means the order the controls are layered on a panel. A control with a higher Z index is drawn on top of one with a lower Z index. Canvas has SetLeft() and GetLeft() methods to set and get the X position of a control. The SetTop() and GetTop() methods set and get the Y position. They work even after a control is added to the Canvas. VIEW We added a helper called CreateDoubleAnimation() that creates a threesecond DoubleAnimation. This method uses it to move a UIElement from its current location to a new point by animating its Canvas.Left and Canvas. Top properties.
```

<h2><span class="hh-en">Add the Bee, Star, and EventArgs classes to the Model.</span> <span class="hh-vi">Thêm Bee, Star, EventArgs vào Model.</span></h2>

<Parallel>
<template #en>

Your model needs to keep track of the bees' positions and sizes, and the stars' positions, and it will fire off events so the ViewModel knows whenever there's a change to a bee or a star.

</template>
<template #vi>

Model theo dõi vị trí, kích cỡ ong, vị trí sao, bắn sự kiện báo ViewModel mỗi đổi.

</template>
</Parallel>

```
using Windows.Foundation; class Bee { public Point Location { get; set; } public Size Size { get; set; } public Rect Position { get { return new Rect(Location, Size); } } public double Width { get { return Position.Width; } } public double Height { get { return Position.Height; } } public Bee(Point location, Size size) { Location = location; Size = size; } }
```

```
using Windows.Foundation; class BeeMovedEventArgs : EventArgs { public Bee BeeThatMoved { get; private set; } public double X { get; private set; } public double Y { get; private set; } public BeeMovedEventArgs(Bee beeThatMoved, double x, double y) { BeeThatMoved = beeThatMoved; X = x; Y = y; } } around.
```

<figure id="fig-16-098" data-figs="16.98">
  <img src="/figs-vi/ch16/fig-16-098.jpg" alt="Fig. 16.98" />
  <figcaption><strong>Fig. 16.98</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Add the Bee, Star, and EventArgs classes to the Model.<br><strong>Hình 16.98</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Thêm Bee, Star, EventArgs vào Model.</figcaption>
</figure>

```
using Windows.Foundation; class Star { public Point Location { get; set; } public Star(Point location) { Location = location; } } Once you get your program working, try adding a Boolean Rotating property to the Star class and use it to make some of your stars slowly spin
```

<Parallel>
<template #en>

The model will fire events that use these EventArgs to tell the ViewModel when changes happen.

</template>
<template #vi>

Model bắn sự kiện dùng EventArgs báo thay đổi.

</template>
</Parallel>

```
using Windows.Foundation; class StarChangedEventArgs : EventArgs { public Star StarThatChanged { get; private set; } public bool Removed { get; private set; } public StarChangedEventArgs(Star starThatChanged, bool removed) { StarThatChanged = starThatChanged; Removed = removed; } }
```

<Parallel>
<template #en>

The Points property on the Polygon control is a collection of Point structs.

The Rect struct has several overloaded constructors, and methods that let you extract its width, height, size, and location (either as a Point or individual X and Y double coordinates).

</template>
<template #vi>

Points của Polygon là tập struct Point. / Struct Rect có hàm khởi tạo nạp chồng, phương thức lấy rộng, cao, kích, vị trí (Point hay X, Y).

</template>
</Parallel>

<h2><span class="hh-en">The Point, Size, and Rect stucts</span> <span class="hh-vi">Các struct Point, Size, Rect</span></h2>

<Parallel>
<template #en>

you are here 4 799 The Windows.Foundation namespace has several very useful structs. Point uses X and Y double properties to store a set of coordinates. Size has two double properties too, Width and Height, and also a special Empty value. Rect stores two coordinates for the top-left and bottom-right corner of a rectangle. It has a lot of useful methods to find its width, height, intersection with other Rects, and more.

</template>
<template #vi>

you are here 4 799 Windows.Foundation có struct hữu ích: Point (X,Y double), Size (Width, Height, Empty), Rect (góc trên trái, dưới phải, giao...).

</template>
</Parallel>

<figure id="fig-16-099" data-figs="16.99">
  <img src="/figs-vi/ch16/fig-16-099.jpg" alt="Fig. 16.99" />
  <figcaption><strong>Fig. 16.99</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — The Point, Size, and Rect stucts<br><strong>Hình 16.99</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Các struct Point, Size, Rect</figcaption>
</figure>

<h2><span class="hh-en">(continued)</span> <span class="hh-vi">(tiếp theo)</span></h2>

<h2><span class="hh-en">Add the BeeStarModel class to the Model.</span> <span class="hh-vi">Thêm BeeStarModel vào Model.</span></h2>

<Parallel>
<template #en>

We've filled in the private fields and a couple of useful methods. Your job is to finish building the BeeStarModel class.

</template>
<template #vi>

Ta điền trường private và vài phương thức, bạn hoàn thiện BeeStarModel.

</template>
</Parallel>

<figure id="fig-16-100" data-figs="16.100">
  <img src="/figs-vi/ch16/fig-16-100.jpg" alt="Fig. 16.100" />
  <figcaption><strong>Fig. 16.100</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Add the BeeStarModel class to the Model.<br><strong>Hình 16.100</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Thêm BeeStarModel vào Model.</figcaption>
</figure>

```
MODEL using Windows.Foundation; class BeeStarModel { public static readonly Size StarSize = new Size(150, 100); private readonly Dictionary<Bee, Point> _bees = new Dictionary<Bee, Point>(); private readonly Dictionary<Star, Point> _stars = new Dictionary<Star, Point>(); private Random _random = new Random(); public BeeStarModel() { _playAreaSize = Size.Empty; } public void Update() { MoveOneBee(); AddOrRemoveAStar(); } private static bool RectsOverlap(Rect r1, Rect r2) { r1.Intersect(r2); if (r1.Width > 0 || r1.Height > 0) return true; return false; } public Size PlayAreaSize { // Add a backing field, and have the set accessor call CreateBees() and CreateStars() } private void CreateBees() { // If the play area is empty, return. If there are already bees, move each of them. // Otherwise, create between 5 and 15 randomly sized bee (40 to 150 pixels), add // it to the _bees collection, and fire the BeeMoved event. } private void CreateStars() { // If the play area is empty, return. If there are already stars, // set each Star's location to a new point and fire the StarChanged // event, otherwise call CreateAStar() between 5 and 10 times. } private void CreateAStar() { // Find a new non-overlapping point, add a new Star object to the // _stars collection, and fire the StarChanged event. } private Point FindNonOverlappingPoint(Size size) { // Find the upper left-hand corner of a rectangle that doesn't overlap any bees or stars // You'll need to try random Rects, then use LINQ queries to find any bees or stars // that overlap (the RectsOverlap() method will be useful). } private void MoveOneBee(Bee bee = null) { // If there are no bees, return. If the bee parameter is null, choose a random bee, // otherwise use the bee argument Then find a new non-overlapping point, update the bee's // location, update the _bees collection, then fire the OnBeeMoved event. } private void AddOrRemoveAStar() { // Flip a coin (_random.Next(2) == 0) and either create a star using CreateAStar() or // remove a star and fire OnStarChanged. Always create a star if there are <= 5, remove // one if >= 20. _stars.Keys.ToList()[_random.Next(_stars.Count)] will find a random star. } // You'll need to add the BeeMoved and StarChanged events and methods to call them. // They use the BeeMovedEventArgs and StarChangedEventArgs classes. } If the method's tried 1,000 random locations and hasn't found one that doesn't overlap, the play area has probably run out of space, so just return any point. The ViewModel will use a timer to call this Update() method periodically. This method checks two Rect structs and returns true if they overlap each other using the Rect.Intersect() method. Size.Empty is a value of Size that's reserved for an empty size. You'll use it to only create bees and stars when the play area is resized. You can use readonly to create a constant struct value. PlayAreaSize is a property.
```

<Parallel>
<template #en>

You can debug your app with the simulator to make sure it works with different screen sizes and orientations.

</template>
<template #vi>

Debug bằng simulator thử nhiều kích thước, hướng màn hình.

</template>
</Parallel>

<figure id="fig-16-101" data-figs="16.101">
  <img src="/figs-vi/ch16/fig-16-101.jpg" alt="Fig. 16.101" />
  <figcaption><strong>Fig. 16.101</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Add the BeeStarModel class to the Model.<br><strong>Hình 16.101</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Thêm BeeStarModel vào Model.</figcaption>
</figure>

<figure id="fig-16-102" data-figs="16.102">
  <img src="/figs-vi/ch16/fig-16-102.jpg" alt="Fig. 16.102" />
  <figcaption><strong>Fig. 16.102</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Add the BeeStarModel class to the Model.<br><strong>Hình 16.102</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Thêm BeeStarModel vào Model.</figcaption>
</figure>

<h2><span class="hh-en">SOLUTION</span> <span class="hh-vi">LỜI GIẢI</span></h2>

<h2><span class="hh-en">Here are the filled-in methods in the BeeStarModel class.</span> <span class="hh-vi">Đây là các phương thức đã điền trong BeeStarModel.</span></h2>

```
using Windows.Foundation; class BeeStarModel { public static readonly Size StarSize = new Size(150, 100); private readonly Dictionary<Bee, Point> _bees = new Dictionary<Bee, Point>(); private readonly Dictionary<Star, Point> _stars = new Dictionary<Star, Point>(); private Random _random = new Random(); public BeeStarModel() { _playAreaSize = Size.Empty; } public void Update() { MoveOneBee(); AddOrRemoveAStar(); } private static bool RectsOverlap(Rect r1, Rect r2) { r1.Intersect(r2); if (r1.Width > 0 || r1.Height > 0) return true; return false; } private Size _playAreaSize; public Size PlayAreaSize { get { return _playAreaSize; } set { _playAreaSize = value; CreateBees(); CreateStars(); } } private void CreateBees() { if (PlayAreaSize == Size.Empty) return; if (_bees.Count() > 0) { List<Bee> allBees = _bees.Keys.ToList(); foreach (Bee bee in allBees) MoveOneBee(bee); } else { int beeCount = _random.Next(5, 10); for (int i = 0; i < beeCount; i++) { int s = _random.Next(50, 100); Size beeSize = new Size(s, s); Point newLocation = FindNonOverlappingPoint(beeSize); Bee newBee = new Bee(newLocation, beeSize); _bees[newBee] = new Point(newLocation.X, newLocation.Y); OnBeeMoved(newBee, newLocation.X, newLocation.Y); } } } We gave these to you. Whenever the PlayAreaSize property changes, the Model updates the _playAreaSize backing field and then calls CreateBees() and CreateStars(). This lets the ViewModel tell the Model to adjust itself whenever the size changeswhich will happen if you run the program on a tablet and change the orientation. If there are already bees, move each of them. MoveOneBee() will find a new nonoverlapping location for each bee and fire a BeeMoved event. If there aren't any bees in the model yet, this creates new Bee objects and sets their locations. Any time a bee is added or changes, we need to fire a BeeMoved event. Here are the methods for the StarControl code-behind: public void FadeIn() { fadeInStoryboard.Begin(); } public void FadeOut() { fadeOutStoryboard.Begin(); }
```

```
private void CreateStars() { if (PlayAreaSize == Size.Empty) return; if (_stars.Count > 0) { foreach (Star star in _stars.Keys) { star.Location = FindNonOverlappingPoint(StarSize); OnStarChanged(star, false); } } else { int starCount = _random.Next(5, 10); for (int i = 0; i < starCount; i++) CreateAStar(); } } private void CreateAStar() { Point newLocation = FindNonOverlappingPoint(StarSize); Star newStar = new Star(newLocation); _stars[newStar] = new Point(newLocation.X, newLocation.Y); OnStarChanged(newStar, false); } private Point FindNonOverlappingPoint(Size size) { Rect newRect; bool noOverlap = false; int count = 0; while (!noOverlap) { newRect = new Rect(_random.Next((int)PlayAreaSize.Width - 150), _random.Next((int)PlayAreaSize.Height - 150), size.Width, size.Height); var overlappingBees = from bee in _bees.Keys where RectsOverlap(bee.Position, newRect) select bee; var overlappingStars = from star in _stars.Keys where RectsOverlap( new Rect(star.Location.X, star.Location.Y, StarSize.Width, StarSize.Height), newRect) select star; if ((overlappingBees.Count() + overlappingStars.Count() == 0) || (count++ > 1000)) noOverlap = true; } return new Point(newRect.X, newRect.Y); } private void MoveOneBee(Bee bee = null) { if (_bees.Keys.Count() == 0) return; if (bee == null) { int beeCount = _stars.Count; List<Bee> bees = _bees.Keys.ToList(); bee = bees[_random.Next(bees.Count)]; } bee.Location = FindNonOverlappingPoint(bee.Size); _bees[bee] = bee.Location; OnBeeMoved(bee, bee.Location.X, bee.Location.Y); } If this iterated 1,000 times, it means we're probably out of nonoverlapping spots in the play area and need to break out of an infinite loop. This creates a random Rect and then checks if it overlaps. We gave it a 250-pixel gap on the right and 150-pixel gap on the bottom so the stars and bees don't leave the play area. These LINQ queries call RectsOverlap() to find any bees or stars that overlap the new Rect. If either return value has a count, the new Rect overlaps something. If there are already stars, we just set each existing star's location to a new point on the PlayArea and fire the StarChanged event. It's up to the ViewModel to handle that event and move the corresponding control.
```

<figure id="fig-16-103" data-figs="16.103">
  <img src="/figs-vi/ch16/fig-16-103.jpg" alt="Fig. 16.103" />
  <figcaption><strong>Fig. 16.103</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Here are the filled-in methods in the BeeStarModel class.<br><strong>Hình 16.103</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Đây là các phương thức đã điền trong BeeStarModel.</figcaption>
</figure>

```
SOLUTION
```

```
private void AddOrRemoveAStar() { if (((_random.Next(2) == 0) || (_stars.Count <= 5)) && (_stars.Count < 20 )) CreateAStar(); else { Star starToRemove = _stars.Keys.ToList()[_random.Next(_stars.Count)]; _stars.Remove(starToRemove); OnStarChanged(starToRemove, true); } } public event EventHandler<BeeMovedEventArgs> BeeMoved; private void OnBeeMoved(Bee beeThatMoved, double x, double y) { EventHandler<BeeMovedEventArgs> beeMoved = BeeMoved; if (beeMoved != null) { beeMoved(this, new BeeMovedEventArgs(beeThatMoved, x, y)); } } public event EventHandler<StarChangedEventArgs> StarChanged; private void OnStarChanged(Star starThatChanged, bool removed) { EventHandler<StarChangedEventArgs> starChanged = StarChanged; if (starChanged != null) { starChanged(this, new StarChangedEventArgs(starThatChanged, removed)); } } } The last few members of the BeeStarModel class. Here are the filled-in methods of the BeeStarViewModel class. These are typical event handlers and methods to fire them. Every time the Update() method is called, we want to either add or remove a star. The CreateAStar() method already creates stars. If we're removing a star, we just remove it from _stars and fire a StarChanged event. We gave these to you. Flip a coin by choosing either 0 or 1 at random, but always create a star if there are under 5 and remove if 20 or more.
```

```
using View; using Model; using System.Collections.ObjectModel; using System.Collections.Specialized; using Windows.Foundation; using DispatcherTimer = Windows.UI.Xaml.DispatcherTimer; using UIElement = Windows.UI.Xaml.UIElement; class BeeStarViewModel { private readonly ObservableCollection<UIElement> _sprites = new ObservableCollection<UIElement>(); public INotifyCollectionChanged Sprites { get { return _sprites; } } private readonly Dictionary<Star, StarControl> _stars = new Dictionary<Star, StarControl>(); private readonly List<StarControl> _fadedStars = new List<StarControl>(); private BeeStarModel _model = new BeeStarModel(); private readonly Dictionary<Bee, AnimatedImage> _bees = new Dictionary<Bee, AnimatedImage>(); private DispatcherTimer _timer = new DispatcherTimer();
```

```
public Size PlayAreaSize { get { return _model.PlayAreaSize; } set { _model.PlayAreaSize = value; } } public BeeStarViewModel() { _model.BeeMoved += BeeMovedHandler; _model.StarChanged += StarChangedHandler; _timer.Interval = TimeSpan.FromSeconds(2); _timer.Tick += timer_Tick; _timer.Start(); } void timer_Tick(object sender, object e) { foreach (StarControl starControl in _fadedStars) _sprites.Remove(starControl); _model.Update(); } void BeeMovedHandler(object sender, BeeMovedEventArgs e) { if (!_bees.ContainsKey(e.BeeThatMoved)) { AnimatedImage beeControl = BeeStarHelper.BeeFactory( e.BeeThatMoved.Width, e.BeeThatMoved.Height, TimeSpan.FromMilliseconds(20)); BeeStarHelper.SetCanvasLocation(beeControl, e.X, e.Y); _bees[e.BeeThatMoved] = beeControl; _sprites.Add(beeControl); } else { AnimatedImage beeControl = _bees[e.BeeThatMoved]; BeeStarHelper.MoveElementOnCanvas(beeControl, e.X, e.Y); } } void StarChangedHandler(object sender, StarChangedEventArgs e) { if (e.Removed) { StarControl starControl = _stars[e.StarThatChanged]; _stars.Remove(e.StarThatChanged); _fadedStars.Add(starControl); starControl.FadeOut(); } else { StarControl newStar; if (_stars.ContainsKey(e.StarThatChanged)) newStar = _stars[e.StarThatChanged]; else { newStar = new StarControl(); _stars[e.StarThatChanged] = newStar; newStar.FadeIn(); BeeStarHelper.SendToBack(newStar); _sprites.Add(newStar); } BeeStarHelper.SetCanvasLocation( newStar, e.StarThatChanged.Location.X, e.StarThatChanged.Location.Y); } } } The ViewModel's PlayAreaSize property just passes through to the property on the Model-but the Model's PlayAreaSize set accessor calls methods that fire BeeMoved and StarChanged events. So when the screen resolution changes: 1) the Canvas fires its SizeChanged event, which 2) updates the ViewModel's PlayAreaSize property, which 3) updates the Model's property, which 4) calls methods to update bees and stars, which 5) fire BeeMoved and StarChanged events, which 6) trigger the ViewModel's event handlers, which 7) update the Sprites collection, which 8) updates the controls on the Canvas. This is an example of loose coupling, where there's no single, central object to coordinate things. This is a very stable way to build software because each object doesn't need to have explicit knowledge of how the other objects work. It just needs to know one small job: handle an event, fire an event, call a method, set a property, etc. If you've done a good job with separation of concerns, your designs often tend to naturally end up being loosely coupled. The _fadedStars collection contains the controls that are currently fading and will be removed the next time the ViewModel's Update() method is called. If a star is being added, it needs to have its FadeIn() method called. If it's already there, it's just being moved because the play area size changed. Either way, we want to move it to its new location on the Canvas.
```

<h2><span class="hh-en">Congratulations! (But you're not done yet...)</span> <span class="hh-vi">Chúc mừng! (Nhưng chưa xong đâu...)</span></h2>

<Parallel>
<template #en>

Did you finish that last exercise? Did you understand everything that was going on? If so, then congratulations-you've learned a whole lot of C#, and probably in less time than you'd expected! The world of programming awaits you.

Still, there are a few things that you should do before you move on to the last lab, if you really want to make sure all the information you put in your brain stays there.

When it comes to programming, there is no magic. Every program works because it was built to work, and all code can be understood.

</template>
<template #vi>

Làm xong bài cuối, hiểu hết rồi thì chúc mừng — bạn học rất nhiều C#, có thể nhanh hơn tưởng! Thế giới lập trình đón bạn.

Trước sang Lab cuối, vài việc để kiến thức ở lại: / Lập trình chẳng có ma thuật. Mọi chương trình chạy vì được xây để chạy, mọi code đều hiểu được.

</template>
</Parallel>

<figure id="fig-16-104" data-figs="16.104">
  <img src="/figs-vi/ch16/fig-16-104.jpg" alt="Fig. 16.104" />
  <figcaption><strong>Fig. 16.104</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Congratulations! (But you're not done yet...)<br><strong>Hình 16.104</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Chúc mừng! (Nhưng chưa xong đâu...)</figcaption>
</figure>

<h2><span class="hh-en">Take one last look through Save the Humans.</span> <span class="hh-vi">Xem lại một lượt Save the Humans.</span></h2>

<Parallel>
<template #en>

If you did everything we asked you to do, you've built Save the Humans twice, once at the beginning of the book and again before you started Chapter 10. Even the second time around, there were parts of it that seemed like magic. But when it comes to programming, there is no magic. So take one last pass through the code that you built. You'll be surprised at how much you understand! There's almost nothing that seals a lesson into your brain like positive reinforcement.

</template>
<template #vi>

Nếu làm đủ, bạn xây Save the Humans hai lần: đầu sách và trước Chương 10. Lần hai vẫn có chỗ như ma thuật. Nhưng chẳng có ma thuật. Xem lại code một lượt, bạn ngạc nhiên vì hiểu nhiều thế! Chẳng gì củng cố bài học bằng phản hồi tích cực.

</template>
</Parallel>

<figure id="fig-16-105" data-figs="16.105">
  <img src="/figs-vi/ch16/fig-16-105.jpg" alt="Fig. 16.105" />
  <figcaption><strong>Fig. 16.105</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Take one last look through Save the Humans.<br><strong>Hình 16.105</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Xem lại một lượt Save the Humans.</figcaption>
</figure>

<h2><span class="hh-en">Talk about it with your friends.</span> <span class="hh-vi">Kể lại cho bạn bè nghe.</span></h2>

<Parallel>
<template #en>

Humans are social animals, and when you talk through things you've learned with your social circle you do a better job of retaining them. And these days, "talking" means social networking, too! Plus, you've really accomplished something here. Go ahead and claim your bragging rights!

</template>
<template #vi>

Con người là động vật xã hội, kể lại điều học cho bạn bè nhớ lâu hơn. Ngày nay "nói" gồm mạng xã hội! Bạn đã đạt được điều gì đó đấy, khoe đi!

</template>
</Parallel>

<h2><span class="hh-en">Take a break. Even better, take a nap.</span> <span class="hh-vi">Nghỉ một chút. Hay hơn, ngủ trưa đi.</span></h2>

<Parallel>
<template #en>

Your brain has absorbed a lot of information, and sometimes the best thing you can do to "lock in" all that new knowledge is to sleep on it. There's a lot of neuroscience research that shows that information absorption is significantly improved after a good night's sleep. So give your brain a well-deserved rest!

...but it's a lot easier to understand code if the programmer used good design patterns and object-oriented programming principles.

</template>
<template #vi>

Não hấp thụ nhiều, đôi khi cách "khóa" kiến thức tốt nhất là ngủ. Nhiều nghiên cứu thần kinh học cho thấy hấp thụ tốt hơn sau giấc ngủ ngon. Nghỉ xứng đáng đi! / ...nhưng code dễ hiểu hơn nhiều nếu lập trình viên dùng design patterns, nguyên lý OOP tốt.

</template>
</Parallel>

<figure id="fig-16-106" data-figs="16.106">
  <img src="/figs-vi/ch16/fig-16-106.jpg" alt="Fig. 16.106" />
  <figcaption><strong>Fig. 16.106</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Take a break. Even better, take a nap.<br><strong>Hình 16.106</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Nghỉ một chút. Hay hơn, ngủ trưa đi.</figcaption>
</figure>

<figure id="fig-16-107" data-figs="16.107">
  <img src="/figs-vi/ch16/fig-16-107.jpg" alt="Fig. 16.107" />
  <figcaption><strong>Fig. 16.107</strong> Figure from Chapter 16: Architecting apps with the MVVM pattern — Take a break. Even better, take a nap.<br><strong>Hình 16.107</strong> Hình từ Chương 16: Kiến trúc ứng dụng với mẫu MVVM — Nghỉ một chút. Hay hơn, ngủ trưa đi.</figcaption>
</figure>
