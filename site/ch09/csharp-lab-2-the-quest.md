---
title: "C# Lab 2: The Quest"
description: "C# Lab 2: Cuộc tìm kiếm"
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 9: Đọc và Ghi tệp</span><span class=\"nav-en\">Chapter 9: Reading and writing files</span></span>"
  link: "/ch09/reading-and-writing-files"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 10: Thiết kế ứng dụng Windows Store với XAML</span><span class=\"nav-en\">Chapter 10: Designing Windows Store apps with XAML</span></span>"
  link: "/ch10/designing-windows-store-apps-with-xaml"
---

<h1><span class="hh-en">C# Lab 2: The Quest</span> <span class="hh-vi">C# Lab 2: Cuộc tìm kiếm</span></h1>

<h2><span class="hh-en">C# Lab The Quest</span> <span class="hh-vi">C# Lab Cuộc tìm kiếm</span></h2>

<Parallel>
<template #en>

This lab gives you a spec that describes a program for you to build, using the knowledge you've gained over the last few chapters.

This project is bigger than the ones you've seen so far. So read the whole thing before you get started, and give yourself a little time. And don't worry if you get stuck-there's nothing new in here, so you can move on in the book and come back to the lab later.

We've filled in a few design details for you, and we've made sure you've got all the pieces you need…and nothing else.

It's up to you to finish the job. There are too many ways to build this lab for us to you a "right" answer. But if you need a hint, other readers have claimed their bragging rights by publishing their solutions on CodePlex, GitHub, and other collaborative source code hosting sites.

</template>
<template #vi>

Lab này đưa đặc tả mô tả chương trình cần xây, dùng kiến thức bạn học qua mấy chương vừa rồi.

Dự án lớn hơn những gì bạn từng thấy. Nên đọc hết trước khi bắt đầu, dành chút thời gian. Đừng lo nếu kẹt — chẳng có gì mới ở đây, bạn tiếp tục đọc sách rồi quay lại lab sau.

Chúng tôi điền sẵn vài chi tiết thiết kế, đảm bảo bạn có đúng mọi mảnh cần... không thừa không thiếu.

Phần hoàn thiện là của bạn. Có quá nhiều cách xây lab này nên không thể chỉ một đáp án "đúng". Nhưng nếu cần gợi ý, độc giả khác đã công bố lời giải trên CodePlex, GitHub và các trang chia sẻ mã nguồn.

</template>
</Parallel>

<h2><span class="hh-en">The spec: build an adventure game</span> <span class="hh-vi">Đặc tả: Xây trò chơi phiêu lưu</span></h2>

<Parallel>
<template #en>

Your job is to build an adventure game where a mighty adventurer is on a quest to defeat level after level of deadly enemies. You'll build a turn-based system, which means the player makes one move and then the enemies make one move. The player can move or attack, and then each enemy gets a chance to move and attack. The game keeps going until the player either defeats all the enemies on all seven levels or dies.

The game window gives an overhead view of the dungeon where the player fights his enemies.

The player can pick up weapons and potions along the way.

It's possible to build Windows Desktop programs that automatically scale to any size display, but that's beyond the scope of what we're teaching. (You'll learn all about how to do that with XAML in the next chapter, but that obviously won't help with WinForms.) However, this means that the inventory PictureBoxes, GroupBoxes, and TableLayoutPanel on the form may look right in the designer, but end up in strange places when you run the program. Just drag them so they look right for your screen when you run the program.

</template>
<template #vi>

Nhiệm vụ xây trò phiêu lưu: một chiến binh hùng mạnh đi tiêu diệt từng màn kẻ thù chết người. Bạn xây hệ thống theo lượt: người chơi đi một nước, rồi kẻ thù đi một nước. Người chơi di chuyển hoặc tấn công, rồi từng kẻ thù được đi và tấn công. Game tiếp tục tới khi người chơi diệt hết kẻ thù cả bảy màn hoặc chết.

Cửa sổ game nhìn từ trên xuống ngục đấu trường.

Người chơi nhặt được vũ khí và thuốc dọc đường.

Có thể xây ứng dụng Windows Desktop tự co giãn theo mọi màn hình, nhưng nằm ngoài phạm vi bài dạy. (Bạn học cách làm với XAML ở chương sau, nhưng không áp dụng cho WinForms.) Nên PictureBox túi đồ, GroupBox và TableLayoutPanel có thể đẹp trong designer nhưng lệch chỗ lúc chạy. Cứ kéo lại cho hợp màn hình khi chạy.

</template>
</Parallel>

<Parallel>
<template #en>

The enemies get a bit of an advantagethey move every turn, and after they move they'll attack the player if he's in range.

The player and enemies move around in the dungeon.

</template>
<template #vi>

Kẻ thù có chút lợi thế: đi mỗi lượt, và sau khi đi sẽ tấn công nếu người chơi trong tầm.

Người chơi và kẻ thù di chuyển trong ngục.

</template>
</Parallel>

<figure id="fig-09-080" data-figs="9.80">
  <img src="/figs-vi/ch09/fig-09-080.jpg" alt="Fig. 9.80" />
  <figcaption><strong>Fig. 9.80</strong> Figure from C# Lab 2: The Quest — The spec: build an adventure game<br><strong>Hình 9.80</strong> Hình từ C# Lab 2: Cuộc tìm kiếm — Đặc tả: Xây trò chơi phiêu lưu</figcaption>
</figure>

<Parallel>
<template #en>

The player moves using the four Move buttons.

These four buttons are used to attack enemies and drink potions. (The player can use any of these buttons to drink an equipped potion.)

The game shows you the number of hit points for the player and enemies. When the player attacks an enemy, the enemy's hit points go down. Once the hit points get down to zero, the enemy or player dies.

Here's the player's inventory. It shows what items the player's picked up, and draws a box around the item that they're currently using. The player clicks on an item to equip it, and uses the Attack button to use the item.

466 Head First Lab #1

</template>
<template #vi>

Người chơi đi bằng bốn nút Move.

Bốn nút này tấn công kẻ thù và uống thuốc. (Nút nào cũng dùng được để uống thuốc đang trang bị.)

Game hiện số máu của người chơi và kẻ thù. Tấn công làm máu kẻ thù giảm. Về 0 thì kẻ thù hay người chơi chết.

Đây là túi đồ: hiện vật đã nhặt, khung quanh vật đang dùng. Nhấn vào vật để trang bị, dùng nút Attack để sử dụng.

466 Head First Lab #1

</template>
</Parallel>

<h2><span class="hh-en">The player picks up weapons…</span> <span class="hh-vi">Người chơi nhặt vũ khí…</span></h2>

<Parallel>
<template #en>

There are weapons and potions scattered around the dungeon that the player can pick up and use to defeat his enemies. All he has to do is move onto a weapon, and it disappears from the floor and appears in his inventory.

</template>
<template #vi>

Vũ khí và thuốc rải rác trong ngục, nhặt và dùng để diệt kẻ thù. Chỉ cần đi lên một vũ khí, nó biến mất khỏi sàn và vào túi đồ.

</template>
</Parallel>

<figure id="fig-09-081" data-figs="9.81">
  <img src="/figs-vi/ch09/fig-09-081.jpg" alt="Fig. 9.81" />
  <figcaption><strong>Fig. 9.81</strong> Figure from C# Lab 2: The Quest — The player picks up weapons…<br><strong>Hình 9.81</strong> Hình từ C# Lab 2: Cuộc tìm kiếm — Người chơi nhặt vũ khí…</figcaption>
</figure>

<h2><span class="hh-en">…and attacks enemies with them</span> <span class="hh-vi">…và dùng chúng tấn công kẻ thù</span></h2>

<figure id="fig-09-082" data-figs="9.82">
  <img src="/figs-vi/ch09/fig-09-082.jpg" alt="Fig. 9.82" />
  <figcaption><strong>Fig. 9.82</strong> Figure from C# Lab 2: The Quest — …and attacks enemies with them<br><strong>Hình 9.82</strong> Hình từ C# Lab 2: Cuộc tìm kiếm — …và dùng chúng tấn công kẻ thù</figcaption>
</figure>

<figure id="fig-09-083" data-figs="9.83">
  <img src="/figs-vi/ch09/fig-09-083.jpg" alt="Fig. 9.83" />
  <figcaption><strong>Fig. 9.83</strong> Figure from C# Lab 2: The Quest — …and attacks enemies with them<br><strong>Hình 9.83</strong> Hình từ C# Lab 2: Cuộc tìm kiếm — …và dùng chúng tấn công kẻ thù</figcaption>
</figure>

<h2><span class="hh-en">Higher levels bring more enemies</span> <span class="hh-vi">Màn cao hơn có nhiều kẻ thù hơn</span></h2>

<Parallel>
<template #en>

There are three different kinds of enemies: a bat, a ghost, and a ghoul. The first level has only a bat. The seventh level is the last one, and it has all three enemies.

The bat flies around somewhat randomly. When it's near the player, it causes a small amount of damage.

</template>
<template #vi>

Có ba loại kẻ thù: dơi, ma và quái xác. Màn một chỉ có dơi. Màn bảy là màn cuối, có cả ba.

Dơi bay khá ngẫu nhiên. Khi gần người chơi, gây ít sát thương.

</template>
</Parallel>

<figure id="fig-09-084" data-figs="9.84">
  <img src="/figs-vi/ch09/fig-09-084.jpg" alt="Fig. 9.84" />
  <figcaption><strong>Fig. 9.84</strong> Figure from C# Lab 2: The Quest — Higher levels bring more enemies<br><strong>Hình 9.84</strong> Hình từ C# Lab 2: Cuộc tìm kiếm — Màn cao hơn có nhiều kẻ thù hơn</figcaption>
</figure>

<figure id="fig-09-085" data-figs="9.85">
  <img src="/figs-vi/ch09/fig-09-085.jpg" alt="Fig. 9.85" />
  <figcaption><strong>Fig. 9.85</strong> Figure from C# Lab 2: The Quest — Higher levels bring more enemies<br><strong>Hình 9.85</strong> Hình từ C# Lab 2: Cuộc tìm kiếm — Màn cao hơn có nhiều kẻ thù hơn</figcaption>
</figure>

<Parallel>
<template #en>

A ghoul moves quickly toward the player, and causes heavy damage when it attacks.

you are here 4 467 A black box around a weapon means it's currently equipped. Different weapons work differently-they have different ranges, some only attack in one direction while others have a wider range, and they cause different levels of damage to the enemies they hit.

The ghost moves slowly toward the player. As soon as it's close to the player, it attacks and causes a medium amount of damage.

</template>
<template #vi>

Quái xác tiến nhanh về phía người chơi, gây sát thương nặng. / you are here 4 467 Khung đen quanh vũ khí nghĩa là đang trang bị. Vũ khí khác nhau: tầm khác, có cái chỉ đánh một hướng, có cái tầm rộng, sát thương khác nhau.

Ma tiến chậm về phía người chơi. Vừa đến gần là tấn công, sát thương trung bình.

</template>
</Parallel>

<figure id="fig-09-086" data-figs="9.86">
  <img src="/figs-vi/ch09/fig-09-086.jpg" alt="Fig. 9.86" />
  <figcaption><strong>Fig. 9.86</strong> Figure from C# Lab 2: The Quest — Higher levels bring more enemies<br><strong>Hình 9.86</strong> Hình từ C# Lab 2: Cuộc tìm kiếm — Màn cao hơn có nhiều kẻ thù hơn</figcaption>
</figure>

<h2><span class="hh-en">The design: building the form</span> <span class="hh-vi">Thiết kế: Xây biểu mẫu</span></h2>

<Parallel>
<template #en>

The form gives the game its unique look. Use the form's BackgroundImage property to display the image of the dungeon and the inventory, and a series of PictureBox controls to show the player, weapons, and enemies in the dungeon. You'll use a TableLayoutPanel control to display the hit points for the player, bat, ghost, and ghoul as well as the buttons for moving and attacking.

Use the form's BackgroundImage property to set the background image to the dungeon graphic. When you do this, setting controls' background colors to Transparent shows the background behind them. Set the BackgroundImageLayout property to Stretch and the FormBorderStyle property to FixedSingle, then stretch out the form until there's enough room to add the GroupBoxes and Buttons to the form.

The dungeon itself is a static image, displayed using the BackgroundImage property of the form.

</template>
<template #vi>

Biểu mẫu tạo diện mạo riêng cho game. Dùng BackgroundImage của form hiện ảnh ngục và túi đồ, loạt PictureBox hiện người chơi, vũ khí, kẻ thù. Dùng TableLayoutPanel hiện máu của người chơi, dơi, ma, quái xác cùng nút đi và đánh.

Đặt BackgroundImage của form là ảnh ngục; khi đó đặt nền điều khiển Transparent sẽ lộ nền phía sau. Đặt BackgroundImageLayout = Stretch, FormBorderStyle = FixedSingle, rồi kéo giãn form đủ chỗ thêm GroupBox và Button.

Bản thân ngục là ảnh tĩnh, hiện qua BackgroundImage của form.

</template>
</Parallel>

<figure id="fig-09-087" data-figs="9.87">
  <img src="/figs-vi/ch09/fig-09-087.jpg" alt="Fig. 9.87" />
  <figcaption><strong>Fig. 9.87</strong> Figure from C# Lab 2: The Quest — The design: building the form<br><strong>Hình 9.87</strong> Hình từ C# Lab 2: Cuộc tìm kiếm — Thiết kế: Xây biểu mẫu</figcaption>
</figure>

<Parallel>
<template #en>

Each of these icons is a PictureBox.

Set the BackgroundColor property on the GroupBox and TableLayoutPanel controls to Transparent so the background is visible behind them.

Notice how the inventory PictureBox controls, the TableLayoutPanel with the hit points, and the move and attack button GroupBox controls are in a strange place? That's where we had to drag them so they looked right on our screen.

You can find the arrow characters using CharMap (U+2190 to U+2193) and paste them into the button Text property.

Download the background image and the graphics for the weapons, enemies, and player from the Head First Labs website: www.headfirstlabs.com/books/hfcsharp 468 Head First Lab #1 It's certainly possible to build this program so that it runs on any display, but that's beyond the scope of what we're teaching in this book. Don't worry, though-we'll definitely show you how to do that with Windows Store apps.

</template>
<template #vi>

Mỗi biểu tượng này là một PictureBox.

Đặt BackgroundColor của GroupBox và TableLayoutPanel thành Transparent để lộ nền.

Thấy PictureBox túi đồ, TableLayoutPanel máu và GroupBox nút đi/đánh ở vị trí lạ? Đó là chỗ chúng tôi phải kéo cho hợp màn hình.

Tìm ký tự mũi tên bằng CharMap (U+2190 đến U+2193) dán vào Text của nút.

Tải ảnh nền và đồ họa vũ khí, kẻ thù, người chơi từ Head First Labs: www.headfirstlabs.com/books/hfcsharp 468 Head First Lab #1 Xây chương trình chạy trên mọi màn hình được, nhưng nằm ngoài phạm vi sách. Đừng lo — chúng tôi sẽ chỉ làm với ứng dụng Windows Store.

</template>
</Parallel>

<h2><span class="hh-en">Everything in the dungeon is a PictureBox</span> <span class="hh-vi">Mọi thứ trong ngục là một PictureBox</span></h2>

<Parallel>
<template #en>

Players, weapons, and enemies should all be represented by icons. Add nine PictureBox controls, and set their Visible properties to False. Then, your game can move around the controls, and toggle their Visible properties as needed.

</template>
<template #vi>

Người chơi, vũ khí, kẻ thù đều biểu diễn bằng biểu tượng. Thêm chín PictureBox, đặt Visible = False. Rồi game di chuyển điều khiển và bật/tắt Visible khi cần.

</template>
</Parallel>

<figure id="fig-09-088" data-figs="9.88">
  <img src="/figs-vi/ch09/fig-09-088.jpg" alt="Fig. 9.88" />
  <figcaption><strong>Fig. 9.88</strong> Figure from C# Lab 2: The Quest — Everything in the dungeon is a PictureBox<br><strong>Hình 9.88</strong> Hình từ C# Lab 2: Cuộc tìm kiếm — Mọi thứ trong ngục là một PictureBox</figcaption>
</figure>

<Parallel>
<template #en>

After you've added the nine PictureBox controls, rightclick on the player's icon and select "Bring to Front," then send the three weapon icons to the back. That ensures player icons stay "above" any items that are picked up.

</template>
<template #vi>

Sau khi thêm chín PictureBox, nhấp chuột phải biểu tượng người chơi chọn "Bring to Front", rồi gửi ba biểu tượng vũ khí ra sau. Nhờ vậy người chơi luôn "trên" vật nhặt được.

</template>
</Parallel>

<h2><span class="hh-en">The inventory contains PictureBox controls, too</span> <span class="hh-vi">Túi đồ cũng chứa điều khiển PictureBox</span></h2>

<Parallel>
<template #en>

You can set a PictureBox's BackColor property to Color.Transparent to let the form's background picture or color show through any transparent pixels in the picture.

Add nine PictureBox controls to the dungeon. Use the Size property to make each one 30x30. It doesn't matter where you place them-the form will move them around. Use the little black arrow that shows up when you click on the PictureBox to set each to one of the images from the Head First Labs website.

Controls overlap each other in the IDE, so the form needs to know which ones are in front, and which are in back. That's what the "Bring to Front" and "Send to Back" form designer commands do.

You can represent the inventory of the player as five 50×50 PictureBox controls. Set the BackColor property of each to Color. Transparent (if you use the Properties window to set the property, just type it into the BackColor row). Since the picture files have a transparent background, you'll see the scroll and dungeon behind them:

</template>
<template #vi>

Đặt BackColor của PictureBox thành Color.Transparent để lộ ảnh hay màu nền qua pixel trong suốt.

Thêm chín PictureBox vào ngục, đặt Size 30x30. Đặt ở đâu cũng được — form sẽ di chuyển. Dùng mũi tên đen nhỏ hiện ra khi nhấp PictureBox để gán một trong ảnh từ Head First Labs.

Điều khiển chồng lên nhau trong IDE, nên form cần biết cái nào trước sau. Đó là lệnh "Bring to Front" và "Send to Back".

Túi đồ là năm PictureBox 50×50, BackColor = Color.Transparent (gõ trực tiếp vào dòng BackColor). Vì ảnh nền trong suốt, bạn thấy cuộn giấy và ngục phía sau:

</template>
</Parallel>

<figure id="fig-09-089" data-figs="9.89">
  <img src="/figs-vi/ch09/fig-09-089.jpg" alt="Fig. 9.89" />
  <figcaption><strong>Fig. 9.89</strong> Figure from C# Lab 2: The Quest — The inventory contains PictureBox controls, too<br><strong>Hình 9.89</strong> Hình từ C# Lab 2: Cuộc tìm kiếm — Túi đồ cũng chứa điều khiển PictureBox</figcaption>
</figure>

<h2><span class="hh-en">Build your stats window</span> <span class="hh-vi">Xây cửa sổ chỉ số</span></h2>

<Parallel>
<template #en>

The hit points are in a TableLayoutPanel, just like the attack and movement buttons. For the hit points, create two columns in the panel, and drag the column divider to the left a bit. Add four rows, each 25% height, and add in Label controls to each of the eight cells:

2 columns, 4 rows…8 cells for your hit point statistics.

</template>
<template #vi>

Máu nằm trong TableLayoutPanel như nút đánh và đi. Tạo hai cột, kéo đường chia sang trái một chút. Thêm bốn hàng cao 25% mỗi hàng, đặt Label vào tám ô:

2 cột, 4 hàng… 8 ô cho chỉ số máu.

</template>
</Parallel>

<figure id="fig-09-090" data-figs="9.90">
  <img src="/figs-vi/ch09/fig-09-090.jpg" alt="Fig. 9.90" />
  <figcaption><strong>Fig. 9.90</strong> Figure from C# Lab 2: The Quest — Build your stats window<br><strong>Hình 9.90</strong> Hình từ C# Lab 2: Cuộc tìm kiếm — Xây cửa sổ chỉ số</figcaption>
</figure>

<Parallel>
<template #en>

You'll need five more 50x50 PictureBoxes for the inventory.

When the player equips one of the weapons, the form should set the BorderStyle of that weapon icon to FixedSingle and the rest of the icons' BorderStyle to None.

Each cell has a Label in it, and you can update those values during the game. you are here 4 469

</template>
<template #vi>

Cần thêm năm PictureBox 50x50 cho túi đồ.

Khi người chơi trang bị vũ khí, form đặt BorderStyle của biểu tượng đó thành FixedSingle, các biểu tượng khác None.

Mỗi ô có Label, cập nhật trong game. you are here 4 469

</template>
</Parallel>

<h2><span class="hh-en">The architecture: using the objects</span> <span class="hh-vi">Kiến trúc: Dùng các đối tượng</span></h2>

<Parallel>
<template #en>

You'll need several types of objects in your game: a Player object, several subclasses of an Enemy object, and several subclasses of a Weapon object. And you'll also need one object to keep up with everything that's going on: the Game object.

The form never interacts directly with the players, weapons, or enemies.

</template>
<template #vi>

Cần vài loại đối tượng: Player, nhiều lớp con Enemy, nhiều lớp con Weapon, và một đối tượng theo dõi mọi thứ: Game.

Biểu mẫu không bao giờ tương tác trực tiếp với người chơi, vũ khí hay kẻ thù.

</template>
</Parallel>

<h2><span class="hh-en">The Game object handles turns</span> <span class="hh-vi">Đối tượng Game lo các lượt</span></h2>

<Parallel>
<template #en>

This is just the general overview. We'll give you a lot more details on how the player and enemies move, how the enemy figures out if it's near the player, etc.

</template>
<template #vi>

Đây chỉ là tổng quan. Chúng tôi sẽ đưa thêm chi tiết cách người chơi và kẻ thù đi, cách kẻ thù biết có gần người chơi không...

</template>
</Parallel>

<figure id="fig-09-091" data-figs="9.91">
  <img src="/figs-vi/ch09/fig-09-091.jpg" alt="Fig. 9.91" />
  <figcaption><strong>Fig. 9.91</strong> Figure from C# Lab 2: The Quest — The Game object handles turns<br><strong>Hình 9.91</strong> Hình từ C# Lab 2: Cuộc tìm kiếm — Đối tượng Game lo các lượt</figcaption>
</figure>

<Parallel>
<template #en>

When one of your form's movement buttons is clicked, the form will call the Game object's Move() method. That method will let the player take a turn, and then let all the enemies move. So it's up to Game to handle the turn-based movement portion of the game.

There's only one weapon per level, so the game just needs a Weapon reference, not a List. The Player, however, has a List&lt;Weapon&gt; to hold the inventory.

The Game object keeps up with players, weapons, and a list of enemies.

470 Head First Lab #1

</template>
<template #vi>

Khi nhấn nút đi, form gọi Move() của Game. Phương thức này cho người chơi đi một lượt rồi tất cả kẻ thù đi. Nên Game lo phần di chuyển theo lượt.

Mỗi màn chỉ một vũ khí nên game cần một tham chiếu Weapon, không cần List. Player thì có List&lt;Weapon&gt; chứa túi đồ.

Game theo dõi người chơi, vũ khí và danh sách kẻ thù.

470 Head First Lab #1

</template>
</Parallel>

<figure id="fig-09-092" data-figs="9.92">
  <img src="/figs-vi/ch09/fig-09-092.jpg" alt="Fig. 9.92" />
  <figcaption><strong>Fig. 9.92</strong> Figure from C# Lab 2: The Quest — The Game object handles turns<br><strong>Hình 9.92</strong> Hình từ C# Lab 2: Cuộc tìm kiếm — Đối tượng Game lo các lượt</figcaption>
</figure>

<h2><span class="hh-en">Gameplay concerns are separated into the Game object</span> <span class="hh-vi">Lối chơi được tách riêng vào đối tượng Game</span></h2>

<figure id="fig-09-093" data-figs="9.93">
  <img src="/figs-vi/ch09/fig-09-093.jpg" alt="Fig. 9.93" />
  <figcaption><strong>Fig. 9.93</strong> Figure from C# Lab 2: The Quest — Gameplay concerns are separated into the Game object<br><strong>Hình 9.93</strong> Hình từ C# Lab 2: Cuộc tìm kiếm — Lối chơi được tách riêng vào đối tượng Game</figcaption>
</figure>

<Parallel>
<template #en>

you are here 4 471

</template>
<template #vi>

you are here 4 471

</template>
</Parallel>

<h2><span class="hh-en">Building the Game class</span> <span class="hh-vi">Xây lớp Game</span></h2>

<Parallel>
<template #en>

We've gotten you started with the Game class in the code below. There's a lot for you to do-so read through this code carefully, get

</template>
<template #vi>

Chúng tôi khởi đầu cho bạn lớp Game trong code dưới. Còn nhiều việc — đọc kỹ code, làm

</template>
</Parallel>

```
using System.Drawing; class Game { public IEnumerable<Enemy> Enemies { get; private set; } public Weapon WeaponInRoom { get; private set; } private Player player; public Point PlayerLocation { get { return player.Location; } } public int PlayerHitPoints { get { return player.HitPoints; } } public IEnumerable<string> PlayerWeapons { get { return player.Weapons; } } private int level = 0; public int Level { get { return level; } } private Rectangle boundaries; public Rectangle Boundaries { get { return boundaries; } } public Game(Rectangle boundaries) { this.boundaries = boundaries; player = new Player(this, new Point(boundaries.Left + 10, boundaries.Top + 70)); } public void Move(Direction direction, Random random) { player.Move(direction); foreach (Enemy enemy in Enemies) enemy.Move(random); } public void Equip(string weaponName) { player.Equip(weaponName); } public bool CheckPlayerInventory(string weaponName) { return player.Weapons.Contains(weaponName); } public void HitPlayer(int maxDamage, Random random) { player.Hit(maxDamage, random); } You'll need Rectangle and Point from System.Drawing, so be sure to add this to the top of your class. These are OK as public properties if Enemy and Weapon are well encapsulated…in other words, just make sure the form can't do anything inappropriate with them. The game keeps a private Player object. The form will only interact with this through methods on Game, rather than directly. The Rectangle object has Top, Bottom, Left, and Right fields, and works perfectly for the overall game area. it into the IDE, and get ready to go to work: Movement is simple: move the player in the direction the form gives us, and move each enemy in a random direction. These are examples of encapsulation.... Game doesn't know how Player handles these actions; it just passes on the needed information and lets Game starts out with a bounding box for the dungeon, and creates a new Player object in the dungeon.
```

<Parallel>
<template #en>

472 Head First Lab #1 Player do the rest.

</template>
<template #vi>

472 Head First Lab #1 Player phần còn lại.

</template>
</Parallel>

<h2><span class="hh-en">The Quest</span> <span class="hh-vi">Cuộc tìm kiếm</span></h2>

```
public void IncreasePlayerHealth(int health, Random random) { player.IncreaseHealth(health, random); } public void Attack(Direction direction, Random random) { player.Attack(direction, random); foreach (Enemy enemy in Enemies) enemy.Move(random); } private Point GetRandomLocation(Random random) { return new Point(boundaries.Left + random.Next(boundaries.Right / 10 - boundaries.Left / 10) * 10, boundaries.Top + random.Next(boundaries.Bottom / 10 - boundaries.Top / 10) * 10); } public void NewLevel(Random random) { level++; switch (level) { case 1: Enemies = new List<Enemy>() { new Bat(this, GetRandomLocation(random)), }; WeaponInRoom = new Sword(this, GetRandomLocation(random)); break; } } } GetRandomLocation() will come in handy in the NewLevel() method, which will use it to determine where to place enemies and weapons. Attack() is almost exactly like Move(). The player attacks, and the enemies all get a turn to move. This is just a math trick to get a random location within the rectangle that represents the dungeon area. Finish the rest of the levels It's your job to finish the NewLevel() method. Here's the breakdown for each level: Level Enemies Weapons 2 Ghost Blue potion 3 Ghoul Bow 4 Bat, Ghost Bow, if not picked up on 3; otherwise, blue potion 5 Bat, Ghoul Red potion 6 Ghost, Ghoul Mace 7 Bat, Ghost, Ghoul Mace, if not picked up on 6; otherwise, red potion So if the blue potion is still in the player's inventory from Level 2, nothing appears on this level. This only appears if the red potion from Level 5 has already been used up. We've only got room in the inventory for one blue potion and one red potion. So if the player already has a red potion, then the game shouldn't add a red potion to the level (and the same goes for the blue potion). We only added the case for Level 1. It's your job to add cases for the other levels.
```

<Parallel>
<template #en>

you are here 4 473

- 8 N/A N/A - end the game with Application.Exit()

</template>
<template #vi>

you are here 4 473 / - 8 N/A N/A - kết thúc game bằng Application.Exit()

</template>
</Parallel>

<h2><span class="hh-en">Finding common behavior: movement</span> <span class="hh-vi">Tìm hành vi chung: di chuyển</span></h2>

<Parallel>
<template #en>

You already know that duplicate code is bad, and duplicate code usually shows up when two or more objects share the same behavior. Well, you've got a player that moves and enemies that move, so you'll need a way to avoid having the same movement code duplicated in all of those classes.

</template>
<template #vi>

Bạn biết code trùng lặp là tệ, thường xuất hiện khi hai đối tượng chia sẻ hành vi. Ở đây người chơi đi và kẻ thù cũng đi, nên cần cách tránh lặp code di chuyển ở tất cả lớp ấy.

</template>
</Parallel>

<figure id="fig-09-094" data-figs="9.94">
  <img src="/figs-vi/ch09/fig-09-094.jpg" alt="Fig. 9.94" />
  <figcaption><strong>Fig. 9.94</strong> Figure from C# Lab 2: The Quest — Finding common behavior: movement<br><strong>Hình 9.94</strong> Hình từ C# Lab 2: Cuộc tìm kiếm — Tìm hành vi chung: di chuyển</figcaption>
</figure>

<h2><span class="hh-en">Add a Direction enum</span> <span class="hh-vi">Thêm enum Direction</span></h2>

<Parallel>
<template #en>

The Mover class, as well as several other classes, need a Direction enum. Create this enum, and give it four enumerated values: Up, Down, Left, and Right.

474 Head First Lab #1 built into Move().

</template>
<template #vi>

Lớp Mover và vài lớp khác cần enum Direction. Tạo enum với bốn giá trị: Up, Down, Left, Right.

474 Head First Lab #1 built into Move().

</template>
</Parallel>

<h2><span class="hh-en">The Mover class source code</span> <span class="hh-vi">Mã nguồn lớp Mover</span></h2>

```
abstract class Mover { private const int MoveInterval = 10; protected Point location; public Point Location { get { return location; } } protected Game game; public Mover(Game game, Point location) { this.game = game; this.location = location; } public bool Nearby(Point locationToCheck, int distance) { if (Math.Abs(location.X - locationToCheck.X) < distance && (Math.Abs(location.Y - locationToCheck.Y) < distance)) { return true; } else { return false; } } public Point Move(Direction direction, Rectangle boundaries) { Point newLocation = location; switch (direction) { case Direction.Up: if (newLocation.Y - MoveInterval >= boundaries.Top) newLocation.Y -= MoveInterval; break; case Direction.Down: if (newLocation.Y + MoveInterval <= boundaries.Bottom) newLocation.Y += MoveInterval; break; case Direction.Left: if (newLocation.X - MoveInterval >= boundaries.Left) newLocation.X -= MoveInterval; break; case Direction.Right: if (newLocation.X + MoveInterval <= boundaries.Right) newLocation.X += MoveInterval; break; default: break; } return newLocation; } } The Nearby method checks a Point against this object's current location. If they're within distance of each other, then it returns true; otherwise, it returns false. Here's the code for Mover: Since protected properties are only available to subclasses, the form object can't set the location…only read it through the public get method we define. Instances of Mover take in the Game object and a current location. The Move() method tries to move one step in a direction. If it can, it returns the new Point. If it hits a boundary, it returns the original Point. If the end location is outside the boundaries, the new location stays the same as the starting point. Finally, this new location is returned (which might still be the same as the starting location!). You can change MoveInterval if you want your player and enemies to move in bigger or smaller steps.
```

<Parallel>
<template #en>

you are here 4 475

</template>
<template #vi>

you are here 4 475

</template>
</Parallel>

<h2><span class="hh-en">The Player class keeps track of the player</span> <span class="hh-vi">Lớp Player theo dõi người chơi</span></h2>

```
class Player : Mover { private Weapon equippedWeapon; public int HitPoints { get; private set; } private List<Weapon> inventory = new List<Weapon>(); public IEnumerable<string> Weapons { get { List<string> names = new List<string>(); foreach (Weapon weapon in inventory) names.Add(weapon.Name); return names; } } public Player(Game game, Point location) : base(game, location) { HitPoints = 10; } public void Hit(int maxDamage, Random random) { HitPoints -= random.Next(1, maxDamage); } public void IncreaseHealth(int health, Random random) { HitPoints += random.Next(1, health); } public void Equip(string weaponName) { foreach (Weapon weapon in inventory) { if (weapon.Name == weaponName) equippedWeapon = weapon; } } } Here's a start on the Player class. Start with this code in the IDE, and then get ready to add to it. The player's constructor sets its hitPoints to 10 and then calls the base class constructor. When an enemy hits the player, it causes a random amount of damage. And when a potion increases the player's health, it increases it by a random amount. The Equip() method tells the player to equip one of his weapons. The Game object calls this method when one of the inventory icons is clicked. A Player object can only have one Weapon object equipped at a time. Player inherits from Mover, so this passes in the Game and location to that base class. The Weapons property returns a collection of strings with the weapon names. Even though potions help the player rather than hurt the enemy, they're still considered weapons by the game. That way the inventory can be a List<Weapon>, and the game can point to one with its WeaponInRoom stay inside the dungeon, which means they need to know the boundaries of the playing area. Use the Contains() method of the boundaries Rectangle to make sure they don't move out of bounds.
```

<Parallel>
<template #en>

476 Head First Lab #1 The Player and Enemy objects need to reference.

</template>
<template #vi>

476 Head First Lab #1 Các đối tượng Player và Enemy cần tham chiếu.

</template>
</Parallel>

<h2><span class="hh-en">Write the Move() method for the Player</span> <span class="hh-vi">Viết Move() cho Player</span></h2>

```
Game calls the Player's Move() method to tell a player to move in a certain direction. Move() takes the direction to move as an argument (using the Direction enum you should have already added). Here's the start of that method: This happens when one of the movement buttons on the form is clicked. public void Move(Direction direction) { base.location = Move(direction, game.Boundaries); if (!game.WeaponInRoom.PickedUp) { // see if the weapon is nearby, and possibly pick it up } } You'll fill in the rest of this method. Check and see if the weapon is near the player (within a single unit of distance). If so, pick up the weapon and add it to the player's inventory. If the weapon is the only one that the player has, go ahead and equip it immediately. That way, the player can use it right away, on the next turn. The Weapon and form will handle making the weapon's PictureBox invisible when the player picks it up… that's not the job of the Player class. Move is in the Mover base class. When the player picks up a weapon, it needs to disappear from the dungeon and appear in the inventory.
```

<h2><span class="hh-en">Add an Attack() method, too</span> <span class="hh-vi">Thêm cả Attack()</span></h2>

<Parallel>
<template #en>

Next up is the Attack() method. This is called when one of the form's attack buttons is clicked, and carries with it a direction (again, from the Direction enum). Here's the method signature:

The weapons all have an Attack() method that takes a Direction enum and a Random object. The player's Attack() will figure out which weapon is equipped and call its Attack().

</template>
<template #vi>

Tiếp theo là Attack(), gọi khi nhấn nút đánh, kèm hướng (từ Direction). Chữ ký:

Mọi vũ khí có Attack() nhận Direction và Random. Attack() của Player xác định vũ khí đang trang bị rồi gọi Attack() của nó.

</template>
</Parallel>

```
public void Attack(Direction direction, Random random) { // Your code goes here }
```

<Parallel>
<template #en>

If the player doesn't have an equipped weapon, this method won't do anything. If the player does have an equipped weapon, this should call the weapon's Attack() method.

But potions are a special case. If a potion is used, remove it from the player's inventory, since it's not available anymore.

Potions will implement an IPotion interface (more on that in a minute), so you can use the "is" keyword to see if a Weapon is an implementation of IPotion.

</template>
<template #vi>

Nếu không có vũ khí trang bị, phương thức không làm gì. Có thì gọi Attack() của vũ khí đó.

Nhưng thuốc là trường hợp đặc biệt: dùng xong phải xóa khỏi túi đồ.

Thuốc triển khai IPotion (sẽ nói sau), nên dùng "is" để biết Weapon có phải IPotion không.

</template>
</Parallel>

```
If the weapon is a potion, then Attack() removes it from the inventory after the player drinks it.
```

<Parallel>
<template #en>

you are here 4 477

</template>
<template #vi>

you are here 4 477

</template>
</Parallel>

<h2><span class="hh-en">Bats, ghosts, and ghouls inherit from the Enemy class</span> <span class="hh-vi">Dơi, ma và quái xác kế thừa từ Enemy</span></h2>

<Parallel>
<template #en>

We'll give you another useful abstract class: Enemy. Each different sort of enemy has its own class that inherits from the Enemy class. The different kinds of enemies move in different ways, so the Enemy abstract class leaves the Move method as an abstract method-the three enemy classes will need to implement it differently, depending on how they move.

</template>
<template #vi>

Chúng tôi cho thêm lớp trừu tượng hữu ích: Enemy. Mỗi loại kẻ thù có lớp riêng kế thừa Enemy. Chúng đi khác nhau nên Enemy để Move là phương thức trừu tượng — ba lớp con tự triển khai tùy cách đi.

</template>
</Parallel>

<h2><span class="hh-en">Enemy (abstract)</span> <span class="hh-vi">Enemy (trừu tượng)</span></h2>

<Parallel>
<template #en>

HitPoints: int Move(random: Random) Hit(maxDamage: int,

</template>
<template #vi>

HitPoints: int Move(random: Random) Hit(maxDamage: int,

</template>
</Parallel>

```
abstract class Enemy : Mover { private const int NearPlayerDistance = 25; public int HitPoints { get; private set; } public bool Dead { get { if (HitPoints <= 0) return true; else return false; } } public Enemy(Game game, Point location, int hitPoints) : base(game, location) { HitPoints = hitPoints; } public abstract void Move(Random random); public void Hit(int maxDamage, Random random) { HitPoints -= random.Next(1, maxDamage); } protected bool NearPlayer() { return (Nearby(game.PlayerLocation, NearPlayerDistance)); } protected Direction FindPlayerDirection(Point playerLocation) { Direction directionToMove; if (playerLocation.X > location.X + 10) directionToMove = Direction.Right; else if (playerLocation.X < location.X - 10) directionToMove = Direction.Left; else if (playerLocation.Y < location.Y - 10) directionToMove = Direction.Up; else directionToMove = Direction.Down; return directionToMove; } } If you feed FindPlayerDirection() the player's location, it'll use the base class's location field to figure out where the player is in relation to the enemy and return a Direction enum that tells you in which direction the enemy needs to move in order to move toward the player. The Enemy class inherited the Nearby() method from Mover, which it can use to figure out whether it's near the player. When the player attacks an enemy, it calls the enemy's Hit() method, which subtracts a random number from the hit points. Each subclass of Enemy implements this. The form can use this read-only property to see if the enemy should be visible in the game dungeon. random: Random)
```

<Parallel>
<template #en>

478 Head First Lab #1

</template>
<template #vi>

478 Head First Lab #1

</template>
</Parallel>

<h2><span class="hh-en">Write the different Enemy subclasses</span> <span class="hh-vi">Viết các lớp con Enemy</span></h2>

<Parallel>
<template #en>

The three subclasses of Enemy are pretty straightforward. Each enemy has a different number of starting hit points, moves differently, and does a different amount of damage when it attacks. You'll need to have each one pass a different startingHitPoints parameter to the Enemy base constructor, and you'll have to write different Move() methods for each subclass.

Here's an example of how one of those classes might look:

</template>
<template #vi>

Ba lớp con Enemy khá straightforward: mỗi loại số máu ban đầu khác, đi khác, sát thương khác. Truyền startingHitPoints khác nhau lên hàm khởi tạo Enemy, và viết Move() riêng cho từng lớp.

Ví dụ một lớp:

</template>
</Parallel>

<figure id="fig-09-095" data-figs="9.95">
  <img src="/figs-vi/ch09/fig-09-095.jpg" alt="Fig. 9.95" />
  <figcaption><strong>Fig. 9.95</strong> Figure from C# Lab 2: The Quest — Write the different Enemy subclasses<br><strong>Hình 9.95</strong> Hình từ C# Lab 2: Cuộc tìm kiếm — Viết các lớp con Enemy</figcaption>
</figure>

<figure id="fig-09-096" data-figs="9.96">
  <img src="/figs-vi/ch09/fig-09-096.jpg" alt="Fig. 9.96" />
  <figcaption><strong>Fig. 9.96</strong> Figure from C# Lab 2: The Quest — Write the different Enemy subclasses<br><strong>Hình 9.96</strong> Hình từ C# Lab 2: Cuộc tìm kiếm — Viết các lớp con Enemy</figcaption>
</figure>

<figure id="fig-09-097" data-figs="9.97">
  <img src="/figs-vi/ch09/fig-09-097.jpg" alt="Fig. 9.97" />
  <figcaption><strong>Fig. 9.97</strong> Figure from C# Lab 2: The Quest — Write the different Enemy subclasses<br><strong>Hình 9.97</strong> Hình từ C# Lab 2: Cuộc tìm kiếm — Viết các lớp con Enemy</figcaption>
</figure>

```
class Bat : Enemy { public Bat(Game game, Point location) : base(game, location, 6) { } public override void Move(Random random) { // Your code will go here } } Ghost Move() Ghoul Move() Bat Move() The bat starts with six hit points, so it passes 6 to the base class constructor. The bat starts with six hit points. It'll keep moving toward the player and attacking as long as it has one or more hit points. When it moves, there's a 50% chance that it'll move toward the player, and a 50% chance that it'll move in a random direction. After the bat moves, it checks if it's near the playerif it is, then it attacks the player with up to two hit points of damage. The ghost is harder to defeat than the bat. But like the bat, it will only move and attack if its hit points are greater than zero. It starts with eight hit points. When it moves, there's a one in three chance that it'll move toward the player, and a two in three chance that it'll stand still. If it's near the player, it attacks the player with up to three hit points of damage. Once an enemy has no more hit points, the form will no longer display it. But it'll still be in the game's Enemies list until the player finishes the level. You probably won't need a subclass constructor for these; the base class handles everything. Each of these subclasses the Enemy base class, which in turn subclasses Mover. We'll have to make sure the form sees if an enemy should be visible at every turn. The bat flies around somewhat randomly, so it uses Random to fly in a random direction half the time. The ghost and ghoul use Random to make them move more slowly than the player.
```

<Parallel>
<template #en>

you are here 4 479 The ghoul is the toughest enemy. It starts with 10 hit points, and only moves and attacks if its hit points are greater than zero. When it moves, there's a two in three chance that it'll move toward the player, and a one in three chance that it'll stand still. If it's near the player, it attacks the player with up to four hit points of damage.

</template>
<template #vi>

you are here 4 479 Quái xác là kẻ thù dai nhất: 10 máu, chỉ đi và đánh khi máu > 0. Khi đi, 2/3 cơ hội tiến về người chơi, 1/3 đứng yên. Gần người chơi thì đánh tối đa 4 sát thương.

</template>
</Parallel>

<h2><span class="hh-en">Weapon inherits from Mover; each weapon inherits from Weapon</span> <span class="hh-vi">Weapon kế thừa Mover; mỗi vũ khí kế thừa Weapon</span></h2>

<Parallel>
<template #en>

We need a base Weapon class, just like we had a base Enemy class. And each weapon has a location, as well as a property indicating whether or not it's been picked up. Here's the base Weapon class:

</template>
<template #vi>

Cần lớp cơ sở Weapon như đã có Enemy. Mỗi vũ khí có vị trí và thuộc tính đã nhặt chưa. Đây là Weapon cơ sở:

</template>
</Parallel>

<figure id="fig-09-098" data-figs="9.98">
  <img src="/figs-vi/ch09/fig-09-098.jpg" alt="Fig. 9.98" />
  <figcaption><strong>Fig. 9.98</strong> Figure from C# Lab 2: The Quest — Weapon inherits from Mover; each weapon inherits from Weapon<br><strong>Hình 9.98</strong> Hình từ C# Lab 2: Cuộc tìm kiếm — Weapon kế thừa Mover; mỗi vũ khí kế thừa Weapon</figcaption>
</figure>

<Parallel>
<template #en>

The Nearby() method in the Mover class takes only two parameters, a Point and an int, compares the Point to the current location, and returns true if the Point is near the location. For the DamageEnemy calculation, you'll need to add an overloaded Nearby() method that compares two points and returns true if they're within the specified distance of each other. You'll also need an overloaded Move method to move a Point in a direction and return the new Point. See if you can figure out how to modify the Nearby() and Move() methods that we gave you so that the overloaded methods don't duplicate any code.

</template>
<template #vi>

Nearby() trong Mover nhận Point và int, so với vị trí hiện tại, trả true nếu gần. Tính DamageEnemy cần thêm Nearby() nạp chồng so hai Point, trả true nếu trong khoảng cách. Cũng cần Move() nạp chồng dời Point theo hướng trả Point mới. Tìm cách sửa Nearby() và Move() để bản nạp chồng không lặp code.

</template>
</Parallel>

<h2><span class="hh-en">Weapon (abstract)</span> <span class="hh-vi">Weapon (trừu tượng)</span></h2>

<Parallel>
<template #en>

PickedUp Location PickUpWeapon() DamageEnemy()

</template>
<template #vi>

PickedUp Location PickUpWeapon() DamageEnemy()

</template>
</Parallel>

```
abstract class Weapon : Mover { public bool PickedUp { get ; private set; } public Weapon(Game game, Point location) { : base(game, location) { PickedUp = false } public void PickUpWeapon() { PickedUp = true; } public abstract string Name { get; } public abstract void Attack(Direction direction, Random random); protected bool DamageEnemy(Direction direction, int radius, int damage, Random random) { Point target = game.PlayerLocation; for (int distance = 0; distance < radius; distance++) { foreach (Enemy enemy in game.Enemies) { if (Nearby(enemy.Location, target, distance)) { enemy.Hit(damage, random); return true; } } target = Move(direction, target, game.Boundaries); } return false; } } Each weapon class needs to implement a Name property and an Attack() method that determines how that weapon attacks. The constructor calls the Mover base constructor (which sets the game and location fields), and then sets pickedUp to false (because it hasn't been picked up yet). A picked up weapon shouldn't be displayed anymore…the form can use this get accessor to figure that out. Each weapon's Name property returns its name ("Sword", "Mace", "Bow"). Each weapon has a different range and pattern of attack, so the weapons implement the Attack() method differently. The DamageEnemy() method is
```

<Parallel>
<template #en>

480 Head First Lab #1 called by Attack(). It attempts to find an enemy in a certain direction and radius. If it does, it calls the enemy's Hit() method and returns true. If no enemy's found, it returns false.

Weapon inherits from Mover because it uses its Nearby() and Move() methods in DamageEnemy().

</template>
<template #vi>

480 Head First Lab #1 được Attack() gọi. Tìm kẻ thù theo hướng và bán kính. Có thì gọi Hit() và trả true, không thì false.

Weapon kế thừa Mover để dùng Nearby() và Move() trong DamageEnemy().

</template>
</Parallel>

<h2><span class="hh-en">Different weapons attack in different ways</span> <span class="hh-vi">Mỗi vũ khí tấn công khác nhau</span></h2>

<Parallel>
<template #en>

Each subclass of Weapon has its own name and attack logistic. Your job is to implement these classes. Here's the basic skeleton for a Weapon subclass:

</template>
<template #vi>

Mỗi lớp con Weapon có tên và cách đánh riêng. Nhiệm vụ triển khai các lớp này. Khung cơ bản:

</template>
</Parallel>

```
class Sword : Weapon { public Sword(Game game, Point location) : base(game, location) { } public override string Name { get { return "Sword"; } } public override void Attack(Direction direction, Random random) { // Your code goes here } } Each subclass represents one of the three weapons: a sword, bow, or mace. Each subclass relies on the base class to do the initialization work. Each specific weapon knows its name. The Game object will pass on the direction to attack in. The player can use the weapons over and over-they never get dropped or used up.
```

<figure id="fig-09-099" data-figs="9.99">
  <img src="/figs-vi/ch09/fig-09-099.jpg" alt="Fig. 9.99" />
  <figcaption><strong>Fig. 9.99</strong> Figure from C# Lab 2: The Quest — Different weapons attack in different ways<br><strong>Hình 9.99</strong> Hình từ C# Lab 2: Cuộc tìm kiếm — Mỗi vũ khí tấn công khác nhau</figcaption>
</figure>

<figure id="fig-09-100" data-figs="9.100">
  <img src="/figs-vi/ch09/fig-09-100.jpg" alt="Fig. 9.100" />
  <figcaption><strong>Fig. 9.100</strong> Figure from C# Lab 2: The Quest — Different weapons attack in different ways<br><strong>Hình 9.100</strong> Hình từ C# Lab 2: Cuộc tìm kiếm — Mỗi vũ khí tấn công khác nhau</figcaption>
</figure>

<figure id="fig-09-101" data-figs="9.101">
  <img src="/figs-vi/ch09/fig-09-101.jpg" alt="Fig. 9.101" />
  <figcaption><strong>Fig. 9.101</strong> Figure from C# Lab 2: The Quest — Different weapons attack in different ways<br><strong>Hình 9.101</strong> Hình từ C# Lab 2: Cuộc tìm kiếm — Mỗi vũ khí tấn công khác nhau</figcaption>
</figure>

<Parallel>
<template #en>

The sword is the first weapon the player picks up. It's got a wide angle of attack: if he attacks up, then it first tries to attack an enemy that's in that direction. If there's no enemy there, it looks in the direction that's clockwise from the original attack and attacks any enemy there. If it still fails to hit, then it attempts to attack an enemy counterclockwise from the original direction of attack. It's got a radius of 10, and causes 3 points of damage.

The bow has a very narrow angle of attack, but it's got a very long range-it's got an attack radius of 30, but only causes 1 point of damage. Unlike the sword, which attacks in three directions (because the player swings it in a wide arc), when the player shoots the bow in a direction, it only shoots in that one direction.

</template>
<template #vi>

Kiếm là vũ khí đầu người chơi nhặt. Góc đánh rộng: đánh lên thì thử hướng đó trước, không trúng thì xoay kim đồng hồ, vẫn không thì ngược kim. Bán kính 10, sát thương 3.

Cung góc hẹp nhưng tầm rất xa: bán kính 30, sát thương 1. Khác kiếm đánh ba hướng, cung chỉ bắn đúng một hướng.

</template>
</Parallel>

<figure id="fig-09-102" data-figs="9.102">
  <img src="/figs-vi/ch09/fig-09-102.jpg" alt="Fig. 9.102" />
  <figcaption><strong>Fig. 9.102</strong> Figure from C# Lab 2: The Quest — Different weapons attack in different ways<br><strong>Hình 9.102</strong> Hình từ C# Lab 2: Cuộc tìm kiếm — Mỗi vũ khí tấn công khác nhau</figcaption>
</figure>

<Parallel>
<template #en>

Think carefully about this...what is to the right of the direction left? What is to the left of up?

The mace is the most powerful weapon in the dungeon. It doesn't matter in which direction the player attacks with it-since he swings it in a full circle, it'll attack any enemy within a radius of 20 and cause up to 6 points of damage.

The different weapons will call DamageEnemy() in various ways. The Mace attacks in all directions, so if the player's attacking to the right, it'll call DamageEnemy(Direction.Right, 20, 6, random). If that didn't hit an enemy, it'll attack Up. If there's no enemy there, it'll try Left, then Down-that makes it swing in a full circle. you are here 4 481

</template>
<template #vi>

Nghĩ kỹ: bên phải của hướng trái là gì? Bên trái của hướng lên là gì?

Chùy là vũ khí mạnh nhất. Đánh hướng nào cũng được — vung tròn 360°, đánh mọi kẻ thù trong bán kính 20, tối đa 6 sát thương.

Vũ khí gọi DamageEnemy() khác nhau. Chùy đánh mọi hướng: đang đánh phải thì gọi DamageEnemy(Direction.Right, 20, 6, random). Trượt thì đánh Up, rồi Left, rồi Down — vung một vòng tròn. you are here 4 481

</template>
</Parallel>

<h2><span class="hh-en">Potions implement the IPotion interface</span> <span class="hh-vi">Thuốc triển khai giao diện IPotion</span></h2>

<Parallel>
<template #en>

There are two potions, a blue potion and a red potion, which increase the player's health. They act just like weapons-the player picks them up in the dungeon, equips them by clicking on the inventory, and uses them by clicking one of the attack buttons. So it makes sense for them to inherit from the abstract Weapon class.

But potions act a little differently, too, so you'll need to add an IPotion interface so they can have extra behavior: increasing the player's health. The IPotion interface is really simple. Potions only need to add one readonly property called Used that returns false if the player hasn't used the potion, and true if he has. The form will use it to determine whether or not to display the potion in the inventory.

</template>
<template #vi>

Có hai thuốc: xanh và đỏ, tăng máu. Hoạt động như vũ khí — nhặt trong ngục, trang bị bằng nhấn túi đồ, dùng bằng nút đánh. Nên kế thừa Weapon trừu tượng hợp lý.

Nhưng thuốc khác một chút, cần giao diện IPotion cho hành vi tăng máu. IPotion rất đơn giản: thuốc chỉ thêm thuộc tính chỉ đọc Used trả false nếu chưa dùng, true nếu đã dùng. Form dùng để biết có hiện thuốc trong túi không.

</template>
</Parallel>

```
interface IPotion { bool Used { get; } }
```

<Parallel>
<template #en>

IPotion makes potions usable only once. It's also possible to find out if a Weapon is a potion with "if (weapon is IPotion)" because of this interface.

</template>
<template #vi>

IPotion làm thuốc dùng được một lần. Nhờ giao diện này cũng kiểm tra được Weapon có phải thuốc qua "if (weapon is IPotion)".

</template>
</Parallel>

<figure id="fig-09-103" data-figs="9.103">
  <img src="/figs-vi/ch09/fig-09-103.jpg" alt="Fig. 9.103" />
  <figcaption><strong>Fig. 9.103</strong> Figure from C# Lab 2: The Quest — Potions implement the IPotion interface<br><strong>Hình 9.103</strong> Hình từ C# Lab 2: Cuộc tìm kiếm — Thuốc triển khai giao diện IPotion</figcaption>
</figure>

<figure id="fig-09-104" data-figs="9.104">
  <img src="/figs-vi/ch09/fig-09-104.jpg" alt="Fig. 9.104" />
  <figcaption><strong>Fig. 9.104</strong> Figure from C# Lab 2: The Quest — Potions implement the IPotion interface<br><strong>Hình 9.104</strong> Hình từ C# Lab 2: Cuộc tìm kiếm — Thuốc triển khai giao diện IPotion</figcaption>
</figure>

<Parallel>
<template #en>

482 Head First Lab #1 The potions inherit from the Weapon class because they're used just like weapons-the player clicks on the potion in the inventory scroll to equip it, and then clicks any of the attack buttons to use it.

</template>
<template #vi>

482 Head First Lab #1 Thuốc kế thừa Weapon vì dùng như vũ khí: nhấn vào thuốc trong túi để trang bị, rồi nhấn nút đánh để dùng.

</template>
</Parallel>

<figure id="fig-09-105" data-figs="9.105">
  <img src="/figs-vi/ch09/fig-09-105.jpg" alt="Fig. 9.105" />
  <figcaption><strong>Fig. 9.105</strong> Figure from C# Lab 2: The Quest — Potions implement the IPotion interface<br><strong>Hình 9.105</strong> Hình từ C# Lab 2: Cuộc tìm kiếm — Thuốc triển khai giao diện IPotion</figcaption>
</figure>

<Parallel>
<template #en>

The BluePotion class's Name property should return the string Blue Potion. Its Attack() method will be called when the player uses the blue potion-it should increase the player's health by up to five hit points by calling the IncreasePlayerHealth() method. After the player uses the potion, the potion's Used() method should return true.

BluePotion instances.

If the player picks up a blue potion on level 2, uses it, and then picks up another one on level 4, the game will end up creating two different The RedPotion class is very similar to BluePotion, except that its Name property returns the string Red Potion, and its Attack() method increases the player's health by up to 10 hit points.

</template>
<template #vi>

Name của BluePotion trả "Blue Potion". Attack() tăng máu tối đa 5 qua IncreasePlayerHealth(). Sau khi dùng, Used() trả true.

Nếu nhặt thuốc xanh ở màn 2, dùng, rồi nhặt cái khác ở màn 4, game tạo hai instance BluePotion riêng. RedPotion giống hệt, Name trả "Red Potion", Attack() tăng tối đa 10 máu.

</template>
</Parallel>

<h2><span class="hh-en">The form brings it all together</span> <span class="hh-vi">Biểu mẫu ghép mọi thứ lại</span></h2>

<Parallel>
<template #en>

There's one instance of the Game object, and it lives as a private field in your form object. It's created in the form's Load event, and the various event handlers in the form use the fields and methods on the Game object to keep the game play going.

Everything begins with the form's Load event handler, which passes the Game a Rectangle that defines the boundaries of the dungeon play area. Here's some form code to get you going:

</template>
<template #vi>

Có một instance Game, nằm trong trường private của form, tạo ở sự kiện Load. Các trình xử lý dùng trường và phương thức của Game để chạy game.

Mọi thứ bắt đầu ở Load, truyền cho Game một Rectangle định nghĩa ranh giới ngục. Code form để bắt đầu:

</template>
</Parallel>

```
private Game game; private Random random = new Random(); private void Form1_Load(object sender, EventArgs e) { game = new Game(new Rectangle(78, 57, 420, 155)); game.NewLevel(random); UpdateCharacters(); } Y, Width, and Height values. These are the boundaries of the dungeon in the background image you'll download and add to the form. You may need to experiment to find the values that fit your screen size.
```

<figure id="fig-09-106" data-figs="9.106">
  <img src="/figs-vi/ch09/fig-09-106.jpg" alt="Fig. 9.106" />
  <figcaption><strong>Fig. 9.106</strong> Figure from C# Lab 2: The Quest — The form brings it all together<br><strong>Hình 9.106</strong> Hình từ C# Lab 2: Cuộc tìm kiếm — Biểu mẫu ghép mọi thứ lại</figcaption>
</figure>

<Parallel>
<template #en>

You'll find a lot of Rectangles any time you work with WinForms. You can create one by passing it X, Y, Width, and Height values, or two Points (for opposite corners). Once you've got a Rectangle value, you can also access its Left, Right, Top, and Bottom, as well as its X, Remember to double-click on each PictureBox so the IDE adds a separate event handler method for each of them.

The form has a separate event handler for each of these PictureBox's Click events. When the player clicks on the sword, it first checks to make sure the sword is in the player's inventory using the Game object's CheckPlayerInventory() method. If the player's holding the sword, the form calls game.Equip() to equip it. It then sets each PictureBox's BorderStyle property to draw a box around the sword, and make sure none of the other icons has a box around it.

</template>
<template #vi>

Bạn gặp nhiều Rectangle khi làm WinForms. Tạo bằng X, Y, Width, Height hoặc hai Point (góc đối diện). Có Rectangle rồi truy cập Left, Right, Top, Bottom, X... Nhớ nhấp đúp từng PictureBox để IDE thêm trình xử lý riêng.

Mỗi PictureBox có handler Click riêng. Nhấn vào kiếm, trước hết kiểm tra kiếm có trong túi qua CheckPlayerInventory(). Có thì gọi game.Equip(), rồi đặt BorderStyle để khung quanh kiếm, bỏ khung các biểu tượng khác.

</template>
</Parallel>

<figure id="fig-09-107" data-figs="9.107">
  <img src="/figs-vi/ch09/fig-09-107.jpg" alt="Fig. 9.107" />
  <figcaption><strong>Fig. 9.107</strong> Figure from C# Lab 2: The Quest — The form brings it all together<br><strong>Hình 9.107</strong> Hình từ C# Lab 2: Cuộc tìm kiếm — Biểu mẫu ghép mọi thứ lại</figcaption>
</figure>

<figure id="fig-09-108" data-figs="9.108">
  <img src="/figs-vi/ch09/fig-09-108.jpg" alt="Fig. 9.108" />
  <figcaption><strong>Fig. 9.108</strong> Figure from C# Lab 2: The Quest — The form brings it all together<br><strong>Hình 9.108</strong> Hình từ C# Lab 2: Cuộc tìm kiếm — Biểu mẫu ghép mọi thứ lại</figcaption>
</figure>

<Parallel>
<template #en>

There's an event handler for each of the four movement buttons. They're pretty simple. First, the button calls game.Move() with the appropriate Direction value, and then it calls the form's UpdateCharacters() method.

Make sure you change the buttons back when the player equips the sword, bow, or mace.

The four attack button event handlers are also really simple. Each button calls game.Attack(), and then calls the form's UpdateCharacters() method. If the player equips a potion, it's still used the same way-by calling game.Attack()-but potions have no direction. So make the Left, Right, and Down buttons invisible when the player equips a potion, and change the text on the Up button to say Drink.

you are here 4 483

</template>
<template #vi>

Có handler cho bốn nút đi, khá đơn giản: gọi game.Move() với Direction phù hợp rồi gọi UpdateCharacters().

Nhớ đổi lại nút khi trang bị kiếm, cung hay chùy.

Bốn nút đánh cũng đơn giản: gọi game.Attack() rồi UpdateCharacters(). Thuốc dùng cùng cách (gọi game.Attack()) nhưng không có hướng. Nên ẩn Left, Right, Down và đổi chữ nút Up thành Drink khi trang bị thuốc.

you are here 4 483

</template>
</Parallel>

<h2><span class="hh-en">Using a Rectangle</span> <span class="hh-vi">Dùng Rectangle</span></h2>

<h2><span class="hh-en">The form's UpdateCharacters() method moves the PictureBoxes into position</span> <span class="hh-vi">UpdateCharacters() di chuyển PictureBox tới vị trí</span></h2>

<Parallel>
<template #en>

The last piece of the puzzle is the form's UpdateCharacters() method. Once all the objects have moved and acted on each other, the form updates everything…so weapons that been dropped have their PictureBoxes' Visible properties set to false, enemies and players are drawn in their new locations (and dead ones are made invisible), and inventory is updated.

Here's what you need to do:

</template>
<template #vi>

Mảnh cuối là UpdateCharacters(). Sau khi đối tượng di chuyển và tác động nhau, form cập nhật mọi thứ: vũ khí bỏ đi ẩn PictureBox, kẻ thù và người chơi vẽ ở vị trí mới (kẻ chết ẩn), túi đồ cập nhật.

Việc cần làm:

</template>
</Parallel>

<h2><span class="hh-en">Update the player's position and stats.</span> <span class="hh-vi">Cập nhật vị trí và chỉ số người chơi.</span></h2>

<Parallel>
<template #en>

The first thing you'll do is update the player's PictureBox location and the label that shows his hit points. Then you'll need a few variables to determine whether you've shown each of the various enemies.

</template>
<template #vi>

Đầu tiên cập nhật vị trí PictureBox người chơi và nhãn máu. Rồi vài biến để biết đã hiện từng kẻ thù chưa.

</template>
</Parallel>

```
public void UpdateCharacters() { Player.Location = game.PlayerLocation; playerHitPoints.Text = game.PlayerHitPoints.ToString(); bool showBat = false; bool showGhost = false; bool showGhoul = false; int enemiesShown = 0; // more code to go here... The showBat variable will be set to true if we made the bat's PictureBox visible. Same goes for showGhost and showGhoul.
```

<h2><span class="hh-en">Update each enemy's location and hit points. 2</span> <span class="hh-vi">Cập nhật vị trí và máu từng kẻ thù. 2</span></h2>

<Parallel>
<template #en>

Each enemy could be in a new location and have a different set of hit points. You need to update each enemy after you've updated the player's location:

</template>
<template #vi>

Mỗi kẻ thù có thể ở vị trí mới, máu khác. Cập nhật từng kẻ sau khi cập nhật người chơi:

</template>
</Parallel>

```
foreach (Enemy enemy in game.Enemies) { if (enemy is Bat) { bat.Location = enemy.Location; batHitPoints.Text = enemy.HitPoints.ToString(); if (enemy.HitPoints > 0) { showBat = true; enemiesShown++; } } // etc... You'll need two more if statements like this in your foreach loop-one for the ghost and one for the ghoul. This goes right after the code from above. This will affect the visibility of the enemy PictureBox controls in just a bit.
```

<Parallel>
<template #en>

Once you've looped through all the enemies on the level, check the showBat variable. If the bat was killed, then showBat will still be false, so make its PictureBox invisible and clear its hit points label. Then do the same for showGhost and showGhoul.

484 Head First Lab #1

</template>
<template #vi>

Duyệt hết kẻ thù trong màn, kiểm tra showBat. Nếu dơi bị giết, showBat vẫn false, nên ẩn PictureBox và xóa nhãn máu. Làm tương tự showGhost, showGhoul.

484 Head First Lab #1

</template>
</Parallel>

<h2><span class="hh-en">Update the weapon PictureBoxes. 3</span> <span class="hh-vi">Cập nhật PictureBox vũ khí. 3</span></h2>

<Parallel>
<template #en>

Declare a weaponControl variable and use a big switch statement to set it equal to the PictureBox that corresponds to the weapon in the room.

</template>
<template #vi>

Khai báo weaponControl, dùng switch lớn gán bằng PictureBox tương ứng vũ khí trong phòng.

</template>
</Parallel>

```
sword.Visible = false; bow.Visible = false; redPotion.Visible = false; bluePotion.Visible = false; mace.Visible = false; Control weaponControl = null; switch (game.WeaponInRoom.Name) { case "Sword": weaponControl = sword; break; Make sure your controls' names match these names. It's easy to end up with bugs that are difficult to track down if they don't match. You'll have more cases for each weapon type.
```

<Parallel>
<template #en>

The rest of the cases should set the variable weaponControl to the correct control on the form. After the switch, set weaponControl.Visible to true to display it.

</template>
<template #vi>

Các case còn lại gán weaponControl đúng điều khiển. Sau switch, đặt weaponControl.Visible = true để hiện.

</template>
</Parallel>

<h2><span class="hh-en">Set the Visible property on each inventory icon PictureBox. 4</span> <span class="hh-vi">Đặt Visible cho từng PictureBox túi đồ. 4</span></h2>

<Parallel>
<template #en>

Check the Game object's CheckPlayerInventory() method to figure out whether or not to display the various inventory icons.

</template>
<template #vi>

Kiểm tra CheckPlayerInventory() để biết có hiện các biểu tượng túi đồ không.

</template>
</Parallel>

<h2><span class="hh-en">Here's the rest of the method. 5</span> <span class="hh-vi">Đây là phần còn lại của phương thức. 5</span></h2>

<Parallel>
<template #en>

The rest of the method does three things. First, it checks to see if the player's already picked up the weapon in the room, so it knows whether or not to display it. Then it checks to see if the player died. And finally, it checks to see if the player's defeated all of the enemies. If he has, then the player advances to the next level.

</template>
<template #vi>

Phần còn lại làm ba việc: kiểm tra vũ khí trong phòng đã nhặt chưa để quyết định hiện, kiểm tra người chơi có chết không, cuối kiểm tra đã diệt hết kẻ thù chưa — có thì sang màn sau.

</template>
</Parallel>

```
weaponControl.Location = game.WeaponInRoom.Location; if (game.WeaponInRoom.PickedUp) weaponControl.Visible = false; else weaponControl.Visible = true; if (game.PlayerHitPoints <= 0) { MessageBox.Show("You died"); Application.Exit(); } if (enemiesShown < 1) { MessageBox.Show("You have defeated the enemies on this level"); game.NewLevel(random); UpdateCharacters(); } Application.Exit() immediately quits the program. It's part of System.Windows.Forms, so you'll need the appropriate using statement if you want to use it outside of a form. Every level has one weapon. If it's been picked up, we need to make its icon invisible. If there are no more enemies on the level, then the player's defeated them all and it's time to go to the next level.
```

<Parallel>
<template #en>

you are here 4 485

</template>
<template #vi>

you are here 4 485

</template>
</Parallel>

<h2><span class="hh-en">The fun's just beginning!</span> <span class="hh-vi">Vui mới chỉ bắt đầu!</span></h2>

<Parallel>
<template #en>

Seven levels, three enemies…that's a pretty decent game. But you can make it even better. Here are a few ideas to get you started.…

</template>
<template #vi>

Bảy màn, ba kẻ thù… game khá ổn. Nhưng làm hay hơn nữa. Vài ý tưởng:

</template>
</Parallel>

<h2><span class="hh-en">Make the enemies smarter.</span> <span class="hh-vi">Làm kẻ thù thông minh hơn.</span></h2>

<Parallel>
<template #en>

Can you figure out how to change the enemies' Move() methods so that they're harder to defeat? Then see if you can change their constants to properties, and add a way to change them in the game.

</template>
<template #vi>

Bạn đổi Move() của kẻ thù để khó đánh hơn không? Rồi đổi hằng thành thuộc tính, thêm cách chỉnh trong game.

</template>
</Parallel>

<h2><span class="hh-en">Add more levels.</span> <span class="hh-vi">Thêm nhiều màn.</span></h2>

<Parallel>
<template #en>

The game doesn't have to end after seven levels. See if you can add more…can you figure out how to make the game go on indefinitely? If the player does win, make a cool ending animation with dancing ghosts and bats! And the game ends pretty abruptly if the player dies. Can you think of a more user-friendly ending? Maybe you can let the user restart the game or retry his last level.

</template>
<template #vi>

Game không nhất thiết dừng ở bảy màn. Thêm màn… làm chạy vô hạn được không? Nếu thắng, làm hoạt ảnh ma và dơi nhảy múa cho ngầu! Chết thì kết thúc hơi đột ngột — nghĩ cách thân thiện hơn, cho chơi lại hoặc thử lại màn trước.

</template>
</Parallel>

<h2><span class="hh-en">Add different kinds of enemies.</span> <span class="hh-vi">Thêm loại kẻ thù mới.</span></h2>

<Parallel>
<template #en>

You don't need to limit the dangers to ghouls, ghosts, and bats. See if you can add more enemies.

</template>
<template #vi>

Không nhất thiết chỉ có quái xác, ma, dơi. Thêm kẻ thù mới đi!

</template>
</Parallel>

<h2><span class="hh-en">Add more weapons.</span> <span class="hh-vi">Thêm vũ khí.</span></h2>

<Parallel>
<template #en>

The player will definitely need more help defeating any new enemies you've added. Think of new ways that the weapons can attack, or different things that potions can do. Take advantage of the fact that Weapon is a subclass of Mover-make magic weapons the player has to chase around!

</template>
<template #vi>

Người chơi chắc cần thêm trợ giúp để diệt kẻ thù mới. Nghĩ cách đánh mới cho vũ khí, tác dụng mới cho thuốc. Tận dụng Weapon kế thừa Mover — làm vũ khí ma thuật phải đuổi bắt!

</template>
</Parallel>

<h2><span class="hh-en">Add more graphics.</span> <span class="hh-vi">Thêm đồ họa.</span></h2>

<Parallel>
<template #en>

You can go to www.headfirstlabs.com/books/hfcsharp/ to find more graphics files for additional enemies, weapons, and other images to help spark your imagination.

</template>
<template #vi>

Vào www.headfirstlabs.com/books/hfcsharp/ tìm thêm đồ họa kẻ thù, vũ khí, ảnh khác để kích thích sáng tạo.

</template>
</Parallel>

<h2><span class="hh-en">Make it an action game.</span> <span class="hh-vi">Biến thành game hành động.</span></h2>

<Parallel>
<template #en>

Here's an interesting challenge. Can you figure out how to use the KeyDown event and Timer you used in the Key Game in Chapter 4 to change this from a turn-based game into an action game?

This is your chance to show off! Did you come up with a cool new version of the game? Post it to CodePlex or another project hosting site. Then join the Head First C# forum and post about it to claim your bragging rights: http://ww.headfirstlabs.com/books/hfcsharp/ 486 Head First Lab #1

</template>
<template #vi>

Thử thách thú vị: dùng KeyDown và Timer từ Key Game chương 4 đổi game này từ theo lượt sang hành động?

Đây là lúc khoe! Bạn làm phiên bản mới ngầu chưa? Đăng lên CodePlex hay trang khác, rồi vào diễn đàn Head First C# khoe: http://ww.headfirstlabs.com/books/hfcsharp/ 486 Head First Lab #1

</template>
</Parallel>

<figure id="fig-09-109" data-figs="9.109">
  <img src="/figs-vi/ch09/fig-09-109.jpg" alt="Fig. 9.109" />
  <figcaption><strong>Fig. 9.109</strong> Figure from C# Lab 2: The Quest — Make it an action game.<br><strong>Hình 9.109</strong> Hình từ C# Lab 2: Cuộc tìm kiếm — Biến thành game hành động.</figcaption>
</figure>

<figure id="fig-09-110" data-figs="9.110">
  <img src="/figs-vi/ch09/fig-09-110.jpg" alt="Fig. 9.110" />
  <figcaption><strong>Fig. 9.110</strong> Figure from C# Lab 2: The Quest — Make it an action game.<br><strong>Hình 9.110</strong> Hình từ C# Lab 2: Cuộc tìm kiếm — Biến thành game hành động.</figcaption>
</figure>
