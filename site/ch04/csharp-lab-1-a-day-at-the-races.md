---
title: "C# Lab 1: A Day at the Races"
description: "C# Lab 1: Một ngày đua ngựa"
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 4: Kiểu dữ liệu và Tham chiếu</span><span class=\"nav-en\">Chapter 4: Types and references</span></span>"
  link: "/ch04/types-and-references"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 5: Tính đóng gói</span><span class=\"nav-en\">Chapter 5: Encapsulation</span></span>"
  link: "/ch05/encapsulation"
---

<h1><span class="hh-en">C# Lab 1: A Day at the Races</span> <span class="hh-vi">C# Lab 1: Một ngày đua ngựa</span></h1>

<h2><span class="hh-en">C# Lab A Day at the Races</span> <span class="hh-vi">C# Lab Một ngày đua ngựa</span></h2>

<Parallel>
<template #en>

This lab gives you a spec that describes a program for you to build, using the knowledge you've gained over the last few chapters.

This project is bigger than the ones you've seen so far. So read the whole thing before you get started, and give yourself a little time. And don't worry if you get stuck-there's nothing new in here, so you can move on in the book and come back to the lab later.

We've filled in a few design details for you, and we've made sure you've got all the pieces you need...and nothing else.

It's up to you to finish the job. You can download an executable for this lab from the website, and you can download the graphics files we used in our solution... but we won't give you code for a solution.

</template>
<template #vi>

Lab này đưa cho bạn một bản đặc tả mô tả chương trình cần xây, dùng kiến thức bạn tích lũy qua mấy chương vừa rồi.

Dự án này lớn hơn những gì bạn từng thấy đến nay. Nên hãy đọc hết trước khi bắt đầu, và dành cho mình chút thời gian. Đừng lo nếu bị kẹt — chẳng có thứ gì mới ở đây, nên bạn có thể tiếp tục đọc sách rồi quay lại lab sau.

Chúng tôi đã điền sẵn vài chi tiết thiết kế và đảm bảo bạn có đúng mọi mảnh ghép cần thiết... không thừa không thiếu.

Phần hoàn thiện là của bạn. Bạn có thể tải một tệp thực thi cho lab này từ website, và tải các tệp đồ họa chúng tôi dùng trong lời giải... nhưng chúng tôi không đưa code lời giải.

</template>
</Parallel>

<Parallel>
<template #en>

But other readers have claimed their bragging rights by publishing their solutions on CodePlex, GitHub, and other collaborative source code hosting sites, in case you need a hint!

</template>
<template #vi>

Nhưng nhiều độc giả khác đã khoe thành tích bằng cách công bố lời giải trên CodePlex, GitHub và các trang chia sẻ mã nguồn cộng tác, phòng khi bạn cần gợi ý!

</template>
</Parallel>

<h2><span class="hh-en">The Spec: Build a Racetrack Simulator</span> <span class="hh-vi">Đặc tả: Xây dựng trình mô phỏng đường đua</span></h2>

<Parallel>
<template #en>

Joe, Bob, and Al love going to the track, but they're tired of losing all their money. They need you to build a simulator for them so they can figure out winners before they lay their money down. And, if you do a good job, they'll cut you in on their profits.

Here's what you're going to build for them…

</template>
<template #vi>

Joe, Bob và Al thích đến trường đua, nhưng chán ngấy việc mất sạch tiền. Họ cần bạn xây một trình mô phỏng để họ tìm ra con thắng trước khi đặt tiền. Và nếu bạn làm tốt, họ sẽ chia lợi nhuận cho bạn.

Đây là những gì bạn sẽ xây cho họ…

</template>
</Parallel>

<h2><span class="hh-en">The Guys</span> <span class="hh-vi">Mấy anh chàng</span></h2>

<Parallel>
<template #en>

Joe, Bob, and Al want to bet on a dog race. Joe starts with 50 bucks, Bob starts with 75 bucks, and Al starts with 45 bucks. Before each race, they'll each decide if they want to bet, and how much they want to put down. The guys can change their bets right up to the start of the race...but once the race starts, all bets are final.

</template>
<template #vi>

Joe, Bob và Al muốn cá cược vào một cuộc đua chó. Joe bắt đầu với 50 đô la, Bob 75 đô la, Al 45 đô la. Trước mỗi cuộc đua, mỗi người quyết định có đặt cược không và đặt bao nhiêu. Họ có thể đổi cược cho tới ngay trước giờ xuất phát... nhưng một khi cuộc đua bắt đầu, mọi cược là chốt.

</template>
</Parallel>

<h2><span class="hh-en">The Betting Parlor</span> <span class="hh-vi">Phòng đặt cược</span></h2>

<Parallel>
<template #en>

The betting parlor keeps track of how much cash each guy has, and what bet he's placed. There's a minimum bet of 5 bucks. The parlor only takes one bet per person for any one race.

The parlor checks to make sure that the guy who's betting has enough cash to cover his bet-so the guys can't place a bet if they don't have the cash to cover the bet.

</template>
<template #vi>

Phòng đặt cược theo dõi số tiền mỗi anh có và cược họ đã đặt. Cược tối thiểu 5 đô la. Mỗi người chỉ được đặt một cược cho một cuộc đua.

Phòng kiểm tra xem người đặt có đủ tiền trả cược không — nên họ không thể đặt cược nếu không có đủ tiền.

</template>
</Parallel>

<h2><span class="hh-en">Welcome to Curly's Betting Parlor</span> <span class="hh-vi">Chào mừng đến phòng đặt cược của Curly</span></h2>

<figure id="fig-04-086" data-figs="4.86">
  <img src="/figs-vi/ch04/fig-04-086.jpg" alt="Fig. 4.86" />
  <figcaption><strong>Fig. 4.86</strong> Figure from C# Lab 1: A Day at the Races — Welcome to Curly's Betting Parlor<br><strong>Hình 4.86</strong> Hình từ C# Lab 1: Một ngày đua ngựa — Chào mừng đến phòng đặt cược của Curly</figcaption>
</figure>

<figure id="fig-04-087" data-figs="4.87">
  <img src="/figs-vi/ch04/fig-04-087.jpg" alt="Fig. 4.87" />
  <figcaption><strong>Fig. 4.87</strong> Figure from C# Lab 1: A Day at the Races — Welcome to Curly's Betting Parlor<br><strong>Hình 4.87</strong> Hình từ C# Lab 1: Một ngày đua ngựa — Chào mừng đến phòng đặt cược của Curly</figcaption>
</figure>

<Parallel>
<template #en>

Minimum Bet: $5 One bet per person per race Got enough cash?

</template>
<template #vi>

Cược tối thiểu: 5 đô la Mỗi người một cược mỗi cuộc đua Đủ tiền chưa?

</template>
</Parallel>

<h2><span class="hh-en">Betting</span> <span class="hh-vi">Đặt cược</span></h2>

<Parallel>
<template #en>

Every bet is double-or-nothing-either the winner doubles his money, or he loses what he bet. There's a minimum bet of 5 bucks, and each guy can bet up to 15 bucks on a single dog. If the dog wins, the bettor ends up with twice the amount that he bets (after the race is complete). If he loses, that amount disappears from his pile.

Say a guy places a $10 bet at the window. At the end of the race, if his dog wins, his cash goes up by $10 (because he keeps the original $10 he bet, plus he gets $10 more from winning). If he loses, his cash goes down by $10.

</template>
<template #vi>

Mọi cược đều là nhân đôi hoặc mất trắng — người thắng gấp đôi tiền, người thua mất số đã đặt. Cược tối thiểu 5 đô la, mỗi anh có thể đặt tới 15 đô la cho một con chó. Nếu con chó thắng, người đặt nhận lại gấp đôi số đã cược (sau khi cuộc đua kết thúc). Nếu thua, số đó biến mất khỏi chồng tiền của anh.

Giả sử một anh đặt cược 10 đô la tại quầy. Kết thúc cuộc đua, nếu chó anh thắng, tiền mặt tăng thêm 10 đô la (vì giữ lại 10 đô la đã đặt cộng thêm 10 đô la thắng). Nếu thua, tiền giảm 10 đô la.

</template>
</Parallel>

<h2><span class="hh-en">The Race</span> <span class="hh-vi">Cuộc đua</span></h2>

<Parallel>
<template #en>

There are four dogs that run on a straight track. The winner of the race is the first dog to cross the finish line. The race is totally random, there are no handicaps or odds, and a dog isn't more likely to win his next race based on his past performance.

All bets: double-or-nothing Minimum bet: $5 Up to $15 per dog Win: $$ added Lose: $$ removed If you want to build a handicap system, by all means do it! It'll be really good practice writing some fun code.

</template>
<template #vi>

Có bốn con chó chạy trên một đường đua thẳng. Con thắng là con đầu tiên vượt vạch đích. Cuộc đua hoàn toàn ngẫu nhiên, không có chấp hay tỷ lệ cược, và thành tích quá khứ không ảnh hưởng đến khả năng thắng ở cuộc sau.

Mọi cược: nhân đôi hoặc mất trắng Cược tối thiểu: 5 đô la Tối đa 15 đô la mỗi con Thắng: cộng $$ Thua: trừ $$ Nếu bạn muốn xây hệ thống chấp, cứ thoải mái làm! Đó sẽ là bài tập rất vui để viết code.



</template>
</Parallel>

<figure id="fig-04-088" data-figs="4.88">
  <img src="/figs-vi/ch04/fig-04-088.jpg" alt="Fig. 4.88" />
  <figcaption><strong>Fig. 4.88</strong> Figure from C# Lab 1: A Day at the Races — The Race<br><strong>Hình 4.88</strong> Hình từ C# Lab 1: Một ngày đua ngựa — Cuộc đua</figcaption>
</figure>

<h2><span class="hh-en">You'll need three classes and a form</span> <span class="hh-vi">Bạn cần ba lớp và một biểu mẫu</span></h2>

<Parallel>
<template #en>

You'll build three main classes in the project, as well as a GUI for the simulator. You should have an array of three Guy objects to keep track of the three guys and their winnings, and an array of four Greyhound objects that actually run the race. Also, each instance of Guy should have its own Bet object that keeps track of his bet and pays out (or takes back) cash at the end of the race.

We've gotten you started with class descriptions and some snippets of code to work from. You've got to finish everything up.

Make sure you add public to

</template>
<template #vi>

Bạn sẽ xây ba lớp chính trong dự án, cùng một giao diện cho trình mô phỏng. Bạn cần một mảng gồm ba đối tượng Guy để theo dõi ba anh và tiền thắng, cùng một mảng bốn đối tượng Greyhound thực sự chạy đua. Ngoài ra, mỗi instance của Guy nên có một đối tượng Bet riêng để giữ cược và chi trả (hoặc thu lại) tiền khi cuộc đua kết thúc.

Chúng tôi đã cho bạn sẵn mô tả lớp và vài đoạn code để bắt đầu. Bạn phải hoàn thiện tất cả.

Nhớ thêm public vào

</template>
</Parallel>

<h2><span class="hh-en">You'll need to add</span> <span class="hh-vi">Bạn cần thêm</span></h2>

<Parallel>
<template #en>

using System.Windows.Forms; to the top of the Greyhound and Guy classes. You'll also need to add the public keyword in front of each of your class declarations.

We've given you the skeleton of the class you need to build. Your job is to fill in the methods.

</template>
<template #vi>

using System.Windows.Forms; ở đầu các lớp Greyhound và Guy. Bạn cũng cần thêm từ khóa public trước mỗi khai báo lớp.

Chúng tôi đã đưa cho bạn bộ khung của lớp cần xây. Nhiệm vụ của bạn là điền vào các phương thức.

</template>
</Parallel>

```
Greyhound StartingPosition RacetrackLength MyPictureBox Location Randomizer Run() TakeStartingPosition() public class Greyhound { public int StartingPosition; // Where my PictureBox starts public int RacetrackLength; // How long the racetrack is public PictureBox MyPictureBox = null; // My PictureBox object public int Location = 0; // My Location on the racetrack public Random Randomizer; // An instance of Random public bool Run() { // Move forward either 1, 2, 3 or 4 spaces at random // Update the position of my PictureBox on the form like this: // MyPictureBox.Left = StartingPosition + Location; // Return true if I won the race } public void TakeStartingPosition() { // Reset my location to 0 and my PictureBox to starting position } } See how the class diagram matches up with the code? We've added comments to give you an idea of what to do. Don't overthink this... You only need one instance of Random-each Greyhound's Randomizer reference should point to the same Random object. each class declaration.
```

<h2><span class="hh-en">Initialize your arrays of Greyhound and Guy objects</span> <span class="hh-vi">Khởi tạo mảng đối tượng Greyhound và Guy</span></h2>

<Parallel>
<template #en>

- sometimes you just need to set two fields, and you're done.

The Greyhound class keeps track of its position on the racetrack during the race, and it updates the location of the PictureBox representing the dog to move down the race track. Each instance of Greyhound uses a field called MyPictureBox to reference the PictureBox control on the form that shows the picture of the dog. It also needs to know its starting position and the length of the racetrack, which it can determine using the PictureBox for the racetrack (we named it racetrackPictureBox). Here's the object initializer for one of the Greyhound objects in the array (we called it GreyhoundArray):

</template>
<template #vi>

- đôi khi chỉ cần đặt hai trường là xong. / 

Lớp Greyhound theo dõi vị trí của nó trên đường đua trong lúc chạy, và cập nhật vị trí của PictureBox đại diện cho con chó để nó di chuyển dọc đường đua. Mỗi instance Greyhound dùng một trường tên MyPictureBox để tham chiếu tới điều khiển PictureBox trên biểu mẫu hiển thị ảnh con chó. Nó cũng cần biết vị trí xuất phát và chiều dài đường đua, có thể lấy từ PictureBox của đường đua (chúng tôi đặt tên racetrackPictureBox). Đây là object initializer cho một trong các đối tượng Greyhound trong mảng (gọi là GreyhoundArray):

</template>
</Parallel>

```
GreyhoundArray[0] = new Greyhound() { MyPictureBox = pictureBox1, StartingPosition = pictureBox1.Left, RacetrackLength = racetrackPictureBox.Width - pictureBox1.Width, Randomizer = MyRandomizer }; This Greyhound object controls pictureBox1. You'll need to do this for each object in the array of Greyhounds. You'll also need to initialize your three Guy objects. Don't forget to set each guy's MyRadioButton and MyLabel to the right control!
```

<Parallel>
<template #en>

This works just like LabelBouncer: the form passes a reference to a PictureBox to the Greyhound object, which uses its Left property to make it move.

</template>
<template #vi>

Cách này hoạt động giống LabelBouncer: biểu mẫu truyền một tham chiếu tới PictureBox cho đối tượng Greyhound, đối tượng dùng thuộc tính Left để tự di chuyển.

</template>
</Parallel>

<h2><span class="hh-en">A Day at the Races</span> <span class="hh-vi">Một ngày đua ngựa</span></h2>

```
Bet Amount Dog Bettor GetDescription PayOut Guy Name MyBet Cash MyRadioButton MyLabel UpdateLabels() PlaceBet() ClearBet() Collect() public class Guy { public string Name; // The guy's name public Bet MyBet; // An instance of Bet that has his bet public int Cash; // How much cash he has // The last two fields are the guy's GUI controls on the form public RadioButton MyRadioButton; // My RadioButton public Label MyLabel; // My Label public void UpdateLabels() { // Set my label to my bet's description, and the label on my // radio button to show my cash ("Joe has 43 bucks") } public void ClearBet() { } // Reset my bet so it's zero public bool PlaceBet(int BetAmount, int DogToWin) { // Place a new bet and store it in my bet field // Return true if the guy had enough money to bet } public void Collect(int Winner) { // Ask my bet to pay out, clear my bet, and update my labels } } public class Bet { public int Amount; // The amount of cash that was bet public int Dog; // The number of the dog the bet is on public Guy Bettor; // The guy who placed the bet public string GetDescription() { // Return a string that says who placed the bet, how much // cash was bet, and which dog he bet on ("Joe bets 8 on // dog #4"). If the amount is zero, no bet was placed // ("Joe hasn't placed a bet"). } public int PayOut(int Winner) { // The parameter is the winner of the race. If the dog won, // return the amount bet. Otherwise, return the negative of // the amount bet. } } Hint: you'll instantiate Bet in the Guy code. Guy will use the this keyword to pass a reference to himself to the Bet's initializer. Add your code here. The key here is to use the Bet object... let it do the work. Remember that bets are represented by instances of Bet. This is a common programming task: assembling a string or message from several individual bits of data. This is the object that Guy uses to represent bets in the application. When you initialize the Guy object, make sure you set its MyBet field to null, and call its UpdateLabels() method as soon as it's initialized. The object initializer for Bet just sets the amount, dog, and bettor. Once you set MyLabel to one of the labels on the form, you'll be able to change the label's text using MyLabel.Text. The same goes for MyRadioButton. This works exactly like the MyLabel field in LabelBouncer from Chapter 4. Remember: the form keeps the dogs in an array that starts at index 0. Dog #1 is at index 0, dog #2 is at index 1, etc. You'll need to add 1 to the array index to get the winner.
```

<h2><span class="hh-en">A Day at the Races</span> <span class="hh-vi">Một ngày đua ngựa</span></h2>

<figure id="fig-04-089" data-figs="4.89">
  <img src="/figs-vi/ch04/fig-04-089.jpg" alt="Fig. 4.89" />
  <figcaption><strong>Fig. 4.89</strong> Figure from C# Lab 1: A Day at the Races — A Day at the Races<br><strong>Hình 4.89</strong> Hình từ C# Lab 1: Một ngày đua ngựa — Một ngày đua ngựa</figcaption>
</figure>

<Parallel>
<template #en>

If your code won't build because of an error message about "inconsistent accessibility," make sure you added public to the beginning of the three class declarations. (You'll learn more about this later on in the book.)

</template>
<template #vi>

Nếu code không build được với thông báo lỗi "inconsistent accessibility" (khả năng truy cập không nhất quán), hãy chắc chắn bạn đã thêm public vào đầu ba khai báo lớp. (Bạn sẽ tìm hiểu kỹ hơn về điều này sau trong sách.)

</template>
</Parallel>

<figure id="fig-04-090" data-figs="4.90">
  <img src="/figs-vi/ch04/fig-04-090.jpg" alt="Fig. 4.90" />
  <figcaption><strong>Fig. 4.90</strong> Figure from C# Lab 1: A Day at the Races — A Day at the Races<br><strong>Hình 4.90</strong> Hình từ C# Lab 1: Một ngày đua ngựa — Một ngày đua ngựa</figcaption>
</figure>

<h2><span class="hh-en">Here's what your GUI should look like</span> <span class="hh-vi">Giao diện của bạn nên trông như thế này</span></h2>

<Parallel>
<template #en>

The graphical user interface for the "Day at the Races" application consists of a form that's divided into two sections. The top is the racetrack: a PictureBox control for the track, and four more for the dogs. The bottom half of the form shows the betting parlor, where three guys (Joe, Bob, and Al) can bet on the outcome of the race.

Each of the four dogs has its own PictureBox control. When you initialize each of the four Greyhound objects, each one's MyPictureBox field will have a reference to one of these objects. You'll pass the reference (along with the racetrack length and starting position) to the Greyhound's object initializer.

Play with the Timer object's Interval property to change the speed of the race.

</template>
<template #vi>

Giao diện đồ họa của ứng dụng "Một ngày đua ngựa" gồm một biểu mẫu chia làm hai phần. Phía trên là đường đua: một PictureBox cho đường đua và bốn cái nữa cho bốn con chó. Nửa dưới biểu mẫu là phòng đặt cược, nơi ba anh (Joe, Bob, Al) cá vào kết quả cuộc đua.

Mỗi con chó có một điều khiển PictureBox riêng. Khi khởi tạo bốn đối tượng Greyhound, trường MyPictureBox của mỗi đối tượng sẽ tham chiếu tới một trong các PictureBox này. Bạn truyền tham chiếu đó (cùng chiều dài đường đua và vị trí xuất phát) vào object initializer của Greyhound.

Chơi với thuộc tính Interval của đối tượng Timer để đổi tốc độ cuộc đua.

</template>
</Parallel>

<Parallel>
<template #en>

You'll use the Width property of the racetrack PictureBox control to set the racetrack length in the Greyhound object, which it'll use to figure out if it won the race. Right-click on it and choose "Send to Back" to make sure it's behind the other PictureBox controls.

Set the form's FormBorderStyle property to FixedSingle and its MaximizeBox and MinimizeBox properties to false.

</template>
<template #vi>

Bạn dùng thuộc tính Width của PictureBox đường đua để đặt chiều dài đường đua trong đối tượng Greyhound, đối tượng dùng giá trị này để biết mình đã thắng chưa. Nhấp chuột phải và chọn "Send to Back" để đảm bảo nó nằm sau các PictureBox khác.

Đặt thuộc tính FormBorderStyle của biểu mẫu thành FixedSingle, và MaximizeBox, MinimizeBox thành false.

</template>
</Parallel>

<figure id="fig-04-091" data-figs="4.91">
  <img src="/figs-vi/ch04/fig-04-091.jpg" alt="Fig. 4.91" />
  <figcaption><strong>Fig. 4.91</strong> Figure from C# Lab 1: A Day at the Races — Here's what your GUI should look like<br><strong>Hình 4.91</strong> Hình từ C# Lab 1: Một ngày đua ngựa — Giao diện của bạn nên trông như thế này</figcaption>
</figure>

<Parallel>
<template #en>

All three guys can bet on the race, but there's only one betting window so only one guy can place a bet at a time. These radio buttons are used to select which guy places the bet. Turn Joe's on by setting its Checked property to true. Double-click on each of them to add its code.

When a Guy places a bet, it overwrites any previous bet he placed. The current bets show up in these label controls. Each label has AutoSize set to False and BorderStyle set to FixedSingle.

Once all bets are placed, click this button to start the race.

You can download the graphics files from www.headfirstlabs.com/books/hfcsharp/.

</template>
<template #vi>

Cả ba anh đều có thể cá cược, nhưng chỉ có một quầy nên chỉ một người đặt được tại một thời điểm. Các nút radio này dùng để chọn ai đang đặt cược. Bật của Joe bằng cách đặt Checked thành true. Nhấp đúp từng nút để thêm code.

Khi một Guy đặt cược, nó ghi đè cược trước đó của anh. Các cược hiện tại hiển thị trong những nhãn này. Mỗi nhãn có AutoSize = False và BorderStyle = FixedSingle.

Khi mọi cược đã đặt xong, nhấn nút này để bắt đầu cuộc đua.

Bạn có thể tải các tệp đồ họa từ www.headfirstlabs.com/books/hfcsharp/.

</template>
</Parallel>

<h2><span class="hh-en">Placing bets</span> <span class="hh-vi">Đặt cược</span></h2>

<Parallel>
<template #en>

Use the controls in the Betting Parlor GroupBox to place each guy's bet. There are three distinct stages here:

- No bets have been placed yet. 1

When the program first starts up, or if a race has just finished, no bets have been placed in the betting parlor. You'll see each guy's total cash next to his name on the left.

</template>
<template #vi>

Dùng các điều khiển trong Betting Parlor GroupBox để đặt cược cho từng anh. Có ba giai đoạn riêng biệt:

- Chưa có cược nào được đặt. 1

Lúc chương trình mới khởi động, hoặc vừa xong một cuộc đua, chưa có cược nào trong phòng. Bạn thấy tổng tiền của mỗi anh cạnh tên ở bên trái.

</template>
</Parallel>

<figure id="fig-04-092" data-figs="4.92">
  <img src="/figs-vi/ch04/fig-04-092.jpg" alt="Fig. 4.92" />
  <figcaption><strong>Fig. 4.92</strong> Figure from C# Lab 1: A Day at the Races — Placing bets<br><strong>Hình 4.92</strong> Hình từ C# Lab 1: Một ngày đua ngựa — Đặt cược</figcaption>
</figure>

<h2><span class="hh-en">Each guy places his bets.</span> <span class="hh-vi">Mỗi anh đặt cược của mình.</span></h2>

<Parallel>
<template #en>

The minimum bet should be the same as the Minimum value in the NumericUpDown control.

To place a bet, select the guy's radio button, select an amount and a dog, and click the Bets button. His PlaceBet() method will update the label and radio button.

When a guy places a bet, his Guy object updates this label using the MyLabel reference. He also updates the cash he has using his MyRadioButton reference.

Once Bob places his bet, his Guy object updates this label and the radio button text.

</template>
<template #vi>

Cược tối thiểu phải bằng giá trị Minimum trong điều khiển NumericUpDown.

Để đặt cược, chọn nút radio của anh, chọn số tiền và con chó, rồi nhấn nút Bets. Phương thức PlaceBet() của anh cập nhật nhãn và nút radio.

Khi một anh đặt cược, đối tượng Guy của anh cập nhật nhãn này qua tham chiếu MyLabel. Anh cũng cập nhật số tiền mình có qua tham chiếu MyRadioButton.

Sau khi Bob đặt cược, đối tượng Guy của anh cập nhật nhãn này và chữ trên nút radio.

</template>
</Parallel>

<figure id="fig-04-093" data-figs="4.93">
  <img src="/figs-vi/ch04/fig-04-093.jpg" alt="Fig. 4.93" />
  <figcaption><strong>Fig. 4.93</strong> Figure from C# Lab 1: A Day at the Races — Each guy places his bets.<br><strong>Hình 4.93</strong> Hình từ C# Lab 1: Một ngày đua ngựa — Mỗi anh đặt cược của mình.</figcaption>
</figure>

<figure id="fig-04-094" data-figs="4.94">
  <img src="/figs-vi/ch04/fig-04-094.jpg" alt="Fig. 4.94" />
  <figcaption><strong>Fig. 4.94</strong> Figure from C# Lab 1: A Day at the Races — Each guy places his bets.<br><strong>Hình 4.94</strong> Hình từ C# Lab 1: Một ngày đua ngựa — Mỗi anh đặt cược của mình.</figcaption>
</figure>

<Parallel>
<template #en>

After the race, each guy collects his winnings (or pays up!). Once the race is complete and there's a winner, each Guy object calls his Collect() method and adds his winnings or losses to his cash.

Sorry, Bob, your dog lost, so you lose your 13 bucks. All bets are double-or-nothing, so if he'd won he would have gotten an extra 13 bucks.

Make sure all the Greyhound objects share one Random object! If each dog creates its own new instance of Random, you might see a bug where all of the dogs generate the same sequence of random numbers.

</template>
<template #vi>

Sau cuộc đua, mỗi anh thu tiền thắng (hoặc trả tiền thua!). Khi cuộc đua xong và có người thắng, mỗi đối tượng Guy gọi phương thức Collect() để cộng tiền thắng hoặc trừ tiền thua vào số tiền của mình.

Tiếc rồi Bob, chó của anh thua nên anh mất 13 đô la. Mọi cược đều nhân đôi hoặc mất trắng, nên nếu thắng anh đã được thêm 13 đô la.

Đảm bảo mọi đối tượng Greyhound dùng chung một đối tượng Random! Nếu mỗi con tự tạo instance Random mới, bạn có thể gặp lỗi cả bốn con sinh ra cùng một dãy số ngẫu nhiên.

</template>
</Parallel>

<Parallel>
<template #en>

You'll need a loop to initialize each Guy object by calling his ClearBet() method (which has him place a bet with zero bucks) and then calling his UpdateLabels() method.

</template>
<template #vi>

Bạn cần một vòng lặp để khởi tạo từng đối tượng Guy bằng cách gọi ClearBet() (đặt cược 0 đô la) rồi gọi UpdateLabels().

</template>
</Parallel>

<h2><span class="hh-en">The Finished Product</span> <span class="hh-vi">Thành phẩm</span></h2>

<Parallel>
<template #en>

You'll know your "Day at the Races" application is done when your guys can place their bets and watch the dogs race.

During the race, the four dog images run across the racetrack until one of them wins the race.

</template>
<template #vi>

Ứng dụng "Một ngày đua ngựa" của bạn hoàn tất khi mấy anh có thể đặt cược và xem bọn chó chạy.

Trong lúc đua, bốn ảnh chó chạy dọc đường đua cho tới khi một con về đích.

</template>
</Parallel>

<figure id="fig-04-095" data-figs="4.95">
  <img src="/figs-vi/ch04/fig-04-095.jpg" alt="Fig. 4.95" />
  <figcaption><strong>Fig. 4.95</strong> Figure from C# Lab 1: A Day at the Races — The Finished Product<br><strong>Hình 4.95</strong> Hình từ C# Lab 1: Một ngày đua ngựa — Thành phẩm</figcaption>
</figure>

<Parallel>
<template #en>

You can download a finished executable, as well as the graphics files for the four dogs and the racetrack, from the Head First labs website: www.headfirstlabs.com/books/hfcsharp During the race, no bets can be placed...and make sure you can't start a new race while the dogs are running! You can enable and disable the GroupBox by setting its Enabled property to true or false.

We didn't give solutions for this lab because when programs get large enough, there are too many ways to build them for us to say there's one "right" solution. But if you need a hint, plenty of people have claimed their bragging rights by publishing their own code on CodePlex.com and other collaborative source code hosting sites.

</template>
<template #vi>

Bạn có thể tải một tệp thực thi hoàn chỉnh cùng các tệp đồ họa cho bốn con chó và đường đua từ website Head First Labs: www.headfirstlabs.com/books/hfcsharp Trong lúc đua, không được đặt cược... và đảm bảo không thể bắt đầu cuộc đua mới khi bọn chó còn đang chạy! Bạn bật/tắt GroupBox bằng thuộc tính Enabled (true/false).

Chúng tôi không đưa lời giải cho lab này vì khi chương trình đủ lớn có quá nhiều cách xây dựng, không thể nói chỉ có một lời giải "đúng". Nhưng nếu cần gợi ý, nhiều người đã công bố code của họ trên CodePlex.com và các trang chia sẻ mã nguồn cộng tác khác.

</template>
</Parallel>

<figure id="fig-04-096" data-figs="4.96">
  <img src="/figs-vi/ch04/fig-04-096.jpg" alt="Fig. 4.96" />
  <figcaption><strong>Fig. 4.96</strong> Figure from C# Lab 1: A Day at the Races — The Finished Product<br><strong>Hình 4.96</strong> Hình từ C# Lab 1: Một ngày đua ngựa — Thành phẩm</figcaption>
</figure>
