---
title: "Chapter 5: Encapsulation"
description: "Chương 5: Tính đóng gói"
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">C# Lab 1: Một ngày đua ngựa</span><span class=\"nav-en\">C# Lab 1: A Day at the Races</span></span>"
  link: "/ch04/csharp-lab-1-a-day-at-the-races"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 6: Tính kế thừa</span><span class=\"nav-en\">Chapter 6: Inheritance</span></span>"
  link: "/ch06/inheritance"
---

<h1><span class="hh-en">Chapter 5: Encapsulation</span> <span class="hh-vi">Chương 5: Tính đóng gói</span></h1>

<h2><span class="hh-en">private Keep your privates…</span> <span class="hh-vi">private Giữ bí mật ở mức riêng tư…</span></h2>

<figure id="fig-05-001" data-figs="5.1">
  <img src="/figs-vi/ch05/fig-05-001.jpg" alt="Fig. 5.1" />
  <figcaption><strong>Fig. 5.1</strong> Figure from Chapter 5: Encapsulation — private Keep your privates…<br><strong>Hình 5.1</strong> Hình từ Chương 5: Tính đóng gói — private Giữ bí mật ở mức riêng tư…</figcaption>
</figure>

<h2><span class="hh-en">Ever wished for a little more privacy?</span> <span class="hh-vi">Bạn có từng muốn có thêm chút riêng tư không?</span></h2>

<Parallel>
<template #en>

Sometimes your objects feel the same way. Just like you don't want anybody you don't trust reading your journal or paging through your bank statements, good objects don't let other objects go poking around their fields. In this chapter, you're going to learn about the power of encapsulation. You'll make your object's data private, and add methods to protect how that data is accessed.

</template>
<template #vi>

Đôi khi đối tượng của bạn cũng cảm thấy thế. Cũng như bạn không muốn ai đó không tin cậy đọc nhật ký hay lật xem sao kê ngân hàng, đối tượng tốt không để đối tượng khác mò vào trường của mình. Trong chương này, bạn sẽ học sức mạnh của tính đóng gói (encapsulation). Bạn sẽ đặt dữ liệu của đối tượng ở mức private và thêm phương thức để bảo vệ cách dữ liệu ấy được truy cập.

</template>
</Parallel>

<h2><span class="hh-en">Kathleen is an event planner</span> <span class="hh-vi">Kathleen là người tổ chức sự kiện</span></h2>

<figure id="fig-05-002" data-figs="5.2">
  <img src="/figs-vi/ch05/fig-05-002.jpg" alt="Fig. 5.2" />
  <figcaption><strong>Fig. 5.2</strong> Figure from Chapter 5: Encapsulation — Kathleen is an event planner<br><strong>Hình 5.2</strong> Hình từ Chương 5: Tính đóng gói — Kathleen là người tổ chức sự kiện</figcaption>
</figure>

<Parallel>
<template #en>

When a new client calls Kathleen to do a party, she needs to find out the number of guests, what kind of drinks to serve, and what decorations she should buy. Then she uses a pretty complicated calculation to figure out the total cost, based on a flow chart she's been using for years. The bad news is that it takes her a long time to work through her chart, and while she's estimating, her potential clients are checking out other event planners.

It's up to you to build her a C#-driven event estimator and save her business. Imagine the party she'll throw you when you succeed!

</template>
<template #vi>

Khi có khách mới gọi Kathleen đặt tiệc, cô cần hỏi số lượng khách, loại đồ uống và đồ trang trí cần mua. Rồi cô dùng một phép tính khá phức tạp để ra tổng chi phí dựa trên một lưu đồ cô dùng suốt nhiều năm. Tin xấu là cô mất khá lâu để chạy lưu đồ, và trong lúc ước tính, khách tiềm năng đang đi xem các bên tổ chức sự kiện khác.

Nhiệm vụ của bạn là xây cho cô một công cụ ước tính sự kiện bằng C# và cứu công việc kinh doanh của cô. Hãy tưởng tượng bữa tiệc cô sẽ chiêu đãi bạn khi bạn thành công!

</template>
</Parallel>

<h2><span class="hh-en">What does the estimator do?</span> <span class="hh-vi">Công cụ ước tính làm gì?</span></h2>

<Parallel>
<template #en>

Kathleen runs down some of the basics of her system for figuring out the costs of an event. Here's part of what she came up with:

</template>
<template #vi>

Kathleen kể sơ qua các quy tắc cơ bản để tính chi phí sự kiện. Đây là một phần cô nghĩ ra:

</template>
</Parallel>

<h2><span class="hh-en">Kathleen's Party Planning Program-Cost Estimate for a Dinner Party</span> <span class="hh-vi">Chương trình lên kế hoạch tiệc của Kathleen — Ước tính chi phí cho một bữa tiệc tối</span></h2>

<Parallel>
<template #en>

- For each person on the guest list there's a $25 food charge.
- Clients have a choice when it comes to drinks. Most parties serve alcohol, which costs $20 per person. But they can also choose to have a party without alcohol. Kathleen calls that the "Healthy Option," and it only costs $5 per person to have soda and juice instead of alcohol. Choosing the Healthy Option is a lot easier for her, so she gives the client a 5% discount on the entire party, too.
- There are two options for the cost of decorations. If a client goes with the normal decorations, it's $7.50 per person with a $30 decorating fee. A client can also upgrade the party decorations to the "Fancy Decorations"-that costs $15 per person with a $50 one-time decorating fee.

Here's another look at this same set of costs, broken down into a little flow chart to help you see how it works:

Some of these choices involve a change to the final price of the event, as well as individual per-person costs.

</template>
<template #vi>

- Mỗi người trong danh sách khách có phí ăn 25 đô la.
- Khách chọn đồ uống. Hầu hết tiệc phục vụ rượu, giá 20 đô la một người. Nhưng cũng có thể chọn tiệc không rượu. Kathleen gọi đó là "Lựa chọn lành mạnh" (Healthy Option), chỉ 5 đô la một người thay rượu bằng nước ngọt và nước trái cây. Chọn Healthy Option cũng dễ tính toán hơn nên cô giảm thêm 5% cho toàn bộ bữa tiệc.
- Chi phí trang trí có hai phương án. Trang trí thường là 7,50 đô la một người cộng phí trang trí 30 đô la. Khách có thể nâng cấp lên "Trang trí sang trọng" (Fancy Decorations) — 15 đô la một người cộng phí một lần 50 đô la.

Đây là lại bảng chi phí ấy, chia thành lưu đồ nhỏ để bạn dễ hình dung:

Một số lựa chọn làm thay đổi giá cuối cùng của sự kiện, cũng như chi phí trên mỗi người.

</template>
</Parallel>

<figure id="fig-05-003" data-figs="5.3">
  <img src="/figs-vi/ch05/fig-05-003.jpg" alt="Fig. 5.3" />
  <figcaption><strong>Fig. 5.3</strong> Figure from Chapter 5: Encapsulation — Kathleen's Party Planning Program-Cost Estimate for a Dinner Party<br><strong>Hình 5.3</strong> Hình từ Chương 5: Tính đóng gói — Chương trình lên kế hoạch tiệc của Kathleen — Ước tính chi phí cho một bữa tiệc tối</figcaption>
</figure>

<h2><span class="hh-en">You're going to build a program for Kathleen</span> <span class="hh-vi">Bạn sẽ xây một chương trình cho Kathleen</span></h2>

<Parallel>
<template #en>

When you flip the page, you'll see an exercise to build a dinner party-planning program for Kathleen. Here's a sneak preview of what you'll build.

You'll build this form, which Kathleen will use to set the options for her party. She'll set the number of people and check or uncheck the boxes for fancy decorations or a healthy option. As she does, the cost at the bottom will change based on her selections.

</template>
<template #vi>

Khi lật trang, bạn sẽ thấy bài tập xây chương trình lên kế hoạch tiệc tối cho Kathleen. Đây là xem trước nhanh thứ bạn sẽ xây.

Bạn sẽ xây biểu mẫu này để Kathleen đặt các tùy chọn. Cô đặt số người và tick/bỏ tick ô trang trí sang trọng hay lựa chọn lành mạnh. Khi cô thay đổi, chi phí ở dưới sẽ đổi theo.

</template>
</Parallel>

<figure id="fig-05-004" data-figs="5.4">
  <img src="/figs-vi/ch05/fig-05-004.jpg" alt="Fig. 5.4" />
  <figcaption><strong>Fig. 5.4</strong> Figure from Chapter 5: Encapsulation — You're going to build a program for Kathleen<br><strong>Hình 5.4</strong> Hình từ Chương 5: Tính đóng gói — Bạn sẽ xây một chương trình cho Kathleen</figcaption>
</figure>

<h2><span class="hh-en">DinnerParty</span> <span class="hh-vi">DinnerParty</span></h2>

<Parallel>
<template #en>

NumberOfPeople CostOfBeveragesPerPerson CostOfDecorations SetHealthyOption() CalculateCostOfDecorations() CalculateCost()

</template>
<template #vi>

NumberOfPeople CostOfBeveragesPerPerson CostOfDecorations SetHealthyOption() CalculateCostOfDecorations() CalculateCost()

</template>
</Parallel>

<h2><span class="hh-en">Here's what the top of the form will look like. It will have a field called dinnerParty to do the cost</span> <span class="hh-vi">Đây là dạng phía trên của biểu mẫu. Nó có trường dinnerParty để tính chi phí</span></h2>

<Parallel>
<template #en>

calculation. The first thing the form will do is set it up with default values, and then calculate the cost using a method called DisplayDinnerPartyCost(). The form will call that method every time the user changes an option.

</template>
<template #vi>

tính toán. Việc đầu tiên biểu mẫu làm là đặt các giá trị mặc định, rồi tính chi phí bằng phương thức DisplayDinnerPartyCost(). Biểu mẫu gọi phương thức này mỗi khi người dùng đổi một tùy chọn.

</template>
</Parallel>

```
public partial class Form1 : Form { DinnerParty dinnerParty; public Form1() { InitializeComponent(); dinnerParty = new DinnerParty() { NumberOfPeople = 5 }; dinnerParty.SetHealthyOption(false); dinnerParty.CalculateCostOfDecorations(true); DisplayDinnerPartyCost(); } ...
```

<h2><span class="hh-en">The logic for the program will be built into a class called</span> <span class="hh-vi">Logic của chương trình sẽ nằm trong một lớp tên</span></h2>

<Parallel>
<template #en>

DinnerParty. The form will create a DinnerParty object, store a reference to that object in a field, and use its fields and methods to perform the calculation.

</template>
<template #vi>

DinnerParty. Biểu mẫu tạo một đối tượng DinnerParty, lưu tham chiếu tới đối tượng trong một trường, và dùng các trường, phương thức của nó để tính.

</template>
</Parallel>

<h2><span class="hh-en">Here's how the DinnerParty class will work. The current state of the DinnerParty object-the values stored in its fields-determines how it does</span> <span class="hh-vi">Đây là cách lớp DinnerParty hoạt động. Trạng thái hiện tại của đối tượng DinnerParty — các giá trị lưu trong trường — quyết định cách nó tính</span></h2>

<Parallel>
<template #en>

its cost calculation. Setting the healthy option, choosing fancy decorations, and adding or removing people changes the state of the object, which causes the CalculateCost() method to return a different number.

</template>
<template #vi>

việc tính chi phí. Việc bật lựa chọn lành mạnh, chọn trang trí sang trọng hay thêm/bớt người làm thay đổi trạng thái đối tượng, khiến CalculateCost() trả về một số khác.

</template>
</Parallel>

<figure id="fig-05-005" data-figs="5.5">
  <img src="/figs-vi/ch05/fig-05-005.jpg" alt="Fig. 5.5" />
  <figcaption><strong>Fig. 5.5</strong> Figure from Chapter 5: Encapsulation — Here's how the DinnerParty class will work. The current state of the DinnerParty object-the values stored i...<br><strong>Hình 5.5</strong> Hình từ Chương 5: Tính đóng gói — Đây là cách lớp DinnerParty hoạt động. Trạng thái hiện tại của đối tượng DinnerParty — các giá trị lưu trong trường — quyết định cách nó tính</figcaption>
</figure>

<figure id="fig-05-006" data-figs="5.6">
  <img src="/figs-vi/ch05/fig-05-006.jpg" alt="Fig. 5.6" />
  <figcaption><strong>Fig. 5.6</strong> Figure from Chapter 5: Encapsulation — Here's how the DinnerParty class will work. The current state of the DinnerParty object-the values stored i...<br><strong>Hình 5.6</strong> Hình từ Chương 5: Tính đóng gói — Đây là cách lớp DinnerParty hoạt động. Trạng thái hiện tại của đối tượng DinnerParty — các giá trị lưu trong trường — quyết định cách nó tính</figcaption>
</figure>

<figure id="fig-05-007" data-figs="5.7">
  <img src="/figs-vi/ch05/fig-05-007.jpg" alt="Fig. 5.7" />
  <figcaption><strong>Fig. 5.7</strong> Figure from Chapter 5: Encapsulation — Here's how the DinnerParty class will work. The current state of the DinnerParty object-the values stored i...<br><strong>Hình 5.7</strong> Hình từ Chương 5: Tính đóng gói — Đây là cách lớp DinnerParty hoạt động. Trạng thái hiện tại của đối tượng DinnerParty — các giá trị lưu trong trường — quyết định cách nó tính</figcaption>
</figure>

<figure id="fig-05-008" data-figs="5.8">
  <img src="/figs-vi/ch05/fig-05-008.jpg" alt="Fig. 5.8" />
  <figcaption><strong>Fig. 5.8</strong> Figure from Chapter 5: Encapsulation — Here's how the DinnerParty class will work. The current state of the DinnerParty object-the values stored i...<br><strong>Hình 5.8</strong> Hình từ Chương 5: Tính đóng gói — Đây là cách lớp DinnerParty hoạt động. Trạng thái hiện tại của đối tượng DinnerParty — các giá trị lưu trong trường — quyết định cách nó tính</figcaption>
</figure>

<figure id="fig-05-009" data-figs="5.9">
  <img src="/figs-vi/ch05/fig-05-009.jpg" alt="Fig. 5.9" />
  <figcaption><strong>Fig. 5.9</strong> Figure from Chapter 5: Encapsulation — Here's how the DinnerParty class will work. The current state of the DinnerParty object-the values stored i...<br><strong>Hình 5.9</strong> Hình từ Chương 5: Tính đóng gói — Đây là cách lớp DinnerParty hoạt động. Trạng thái hiện tại của đối tượng DinnerParty — các giá trị lưu trong trường — quyết định cách nó tính</figcaption>
</figure>

<figure id="fig-05-010" data-figs="5.10">
  <img src="/figs-vi/ch05/fig-05-010.jpg" alt="Fig. 5.10" />
  <figcaption><strong>Fig. 5.10</strong> Figure from Chapter 5: Encapsulation — Here's how the DinnerParty class will work. The current state of the DinnerParty object-the values stored i...<br><strong>Hình 5.10</strong> Hình từ Chương 5: Tính đóng gói — Đây là cách lớp DinnerParty hoạt động. Trạng thái hiện tại của đối tượng DinnerParty — các giá trị lưu trong trường — quyết định cách nó tính</figcaption>
</figure>

<h2><span class="hh-en">Kathleen's test drive</span> <span class="hh-vi">Kathleen chạy thử</span></h2>

<figure id="fig-05-011" data-figs="5.11">
  <img src="/figs-vi/ch05/fig-05-011.jpg" alt="Fig. 5.11" />
  <figcaption><strong>Fig. 5.11</strong> Figure from Chapter 5: Encapsulation — Kathleen's test drive<br><strong>Hình 5.11</strong> Hình từ Chương 5: Tính đóng gói — Kathleen chạy thử</figcaption>
</figure>

<Parallel>
<template #en>

This is so cool! Estimating is about to get a whole lot easier.

Rob's one of Kathleen's favorite clients. She did his wedding last year, and now she's planning an important dinner party for him.

Rob (on phone): Hi, Kathleen. How are the arrangements for my dinner party going?

Kathleen: Just great. We were out looking at decorations this morning and I think you'll love the way the party's going to look.

When you start the program, the Fancy Decorations box should already be checked because you set its Checked property to true. Setting the number of people to 10 gives a cost of $575.

</template>
<template #vi>

Tuyệt quá! Ước tính sắp dễ dàng hơn hẳn.

Rob là một trong những khách yêu thích của Kathleen. Năm ngoái cô làm đám cưới cho anh, giờ cô đang lên kế hoạch một bữa tiệc tối quan trọng.

Rob (điện thoại): Chào Kathleen. Tiệc tối của tôi tiến triển thế nào rồi?

Kathleen: Rất tốt ạ. Sáng nay chúng tôi đi xem đồ trang trí và tôi nghĩ anh sẽ thích cách bữa tiệc trông ra sao.

Khi khởi động chương trình, ô Fancy Decorations phải đã được tick sẵn vì bạn đặt Checked = true. Đặt số người là 10 cho ra chi phí 575 đô la.

</template>
</Parallel>

<figure id="fig-05-012" data-figs="5.12">
  <img src="/figs-vi/ch05/fig-05-012.jpg" alt="Fig. 5.12" />
  <figcaption><strong>Fig. 5.12</strong> Figure from Chapter 5: Encapsulation — Kathleen's test drive<br><strong>Hình 5.12</strong> Hình từ Chương 5: Tính đóng gói — Kathleen chạy thử</figcaption>
</figure>

<Parallel>
<template #en>

Rob: That's awesome. Listen, we just got a call from my wife's aunt. She and her husband are going to be visiting for the next couple of weeks. Can you tell me what it does to the estimate to move from 10 to 12 people on the guest list?

Kathleen: Sure! I'll have that for you in just one minute.

We took this screenshot in the United States, so we saw a dollar sign. If you're in the United Kingdom, France, or Japan, you'll see a sign for the pound, euro, or yen because you're using ToString("c") to convert the decimal cost to a currency string.

</template>
<template #vi>

Rob: Tuyệt vời. Nghe này, vừa có điện thoại từ cô của vợ tôi. Cô ấy và chú sẽ đến thăm hai ba tuần nữa. Anh tính giúp tôi xem chuyển từ 10 lên 12 người thì ước tính đổi thế nào không?

Kathleen: Dạ được ạ! Một phút nữa tôi báo anh ngay.

Chúng tôi chụp ảnh màn hình này ở Mỹ nên thấy dấu đô la. Nếu bạn ở Anh, Pháp hay Nhật, bạn sẽ thấy dấu bảng, euro hay yên, vì bạn dùng ToString("c") để đổi chi phí decimal thành chuỗi tiền tệ.

</template>
</Parallel>

<figure id="fig-05-013" data-figs="5.13">
  <img src="/figs-vi/ch05/fig-05-013.jpg" alt="Fig. 5.13" />
  <figcaption><strong>Fig. 5.13</strong> Figure from Chapter 5: Encapsulation — Kathleen's test drive<br><strong>Hình 5.13</strong> Hình từ Chương 5: Tính đóng gói — Kathleen chạy thử</figcaption>
</figure>

<Parallel>
<template #en>

Changing the Number of People value from 10 to 12 and hitting enter shows $665 as the total cost. Hmm, that seems a little low....

Kathleen: OK. It looks like the total cost for the dinner will go from $575 to $665.

Rob: Only $90 difference? That sounds like a great deal! What if we decide to cut the fancy decorations? What's the cost then?

</template>
<template #vi>

Đổi số người từ 10 sang 12 rồi nhấn Enter hiện tổng 665 đô la. Hmm, có vẻ hơi thấp…

Kathleen: Được rồi ạ, tổng chi phí bữa tiệc sẽ từ 575 lên 665 đô la.

Rob: Chỉ hơn 90 đô la thôi à? Nghe hời quá! Nếu mình bỏ trang trí sang trọng thì bao nhiêu?

</template>
</Parallel>

<figure id="fig-05-014" data-figs="5.14">
  <img src="/figs-vi/ch05/fig-05-014.jpg" alt="Fig. 5.14" />
  <figcaption><strong>Fig. 5.14</strong> Figure from Chapter 5: Encapsulation — Kathleen's test drive<br><strong>Hình 5.14</strong> Hình từ Chương 5: Tính đóng gói — Kathleen chạy thử</figcaption>
</figure>

<Parallel>
<template #en>

Kathleen: Um, it looks like…um, $660.

Rob: $660? I thought the decorations were $15 per person. Did you change your pricing or something? If it's only $5 difference, we might as well go with the fancy decorations. I've gotta tell you though, this pricing is confusing.

Kathleen: We just had this new program written to do the estimation for us. But it looks like there might be a problem. Just one second while I add the fancy decorations back to the bill.

</template>
<template #vi>

Kathleen: Ừm, hình như… ừm, 660 đô la.

Rob: 660 đô la à? Tôi tưởng đồ trang trí là 15 đô la một người. Anh đổi bảng giá hay gì sao? Chỉ hơn 5 đô la thì cứ giữ trang trí sang trọng đi. Nhưng tôi phải nói thật, bảng giá này rối rắm quá.

Kathleen: Chúng tôi vừa thuê người viết chương trình mới để ước tính. Nhưng có vẻ nó bị lỗi. Để tôi bật lại trang trí sang trọng vào hóa đơn một chút.

</template>
</Parallel>

<figure id="fig-05-015" data-figs="5.15">
  <img src="/figs-vi/ch05/fig-05-015.jpg" alt="Fig. 5.15" />
  <figcaption><strong>Fig. 5.15</strong> Figure from Chapter 5: Encapsulation — Kathleen's test drive<br><strong>Hình 5.15</strong> Hình từ Chương 5: Tính đóng gói — Kathleen chạy thử</figcaption>
</figure>

<Parallel>
<template #en>

Kathleen: Rob, I think there's been a mistake. It looks like the cost with the fancy decorations just shot up to $770. That does seem to make more sense. But I am beginning not to trust this application. I'm going to send it back for some bug fixes and work up your estimate by hand. Can I get back to you tomorrow?

Rob: I am not paying $770 just to add two people to the party. The price you quoted me before was a lot more reasonable. I'll pay you the $665 you quoted me in the first place, but I just can't go higher than that!

Why do you think the numbers are coming out wrong every time Kathleen makes a change?

</template>
<template #vi>

Kathleen: Rob, em nghĩ có nhầm rồi. Chi phí với trang trí sang trọng vừa nhảy lên 770 đô la. Nghe hợp lý hơn rồi. Nhưng em bắt đầu không tin vào ứng dụng này nữa. Em sẽ gửi lại sửa lỗi và tính tay giúp anh. Em báo lại ngày mai được không?

Rob: Tôi không trả 770 đô la chỉ để thêm hai người. Giá anh báo trước đó hợp lý hơn nhiều. Tôi trả đúng 665 đô la anh báo lần đầu, nhưng không thể cao hơn nữa!

Bạn nghĩ tại sao số tiền cứ ra sai mỗi khi Kathleen thay đổi?

</template>
</Parallel>

<figure id="fig-05-016" data-figs="5.16">
  <img src="/figs-vi/ch05/fig-05-016.jpg" alt="Fig. 5.16" />
  <figcaption><strong>Fig. 5.16</strong> Figure from Chapter 5: Encapsulation — Kathleen's test drive<br><strong>Hình 5.16</strong> Hình từ Chương 5: Tính đóng gói — Kathleen chạy thử</figcaption>
</figure>

<h2><span class="hh-en">Each option should be calculated individually</span> <span class="hh-vi">Mỗi tùy chọn nên được tính riêng</span></h2>

<Parallel>
<template #en>

Even though we made sure to calculate all of the amounts according to what Kathleen said, we didn't think about what would happen when people made changes to just one of the options on the form.

When you launch the program, the form sets the number of people to 5 and Fancy Decorations to true. It leaves Healthy Option unchecked and it calculates the cost of the dinner party as $350. Here's how it comes up with the initial total cost:

</template>
<template #vi>

Dù chúng ta đảm bảo tính đúng mọi khoản theo lời Kathleen, chúng ta đã không nghĩ đến chuyện gì xảy ra khi người ta chỉ đổi một tùy chọn trên biểu mẫu.

Khi khởi động, biểu mẫu đặt số người là 5 và Fancy Decorations = true, bỏ tick Healthy Option, tính chi phí 350 đô la. Đây là cách nó ra tổng ban đầu:

</template>
</Parallel>

<figure id="fig-05-017" data-figs="5.17">
  <img src="/figs-vi/ch05/fig-05-017.jpg" alt="Fig. 5.17" />
  <figcaption><strong>Fig. 5.17</strong> Figure from Chapter 5: Encapsulation — Each option should be calculated individually<br><strong>Hình 5.17</strong> Hình từ Chương 5: Tính đóng gói — Mỗi tùy chọn nên được tính riêng</figcaption>
</figure>

<Parallel>
<template #en>

Don't worry! This one wasn't your fault.

We built a nasty little bug into the code we gave you to show you just how easy it is to have problems with how objects use one another's fields…and just how hard those problems are to spot.

When you change the number of guests, the application should recalculate the total estimate the same way. But it doesn't:

</template>
<template #vi>

Đừng lo! Lỗi này không phải do bạn.

Chúng tôi cố tình cài một lỗi nhỏ xíu vào code đưa cho bạn để cho thấy dễ gặp vấn đề thế nào khi các đối tượng dùng lẫn trường của nhau… và những lỗi đó khó phát hiện ra sao.

Khi đổi số khách, ứng dụng phải tính lại ước tính theo cùng cách. Nhưng nó không làm vậy:

</template>
</Parallel>

<figure id="fig-05-018" data-figs="5.18">
  <img src="/figs-vi/ch05/fig-05-018.jpg" alt="Fig. 5.18" />
  <figcaption><strong>Fig. 5.18</strong> Figure from Chapter 5: Encapsulation — Each option should be calculated individually<br><strong>Hình 5.18</strong> Hình từ Chương 5: Tính đóng gói — Mỗi tùy chọn nên được tính riêng</figcaption>
</figure>

<figure id="fig-05-019" data-figs="5.19">
  <img src="/figs-vi/ch05/fig-05-019.jpg" alt="Fig. 5.19" />
  <figcaption><strong>Fig. 5.19</strong> Figure from Chapter 5: Encapsulation — Each option should be calculated individually<br><strong>Hình 5.19</strong> Hình từ Chương 5: Tính đóng gói — Mỗi tùy chọn nên được tính riêng</figcaption>
</figure>

<h2><span class="hh-en">The Problem Up Close</span> <span class="hh-vi">Nhìn kỹ vấn đề</span></h2>

<Parallel>
<template #en>

Take a look at the method that handles changes to the value in the numericUpDown control. It sets the value from the field to the NumberofPeople variable and then calls the DisplayDinnerPartyCost() method. Then it counts on that method to handle recalculating all the individual new costs.

</template>
<template #vi>

Hãy xem phương thức xử lý thay đổi giá trị trong điều khiển numericUpDown. Nó gán giá trị từ điều khiển vào biến NumberofPeople rồi gọi DisplayDinnerPartyCost(). Rồi nó trông chờ phương thức này tính lại mọi chi phí riêng lẻ.

</template>
</Parallel>

```
private void numericUpDown1_ValueChanged( object sender, EventArgs e) { dinnerParty.NumberOfPeople = (int)numericUpDown1.Value; DisplayDinnerPartyCost(); } This method calls the CalculateCost() method, but not
```

<Parallel>
<template #en>

the CalculateCostofDecorations() method.

So, when you make a change to the value in the NumberofPeople field, this method never gets called:

</template>
<template #vi>

phương thức CalculateCostofDecorations().

Nên khi bạn đổi giá trị trong trường NumberofPeople, phương thức này không bao giờ được gọi:

</template>
</Parallel>

```
public void CalculateCostOfDecorations(bool Fancy) { if (Fancy) { CostOfDecorations = (NumberOfPeople * 15.00M) + 50M; } else { CostOfDecorations = (NumberOfPeople * 7.50M) + 30M; } } This variable is set to $125 from when the form first called it, and since this method doesn't get called again, it doesn't change. That's why the number corrects itself when you turn
```

<Parallel>
<template #en>

Fancy Decorations back on. Clicking the checkbox makes the program run CalculateCostOf Decorations() again.

This isn't the only part of the program that has problems, either. The two checkboxes are inconsistent in how they behave: one calls a method to set the object's state, and the other is passed as an argument to a method. A programmer trying to figure out how this program works will find it totally counterintuitive!

Did you have a bit of trouble figuring out how this exercise works? Don't be hard on yourself if you did. It could be because we asked you to build a program that had these conceptual problems! You'll build a much better, simpler version at the end of this chapter.

Hold on! I assumed Kathleen would always set all three options at once!

</template>
<template #vi>

bật lại Fancy Decorations. Nhấn ô checkbox khiến chương trình chạy lại CalculateCostOfDecorations().

Đây không phải chỗ duy nhất có vấn đề. Hai ô checkbox hành xử không nhất quán: một cái gọi phương thức để đặt trạng thái đối tượng, cái kia lại được truyền làm đối số. Một lập trình viên cố hiểu chương trình này sẽ thấy hoàn toàn phản trực giác!

Bạn có hơi lúng túng khi tìm hiểu bài tập này không? Đừng trách mình nếu vậy. Có thể là vì chúng tôi bắt bạn xây một chương trình vốn có những vấn đề khái niệm ấy! Cuối chương bạn sẽ xây phiên bản tốt hơn, đơn giản hơn nhiều.

Khoan đã! Tôi tưởng Kathleen luôn đặt cả ba tùy chọn một lúc chứ!

</template>
</Parallel>

<figure id="fig-05-020" data-figs="5.20">
  <img src="/figs-vi/ch05/fig-05-020.jpg" alt="Fig. 5.20" />
  <figcaption><strong>Fig. 5.20</strong> Figure from Chapter 5: Encapsulation — The Problem Up Close<br><strong>Hình 5.20</strong> Hình từ Chương 5: Tính đóng gói — Nhìn kỹ vấn đề</figcaption>
</figure>

<h2><span class="hh-en">People won't always use your classes in exactly the way you expect.</span> <span class="hh-vi">Mọi người không lúc nào cũng dùng lớp của bạn đúng cách bạn tưởng.</span></h2>

<Parallel>
<template #en>

Luckily, C# gives you a powerful tool to make sure your program always works correctly-even when people do things you never thought of. It's called encapsulation and it's a really helpful technique for working with objects.

…and sometimes those "people" who are using your classes are you! You might be writing a class today that you'll be using tomorrow.

This line sets the value of NumberofPeople in this instance of DinnerParty to the value in the form.

</template>
<template #vi>

May mắn là C# cho bạn một công cụ mạnh để đảm bảo chương trình luôn chạy đúng — ngay cả khi người ta làm những điều bạn chưa từng nghĩ tới. Đó là tính đóng gói (encapsulation), một kỹ thuật rất hữu ích khi làm việc với đối tượng.

…và đôi khi những "người" dùng lớp của bạn chính là bạn! Hôm nay bạn viết một lớp, ngày mai bạn lại dùng nó.

Dòng này gán giá trị từ biểu mẫu vào NumberofPeople trong instance DinnerParty này.

</template>
</Parallel>

<figure id="fig-05-021" data-figs="5.21">
  <img src="/figs-vi/ch05/fig-05-021.jpg" alt="Fig. 5.21" />
  <figcaption><strong>Fig. 5.21</strong> Figure from Chapter 5: Encapsulation — People won't always use your classes in exactly the way you expect.<br><strong>Hình 5.21</strong> Hình từ Chương 5: Tính đóng gói — Mọi người không lúc nào cũng dùng lớp của bạn đúng cách bạn tưởng.</figcaption>
</figure>

<h2><span class="hh-en">It's easy to accidentally misuse your objects</span> <span class="hh-vi">Rất dễ lỡ dùng sai đối tượng</span></h2>

<Parallel>
<template #en>

Kathleen ran into problems because her form ignored the convenient CalculateCostOfDecorations() method that you set up and instead went directly to the fields in the DinnerParty class. So even though your DinnerParty class worked just fine, the form called it in an unexpected way… and that caused problems.

1 2

</template>
<template #vi>

Kathleen gặp rắc rối vì biểu mẫu bỏ qua phương thức CalculateCostOfDecorations() tiện lợi bạn đã xây, mà truy thẳng vào các trường trong lớp DinnerParty. Nên dù lớp DinnerParty chạy tốt, biểu mẫu gọi nó theo cách bất ngờ… và gây lỗi.

1 2

</template>
</Parallel>

<h2><span class="hh-en">How the DinnerParty class expected to be called</span> <span class="hh-vi">Cách lớp DinnerParty mong được gọi</span></h2>

<Parallel>
<template #en>

The DinnerParty class gave the form a perfectly good method to calculate the total cost of decorations. All it had to do was set the number of people and then call CalculateCostOfDecorations(), and then CalculateCost() will return the correct cost.

</template>
<template #vi>

Lớp DinnerParty đã cung cấp cho biểu mẫu một phương thức rất tốt để tính chi phí trang trí. Chỉ cần đặt số người rồi gọi CalculateCostOfDecorations(), sau đó CalculateCost() sẽ trả về chi phí đúng.

</template>
</Parallel>

<figure id="fig-05-022" data-figs="5.22">
  <img src="/figs-vi/ch05/fig-05-022.jpg" alt="Fig. 5.22" />
  <figcaption><strong>Fig. 5.22</strong> Figure from Chapter 5: Encapsulation — How the DinnerParty class expected to be called<br><strong>Hình 5.22</strong> Hình từ Chương 5: Tính đóng gói — Cách lớp DinnerParty mong được gọi</figcaption>
</figure>

<h2><span class="hh-en">How the DINNERPARTY class was actually called</span> <span class="hh-vi">Cách lớp DINNERPARTY thực sự bị gọi</span></h2>

<Parallel>
<template #en>

The form set the number of people, but just called the CalculateCost() method without first recalculating the cost of the decorations. That threw off the whole calculation, and Kathleen ended up giving Rob the wrong price.

</template>
<template #vi>

Biểu mẫu thì đặt số người, nhưng lại gọi thẳng CalculateCost() mà không tính lại chi phí trang trí trước. Điều đó làm sai lệch toàn bộ phép tính, và Kathleen báo giá nhầm cho Rob.

</template>
</Parallel>

<figure id="fig-05-023" data-figs="5.23">
  <img src="/figs-vi/ch05/fig-05-023.jpg" alt="Fig. 5.23" />
  <figcaption><strong>Fig. 5.23</strong> Figure from Chapter 5: Encapsulation — How the DINNERPARTY class was actually called<br><strong>Hình 5.23</strong> Hình từ Chương 5: Tính đóng gói — Cách lớp DINNERPARTY thực sự bị gọi</figcaption>
</figure>

<h2><span class="hh-en">Encapsulation means keeping some of the data in a class private</span> <span class="hh-vi">Đóng gói nghĩa là giữ một số dữ liệu trong lớp ở mức private</span></h2>

<Parallel>
<template #en>

There's an easy way to avoid this kind of problem: make sure that there's only one way to use your class. Luckily, C# makes it easy to do that by letting you declare some of your fields as private. So far, you've only seen public fields. If you've got an object with a public field, any other object can read or change that field. But if you make it a private field, then that field can only be accessed from inside that object (or by another object of the same class).

Use your laziness to your own benefit-if you leave off the "private" or "public" declaration, then C# will just assume that your field is private.

</template>
<template #vi>

Có cách dễ tránh kiểu lỗi này: đảm bảo chỉ có một cách duy nhất để dùng lớp của bạn. May là C# làm điều đó dễ dàng bằng cách cho phép khai báo một số trường là private. Đến giờ bạn mới thấy trường public. Nếu đối tượng có trường public, mọi đối tượng khác đều đọc hoặc đổi trường đó được. Nhưng nếu đặt private, trường ấy chỉ truy cập được từ bên trong chính đối tượng đó (hoặc từ đối tượng khác cùng lớp).

Tận dụng sự lười biếng: nếu bỏ qua cả "private" lẫn "public", C# mặc định coi trường của bạn là private.

</template>
</Parallel>

```
class DinnerParty { private int numberOfPeople; ... public void SetPartyOptions(int people, bool fancy) { numberOfPeople = people; CalculateCostOfDecorations(fancy); } public int GetNumberOfPeople() { return numberOfPeople; } If you want to make a field private, all you need to do is use the private keyword when you declare it. That tells C# that if you've got an instance of DinnerParty, its numberOfPeople field can only be read and written by that instance-or another instance of DinnerParty. Other objects won't even know it's there. Other objects still need a way to set the number of people for the dinner party. One good way to give them access to it is to add methods to set or get the number of people. That way you can make sure that the CalculateCostOfDecorations() method gets run every time the number of people is changed. That'll take care of that pesky bug. Also, a class's static methods can access the private field in any instance of that class.
```

<Parallel>
<template #en>

By making the field that holds the number of party guests private, we only give the form one way to tell the DinnerParty class how many people are at the party-and we can make sure the cost of decorations is recalculated properly. When you make some data private and then write code to use that data, it's called encapsulation.

</template>
<template #vi>

Bằng cách đặt trường chứa số khách tiệc thành private, ta chỉ cho biểu mẫu một cách duy nhất báo cho DinnerParty biết có bao nhiêu người — và nhờ vậy đảm bảo chi phí trang trí được tính lại đúng. Khi bạn đặt một số dữ liệu thành private rồi viết code dùng dữ liệu đó, đó gọi là đóng gói.

</template>
</Parallel>

<h2><span class="hh-en">en-cap-su-la-ted, adj.</span> <span class="hh-vi">en-cap-su-la-ted, tính từ.</span></h2>

<Parallel>
<template #en>

enclosed by a protective coating or membrane. The divers were fully encapsulated by their submersible, and could only enter and exit through the airlock.

</template>
<template #vi>

được bao bọc bởi một lớp vỏ hay màng bảo vệ. Thợ lặn được bao kín hoàn toàn trong tàu ngầm, chỉ ra vào qua cửa khí áp.

</template>
</Parallel>

<h2><span class="hh-en">Use encapsulation to control access to your class's methods and fields</span> <span class="hh-vi">Dùng đóng gói để kiểm soát truy cập vào phương thức và trường của lớp</span></h2>

<Parallel>
<template #en>

When you make all of your fields and methods public, any other class can access them. Everything your class does and knows about becomes an open book for every other class in your program…and you just saw how that can cause your program to behave in ways you never expected. Encapsulation lets you control what you share and what you keep private inside your class. Let's see how this works:

1 Super-spy Herb Jones is defending life, liberty, and the pursuit of happiness as an undercover agent in the USSR. His ciaAgent object is an instance of the SecretAgent class. nt e ciaAg

- Agent Jones has a plan to help him evade the enemy KGB agents. He added an AgentGreeting() method that takes a password as its parameter. If he doesn't get the right password, he'll only reveal his alias, Dash Martin. 2
- Seems like a foolproof way to protect the agent's identity, right? As long as the agent object that calls it doesn't have the right password, the agent's name is safe. 3

</template>
<template #vi>

Khi bạn đặt mọi trường và phương thức thành public, bất kỳ lớp nào cũng truy cập được. Mọi thứ lớp bạn làm và biết đều mở như sách ngang cho mọi lớp khác trong chương trình… và bạn vừa thấy điều đó có thể khiến chương trình hành xử bất ngờ thế nào. Đóng gói cho phép bạn kiểm soát cái chia sẻ và cái giữ riêng trong lớp. Xem cách nó hoạt động:

1 Siêu điệp viên Herb Jones bảo vệ tự do, độc lập và quyền mưu cầu hạnh phúc với tư cách đặc vụ ngầm ở Liên Xô. Đối tượng ciaAgent là instance của lớp SecretAgent.

- Đặc vụ Jones có kế hoạch né các đặc vụ KGB. Anh thêm phương thức AgentGreeting() nhận mật khẩu làm tham số. Nếu không đúng mật khẩu, anh chỉ tiết lộ bí danh Dash Martin. 2
- Có vẻ cách bảo vệ danh tính đặc vụ chắc chắn vô lỗi, đúng không? Chỉ cần đối tượng gọi không có đúng mật khẩu, tên thật của anh vẫn an toàn. 3

</template>
</Parallel>

<h2><span class="hh-en">SecretAgent</span> <span class="hh-vi">SecretAgent</span></h2>

<Parallel>
<template #en>

Alias RealName Password AgentGreeting()

</template>
<template #vi>

Alias RealName Password AgentGreeting()

</template>
</Parallel>

<h2><span class="hh-en">EnemyAgent</span> <span class="hh-vi">EnemyAgent</span></h2>

<Parallel>
<template #en>

Borscht Vodka ContactComrades() OverthrowCapitalists()

RealName: "Herb Jones"

Alias: "Dash Martin"

Password: "the crow flies at midnight"

</template>
<template #vi>

Borscht Vodka ContactComrades() OverthrowCapitalists()

RealName: "Herb Jones"

Alias: "Dash Martin"

Password: "the crow flies at midnight"

</template>
</Parallel>

<figure id="fig-05-024" data-figs="5.24">
  <img src="/figs-vi/ch05/fig-05-024.jpg" alt="Fig. 5.24" />
  <figcaption><strong>Fig. 5.24</strong> Figure from Chapter 5: Encapsulation — EnemyAgent<br><strong>Hình 5.24</strong> Hình từ Chương 5: Tính đóng gói — EnemyAgent</figcaption>
</figure>

<h2><span class="hh-en">But is the RealName field REALLY protected?</span> <span class="hh-vi">Nhưng trường RealName có THẬT SỰ được bảo vệ không?</span></h2>

<Parallel>
<template #en>

So as long as the KGB doesn't know any CIA agent passwords, the CIA's real names are safe. Right? But what about the field declaration for the realName field:

</template>
<template #vi>

Vậy miễn KGB không biết mật khẩu của điệp viên CIA nào, tên thật của CIA vẫn an toàn. Đúng không? Nhưng còn khai báo trường realName thì sao:

</template>
</Parallel>

<figure id="fig-05-025" data-figs="5.25">
  <img src="/figs-vi/ch05/fig-05-025.jpg" alt="Fig. 5.25" />
  <figcaption><strong>Fig. 5.25</strong> Figure from Chapter 5: Encapsulation — But is the RealName field REALLY protected?<br><strong>Hình 5.25</strong> Hình từ Chương 5: Tính đóng gói — Nhưng trường RealName có THẬT SỰ được bảo vệ không?</figcaption>
</figure>

<h2><span class="hh-en">Private fields and methods can only be accessed from inside the class</span> <span class="hh-vi">Trường và phương thức private chỉ truy cập được từ bên trong lớp</span></h2>

<Parallel>
<template #en>

There's only one way that an object can get at the data stored inside another object's private fields: by using the public fields and methods that return the data. But while KGB and MI5 agents need to use the AgentGreeting() method, friendly spies can see everything-any class can see private fields in other instances of the same class. this is pretty much the only Now that the fields are private, way the mi5Agent can get the

</template>
<template #vi>

Chỉ có một cách đối tượng lấy được dữ liệu trong trường private của đối tượng khác: dùng các trường hay phương thức public trả dữ liệu đó. Nhưng trong khi đặc vụ KGB và MI5 cần dùng AgentGreeting(), thì điệp viên "nhà mình" thấy được hết — bất kỳ lớp nào cũng thấy trường private trên các instance khác cùng lớp. Đây gần như là cách duy nhất mi5Agent lấy được

Giờ các trường đã private, tên thật của instance ciaAgent.

</template>
</Parallel>

<figure id="fig-05-026" data-figs="5.26">
  <img src="/figs-vi/ch05/fig-05-026.jpg" alt="Fig. 5.26" />
  <figcaption><strong>Fig. 5.26</strong> Figure from Chapter 5: Encapsulation — Private fields and methods can only be accessed from inside the class<br><strong>Hình 5.26</strong> Hình từ Chương 5: Tính đóng gói — Trường và phương thức private chỉ truy cập được từ bên trong lớp</figcaption>
</figure>

<Parallel>
<template #en>

Q: OK, so I need to access private data through public methods. What happens if the class with the private field doesn't give me a way to get at that data, but my object needs to use it?

A: Then you can't access the data from outside the object. When you're writing a class, you should always make sure that you give other objects some way to get at the data they need. Private fields are a very important part of encapsulation, but they're only part of the story. Writing a class with good encapsulation means giving a sensible, easy-to-use way for other objects to get the data they need, without giving them access to hijack data your class depends on.

Q: Why would I ever want a field in an object that another object can't read or write?

</template>
<template #vi>

Hỏi: Được rồi, vậy mình cần truy cập dữ liệu private qua phương thức public. Điều gì xảy ra nếu lớp có trường private không cung cấp cách lấy dữ liệu, mà đối tượng của mình lại cần dùng?

Đ: Khi đó bạn không truy cập được từ bên ngoài đối tượng. Khi viết lớp, bạn luôn nên đảm bảo cung cấp cách nào đó cho đối tượng khác lấy dữ liệu họ cần. Trường private là phần rất quan trọng của đóng gói, nhưng mới chỉ là một nửa câu chuyện. Viết lớp đóng gói tốt nghĩa là cung cấp cách hợp lý, dễ dùng để đối tượng khác lấy dữ liệu cần, mà không cho họ quyền chiếm quyền dữ liệu lớp bạn phụ thuộc.

Hỏi: Sao mình lại muốn một trường trong đối tượng mà đối tượng khác không đọc ghi được?

</template>
</Parallel>

<Parallel>
<template #en>

A: Sometimes a class needs to keep track of information that is necessary for it to operate, but that no other object really needs to see. Here's an example. When computers generate random numbers, they use special values called seeds. You don't need to know how they work, but every instance of ciaAgent's real name.

Random actually contains an array of several dozen numbers that it uses to make sure that Next() always gives you a random number. If you create an instance of Random, you won't be able to see that array. That's because you don't need it-but if you had access to it, you might be able to put values in it that would cause it to give nonrandom values. So the seeds have been completely encapsulated from you.

</template>
<template #vi>

Đ: Đôi khi lớp cần theo dõi thông tin cần cho hoạt động của chính nó, nhưng không đối tượng nào khác thật sự cần thấy. Ví dụ: khi máy tính sinh số ngẫu nhiên, họ dùng giá trị đặc biệt gọi là seed. Bạn không cần biết nó hoạt động ra sao, nhưng mỗi instance của Random thực ra chứa một mảng vài chục số để đảm bảo Next() luôn cho số ngẫu nhiên. Nếu tạo instance Random, bạn không thấy được mảng đó. Vì bạn không cần nó — nhưng nếu có quyền truy cập, bạn có thể đưa giá trị vào làm nó sinh ra số không còn ngẫu nhiên. Nên seed được đóng gói hoàn toàn khỏi bạn.

</template>
</Parallel>

<Parallel>
<template #en>

Q: Hey, I just noticed that all of the event handlers I've been using have the private keyword. Why are they private?

A: Because C# forms are set up so that only the controls on the forms can trigger event handlers. When you put the private keyword in front of any method, then that method can only be used from inside your class. When the IDE adds an event handler method to your program, it declares it as private so other forms or objects can't get to it. But there's no rule that says that an event handler must be private. In fact, you can check this out for yourself-double-click on a button, then change its event handler declaration to public. The code will still compile and run.

The only way that one object can get to data stored in a private field inside another object of a different type is by using public methods that return the data.

Here's a class with some private fields. Circle the statements using an instance of the object called mySuperChef.

</template>
<template #vi>

Hỏi: Này, mình vừa để ý mọi trình xử lý sự kiện mình dùng đều có từ private. Sao chúng lại private?

Đ: Vì biểu mẫu C# được thiết lập sao cho chỉ điều khiển trên biểu mẫu mới kích hoạt được trình xử lý. Khi đặt private trước phương thức, phương thức chỉ dùng được bên trong lớp. Khi IDE thêm trình xử lý sự kiện, nó khai báo private để biểu mẫu hay đối tượng khác không truy cập được. Nhưng không có luật nào bắt trình xử lý phải private. Thậm chí bạn tự kiểm chứng được: nhấp đúp nút rồi đổi khai báo sang public. Code vẫn biên dịch và chạy.

Cách duy nhất để đối tượng lấy dữ liệu trong trường private của đối tượng khác kiểu là dùng phương thức public trả dữ liệu đó.

Đây là lớp có vài trường private. Khoanh tròn các lệnh dùng instance tên mySuperChef.

</template>
</Parallel>

<figure id="fig-05-027" data-figs="5.27">
  <img src="/figs-vi/ch05/fig-05-027.jpg" alt="Fig. 5.27" />
  <figcaption><strong>Fig. 5.27</strong> Figure from Chapter 5: Encapsulation — Private fields and methods can only be accessed from inside the class<br><strong>Hình 5.27</strong> Hình từ Chương 5: Tính đóng gói — Trường và phương thức private chỉ truy cập được từ bên trong lớp</figcaption>
</figure>

```
below that won't compile if they're run from outside the class class SuperChef { public string cookieRecipe; private string secretIngredient; private const int loyalCustomerOrderAmount = 60; public int Temperature; private string ingredientSupplier; public string GetRecipe (int orderAmount) { if (orderAmount >= loyalCustomerOrderAmount) { return cookieRecipe + " " + secretIngredient; } else { return cookieRecipe; } } } 1. string ovenTemp = mySuperChef.Temperature; 2. string supplier = mySuperChef.ingredientSupplier; 3. int loyalCustomerOrderAmount = 54; 4. mySuperChef.secretIngredient = "cardamom"; 5. mySuperChef.cookieRecipe = "get 3 eggs, 2 1/2 cup flour, 1 tsp salt, 1 tsp vanilla and 1.5 cups sugar and mix them together. Bake for 10 minutes at 375. Yum!"; 6. string recipe = mySuperChef.GetRecipe(56); 7. After running all of the lines that will compile above, what's the value of recipe?
```

<figure id="fig-05-028" data-figs="5.28">
  <img src="/figs-vi/ch05/fig-05-028.jpg" alt="Fig. 5.28" />
  <figcaption><strong>Fig. 5.28</strong> Figure from Chapter 5: Encapsulation — Private fields and methods can only be accessed from inside the class<br><strong>Hình 5.28</strong> Hình từ Chương 5: Tính đóng gói — Trường và phương thức private chỉ truy cập được từ bên trong lớp</figcaption>
</figure>

<figure id="fig-05-029" data-figs="5.29">
  <img src="/figs-vi/ch05/fig-05-029.jpg" alt="Fig. 5.29" />
  <figcaption><strong>Fig. 5.29</strong> Figure from Chapter 5: Encapsulation — Private fields and methods can only be accessed from inside the class<br><strong>Hình 5.29</strong> Hình từ Chương 5: Tính đóng gói — Trường và phương thức private chỉ truy cập được từ bên trong lớp</figcaption>
</figure>

<h2><span class="hh-en">Encapsulation makes your classes…</span> <span class="hh-vi">Đóng gói làm cho lớp của bạn…</span></h2>

<Parallel>
<template #en>

- ≥ ≥ Easy to use

You already know that classes use fields to keep track of their state. And a lot of them use methods to keep those fields up to date-methods that no other class will ever call. It's pretty common to have a class that has fields, methods, and properties that will never be called by any other class. If you make those members private, then they won't pop up in the IntelliSense window later when you need to use that class.

</template>
<template #vi>

- ≥ ≥ Dễ dùng

Bạn đã biết lớp dùng trường để theo dõi trạng thái. Nhiều lớp dùng phương thức để giữ các trường ấy cập nhật — những phương thức không lớp nào khác bao giờ gọi. Rất phổ biến việc một lớp có trường, phương thức và thuộc tính không bao giờ được lớp khác gọi. Nếu đặt các thành viên đó là private, chúng sẽ không hiện trong cửa sổ IntelliSense lúc bạn dùng lớp về sau.

</template>
</Parallel>

<h2><span class="hh-en">≥ ≥ Easy to maintain</span> <span class="hh-vi">≥ ≥ Dễ bảo trì</span></h2>

<Parallel>
<template #en>

Remember that bug in Kathleen's program? It happened because the form accessed a field directly rather than using a method to set it. If that field had been private, you would have avoided that bug.

</template>
<template #vi>

Nhớ lỗi trong chương trình của Kathleen không? Nó xảy ra vì biểu mẫu truy thẳng vào một trường thay vì dùng phương thức để đặt. Nếu trường đó là private, bạn đã tránh được lỗi ấy.

</template>
</Parallel>

<h2><span class="hh-en">≥ ≥ Flexible</span> <span class="hh-vi">≥ ≥ Linh hoạt</span></h2>

<Parallel>
<template #en>

A lot of times, you'll want to go back and add features to a program you wrote a while ago. If your classes are well encapsulated, then you'll know exactly how to use them later on.

</template>
<template #vi>

Nhiều lúc bạn muốn quay lại thêm tính năng cho chương trình viết từ lâu. Nếu các lớp đóng gói tốt, bạn sẽ biết chính xác cách dùng chúng về sau.

</template>
</Parallel>

<figure id="fig-05-030" data-figs="5.30">
  <img src="/figs-vi/ch05/fig-05-030.jpg" alt="Fig. 5.30" />
  <figcaption><strong>Fig. 5.30</strong> Figure from Chapter 5: Encapsulation — ≥ ≥ Flexible<br><strong>Hình 5.30</strong> Hình từ Chương 5: Tính đóng gói — ≥ ≥ Linh hoạt</figcaption>
</figure>

<Parallel>
<template #en>

How could building a poorly encapsulated class now make your programs harder to modify later?

Encapsulation means having one class hide information from another. It helps you prevent bugs in your programs.

</template>
<template #vi>

Xây một lớp đóng gói kém ngay bây giờ có thể làm chương trình khó sửa hơn về sau thế nào?

Đóng gói nghĩa là một lớp giấu thông tin khỏi lớp khác. Nó giúp bạn ngăn lỗi trong chương trình.

</template>
</Parallel>

<h2><span class="hh-en">Mike's navigator program could use better encapsulation Geocaching is a sport where people</span> <span class="hh-vi">Chương trình dẫn đường của Mike cần đóng gói tốt hơn Geocaching là môn thể thao mà người chơi</span></h2>

<Parallel>
<template #en>

Remember Mike's street navigation program from Chapter 3? Mike joined a geocaching group, and he thinks his navigator will give him an edge. But it's been a while since he's worked on it, and now he's run into a little trouble. Mike's navigator program has a Route class that stores a single route between two points. But he's running into all sorts of bugs because he can't seem to figure out how it's supposed to be used! Here's what happened when Mike tried to go back to his navigator and modify the code:

- ≥ ≥ Mike set the StartPoint property to the GPS coordinates of his home and the EndPoint property to the coordinates of his office, and checked the Length property. It said the length was 15.3. When he called the GetRouteLength() method, it returned 0.

</template>
<template #vi>

Nhớ chương trình dẫn đường của Mike ở Chương 3 không? Mike tham gia một nhóm geocaching và nghĩ trình dẫn đường của mình sẽ giúp anh có lợi thế. Nhưng đã lâu anh không đụng vào, giờ gặp chút rắc rối. Chương trình có lớp Route lưu một lộ trình giữa hai điểm. Nhưng anh gặp đủ loại lỗi vì không tài nào hiểu nó được dùng ra sao! Đây là chuyện xảy ra khi Mike quay lại sửa code:

- ≥ ≥ Mike đặt StartPoint là tọa độ GPS nhà và EndPoint là tọa độ văn phòng, rồi kiểm tra Length. Nó báo 15,3. Nhưng khi gọi GetRouteLength() lại trả về 0.

</template>
</Parallel>

<Parallel>
<template #en>

- ≥ ≥ He uses the SetStartPoint() property to set the start point to the coordinates of his home and the SetEndPoint() property to set the end point to his office. The GetRouteLength() method returned 9.51, and the Length property contained 5.91.

use their GPS navigators to hide and seek containers that can be hidden anywhere in the world. Mike is really into GPS stuff, so you can see why he likes it so much.

</template>
<template #vi>

- ≥ ≥ Anh dùng SetStartPoint() để đặt điểm đầu là nhà, SetEndPoint() để đặt điểm cuối là văn phòng. GetRouteLength() trả về 9,51, còn Length là 5,91.

...dùng GPS để giấu và tìm các hộp có thể giấu bất kỳ đâu trên thế giới. Mike mê đồ GPS nên bạn hiểu vì sao anh thích môn này.

</template>
</Parallel>

<figure id="fig-05-031" data-figs="5.31">
  <img src="/figs-vi/ch05/fig-05-031.jpg" alt="Fig. 5.31" />
  <figcaption><strong>Fig. 5.31</strong> Figure from Chapter 5: Encapsulation — Mike's navigator program could use better encapsulation Geocaching is a sport where people<br><strong>Hình 5.31</strong> Hình từ Chương 5: Tính đóng gói — Chương trình dẫn đường của Mike cần đóng gói tốt hơn Geocaching là môn thể thao mà người chơi</figcaption>
</figure>

<Parallel>
<template #en>

- ≥ ≥ When he tried using the StartPoint property to set the starting point and the SetEndPoint() method to set the ending point, GetRouteLength() always returned 0 and the Length property always contained 0.
- ≥ ≥ When he tried using the SetStartPoint() method to set the starting point and the EndPoint property to set the ending point, the Length property contained 0, and the GetRouteLength() method caused the program to crash with an error that said something about not being able to divide by zero.

</template>
<template #vi>

- ≥ ≥ Khi dùng StartPoint để đặt điểm đầu và SetEndPoint() để đặt điểm cuối, GetRouteLength() luôn trả 0 và Length luôn là 0.
- ≥ ≥ Khi dùng SetStartPoint() đặt điểm đầu và EndPoint đặt điểm cuối, Length là 0, còn GetRouteLength() làm chương trình sập với lỗi đại loại không thể chia cho 0.

</template>
</Parallel>

<figure id="fig-05-032" data-figs="5.32">
  <img src="/figs-vi/ch05/fig-05-032.jpg" alt="Fig. 5.32" />
  <figcaption><strong>Fig. 5.32</strong> Figure from Chapter 5: Encapsulation — Mike's navigator program could use better encapsulation Geocaching is a sport where people<br><strong>Hình 5.32</strong> Hình từ Chương 5: Tính đóng gói — Chương trình dẫn đường của Mike cần đóng gói tốt hơn Geocaching là môn thể thao mà người chơi</figcaption>
</figure>

<h2><span class="hh-en">Route</span> <span class="hh-vi">Route</span></h2>

<Parallel>
<template #en>

StartPoint EndPoint Length GetRouteLength()

GetStartPoint()

GetEndPoint()

SetStartPoint()

SetEndPoint()

ChangeStartPoint()

ChangeEndPoint()

There are lots of ways to solve this problem, all potentially correct! Write down the one you think is best.

Here's the Route object from Mike's navigator program. Which properties or methods would you make private in order to make it easier to use?

</template>
<template #vi>

StartPoint EndPoint Length GetRouteLength()

GetStartPoint()

GetEndPoint()

SetStartPoint()

SetEndPoint()

ChangeStartPoint()

ChangeEndPoint()

Có nhiều cách giải quyết, đều có thể đúng! Hãy ghi lại cách bạn nghĩ là tốt nhất.

Đây là đối tượng Route trong chương trình của Mike. Bạn sẽ đặt thuộc tính hay phương thức nào thành private để dễ dùng hơn?

</template>
</Parallel>

<figure id="fig-05-033" data-figs="5.33">
  <img src="/figs-vi/ch05/fig-05-033.jpg" alt="Fig. 5.33" />
  <figcaption><strong>Fig. 5.33</strong> Figure from Chapter 5: Encapsulation — Route<br><strong>Hình 5.33</strong> Hình từ Chương 5: Tính đóng gói — Route</figcaption>
</figure>

<h2><span class="hh-en">Think of an object as a black box</span> <span class="hh-vi">Hãy nghĩ đối tượng như một hộp đen</span></h2>

<Parallel>
<template #en>

Sometimes you'll hear a programmer refer to an object as a "black box," and that's a pretty good way of thinking about them. When you call an object's methods, you don't really care how that method works-at least, not right now. All you care about is that it takes the inputs you gave it and does the right thing.

When you come back to code that you haven't looked at in a long time, it's easy to forget how you intended it to be used. That's where encapsulation can make your life a lot easier!

</template>
<template #vi>

Đôi khi bạn nghe lập trình viên gọi đối tượng là "hộp đen" (black box) — cách nghĩ đó khá đúng. Khi gọi phương thức của đối tượng, bạn thực sự chẳng quan tâm bên trong nó hoạt động thế nào — ít nhất là lúc này. Bạn chỉ quan tâm nó nhận đầu vào bạn đưa và làm đúng việc.

Khi quay lại đoạn code lâu ngày không đụng, rất dễ quên ý định sử dụng ban đầu. Đó là lúc đóng gói giúp cuộc sống của bạn dễ dàng hơn nhiều!

</template>
</Parallel>

<figure id="fig-05-034" data-figs="5.34">
  <img src="/figs-vi/ch05/fig-05-034.jpg" alt="Fig. 5.34" />
  <figcaption><strong>Fig. 5.34</strong> Figure from Chapter 5: Encapsulation — Think of an object as a black box<br><strong>Hình 5.34</strong> Hình từ Chương 5: Tính đóng gói — Hãy nghĩ đối tượng như một hộp đen</figcaption>
</figure>

<figure id="fig-05-035" data-figs="5.35">
  <img src="/figs-vi/ch05/fig-05-035.jpg" alt="Fig. 5.35" />
  <figcaption><strong>Fig. 5.35</strong> Figure from Chapter 5: Encapsulation — Think of an object as a black box<br><strong>Hình 5.35</strong> Hình từ Chương 5: Tính đóng gói — Hãy nghĩ đối tượng như một hộp đen</figcaption>
</figure>

<figure id="fig-05-036" data-figs="5.36">
  <img src="/figs-vi/ch05/fig-05-036.jpg" alt="Fig. 5.36" />
  <figcaption><strong>Fig. 5.36</strong> Figure from Chapter 5: Encapsulation — Think of an object as a black box<br><strong>Hình 5.36</strong> Hình từ Chương 5: Tính đóng gói — Hãy nghĩ đối tượng như một hộp đen</figcaption>
</figure>

<h2><span class="hh-en">Exactly! The difference is that the wellencapsulated one is built in a way that prevents bugs and is easier to use.</span> <span class="hh-vi">Chính xác! Điểm khác là lớp đóng gói tốt được xây sao cho ngừa lỗi và dễ dùng hơn.</span></h2>

<Parallel>
<template #en>

It's easy to take a well-encapsulated class and turn it into a poorly encapsulated class: do a search-and-replace to change every occurrence of private to public.

And that's a funny thing about the private keyword: you can generally take any program and do that search-and-replace, and it will still compile and work in exactly the same way. That's one reason that encapsulation is difficult for some programmers to understand.

Until now, everything you've learned has been about making programs do things-perform certain behaviors. Encapsulation is a little different. It doesn't change the way your program behaves. It's more about the "chess game" side of programming: by hiding certain information in your classes when you design and build them, you set up a strategy for how they'll interact later. The better the strategy, the more flexible and maintainable your programs will be, and the more bugs you'll avoid.

And just like chess, there are an almost unlimited number of possible encapsulation strategies!

</template>
<template #vi>

Rất dễ biến một lớp đóng gói tốt thành đóng gói kém: tìm-and-thay đổi mọi private thành public.

Và điều thú vị về từ khóa private: nhìn chung bạn làm phép tìm-thay đó với bất kỳ chương trình nào, nó vẫn biên dịch và chạy y hệt. Đó là một lý do đóng gói khó hiểu với vài lập trình viên.

Đến nay mọi thứ bạn học đều là làm chương trình thực hiện hành động. Đóng gói thì khác một chút: nó không đổi cách chương trình hành xử. Nó thiên về mặt "chơi cờ" của lập trình: bằng cách giấu một số thông tin trong lớp lúc thiết kế và xây dựng, bạn đặt ra chiến lược cho cách chúng tương tác về sau. Chiến lược càng tốt, chương trình càng linh hoạt, dễ bảo trì và tránh được càng nhiều lỗi.

Và cũng như cờ, số chiến lược đóng gói khả dĩ gần như vô hạn!

</template>
</Parallel>

<figure id="fig-05-037" data-figs="5.37">
  <img src="/figs-vi/ch05/fig-05-037.jpg" alt="Fig. 5.37" />
  <figcaption><strong>Fig. 5.37</strong> Figure from Chapter 5: Encapsulation — Exactly! The difference is that the wellencapsulated one is built in a way that prevents bugs and is easier...<br><strong>Hình 5.37</strong> Hình từ Chương 5: Tính đóng gói — Chính xác! Điểm khác là lớp đóng gói tốt được xây sao cho ngừa lỗi và dễ dùng hơn.</figcaption>
</figure>

<h2><span class="hh-en">A few ideas for encapsulating classes</span> <span class="hh-vi">Vài ý tưởng đóng gói lớp</span></h2>

<Parallel>
<template #en>

- ±Think about ways the fields can be misused.

What can go wrong if they're not set properly?

- ±Is everything in your class public?

If your class has nothing but public fields and methods, you probably need to spend a little more time thinking about encapsulation.

- ±What fields require some processing or calculation to happen when they're set?

Those are prime candidates for encapsulation. If someone writes a method later that changes the value in any one of them, it could cause problems for the work your program is trying to do.

</template>
<template #vi>

- ±Nghĩ xem các trường có thể bị dùng sai thế nào.

Điều gì xảy ra nếu chúng không được đặt đúng?

- ±Mọi thứ trong lớp của bạn đều public à?

Nếu lớp chỉ có trường và phương thức public, có lẽ bạn cần dành thêm chút thời gian nghĩ về đóng gói.

- ±Trường nào cần xử lý hay tính toán khi được gán?

Đó là ứng viên hàng đầu cho đóng gói. Nếu sau này ai viết phương thức đổi giá trị một trong các trường ấy, nó có thể gây rối cho công việc chương trình đang làm.

</template>
</Parallel>

<figure id="fig-05-038" data-figs="5.38">
  <img src="/figs-vi/ch05/fig-05-038.jpg" alt="Fig. 5.38" />
  <figcaption><strong>Fig. 5.38</strong> Figure from Chapter 5: Encapsulation — A few ideas for encapsulating classes<br><strong>Hình 5.38</strong> Hình từ Chương 5: Tính đóng gói — Vài ý tưởng đóng gói lớp</figcaption>
</figure>

<Parallel>
<template #en>

- ±Only make fields and methods public if you need to.

If you don't have a reason to declare something public, don't. You could make things really messy for yourself by making all of the fields in your program public-but don't just go making everything private, either. Spending a little time up front thinking about which fields really need to be public and which don't can save you a lot of time later.

</template>
<template #vi>

- ±Chỉ đặt trường và phương thức thành public khi cần.

Nếu không có lý do để khai báo public, đừng. Bạn có thể tự làm rối mình bằng cách đặt mọi trường public — nhưng cũng đừng vì thế mà đặt tất cả thành private. Dành chút thời gian đầu tư xem trường nào thật sự cần public, trường nào không, sẽ tiết kiệm cho bạn nhiều thời gian về sau.

</template>
</Parallel>

<h2><span class="hh-en">Encapsulation keeps your data pristine</span> <span class="hh-vi">Đóng gói giữ dữ liệu của bạn nguyên vẹn</span></h2>

<Parallel>
<template #en>

Sometimes the value in a field changes as your program does what it's supposed to do. If you don't explicitly tell your program to reset the value, you can do your calculations using the old one. When this is the case, you want to have your program execute some statements any time a field is changed-like having Kathleen's program recalculate the cost every time you change the number of people. We can avoid the problem by encapsulating the data using private fields. We'll provide a method to get the value of the field, and another method to set the field and do all the necessary calculations.

</template>
<template #vi>

Đôi khi giá trị trong một trường thay đổi trong lúc chương trình chạy. Nếu bạn không bảo chương trình đặt lại giá trị, bạn có thể tính với giá trị cũ. Trong trường hợp đó, bạn muốn chương trình chạy một số lệnh mỗi khi trường thay đổi — như cho Kathleen tính lại chi phí mỗi lần đổi số người. Ta tránh được vấn đề bằng cách đóng gói dữ liệu qua trường private. Ta cung cấp một phương thức lấy giá trị và một phương thức khác để đặt trường cùng thực hiện mọi phép tính cần thiết.

</template>
</Parallel>

<h2><span class="hh-en">A quick example of encapsulation</span> <span class="hh-vi">Một ví dụ nhanh về đóng gói</span></h2>

<Parallel>
<template #en>

A Farmer class uses a field to store the number of cows, and multiplies it by a number to figure out how many bags of cattle feed are needed to feed the cows:

</template>
<template #vi>

Lớp Farmer dùng một trường lưu số bò, rồi nhân với một số để ra số bao thức ăn cần để nuôi bò:

</template>
</Parallel>

<figure id="fig-05-039" data-figs="5.39">
  <img src="/figs-vi/ch05/fig-05-039.jpg" alt="Fig. 5.39" />
  <figcaption><strong>Fig. 5.39</strong> Figure from Chapter 5: Encapsulation — A quick example of encapsulation<br><strong>Hình 5.39</strong> Hình từ Chương 5: Tính đóng gói — Một ví dụ nhanh về đóng gói</figcaption>
</figure>

<Parallel>
<template #en>

We used camelCase for the private fields and PascalCase for the public ones. PascalCase means capitalizing the first letter in every word in the variable name. camelCase is similar to PascalCase, except that the first letter is lowercase. That makes the uppercase letters look like "humps" of a camel.

Your code is easier to read when you use consistent case when choosing names for fields, properties, variables, and methods This is a convention that a lot of programmers follow.

We'd better make this field private so nobody can change it without also changing bagsOfFeed-if they get out of sync, that'll create bugs!

When you create a form to let a user enter the number of cows into a numeric field, you need to be able to change the value in the numberOfCows field. To do that, you can create a method that returns the value of the field to the form object:

These accomplish the same thing!

</template>
<template #vi>

Chúng tôi dùng camelCase cho trường private và PascalCase cho thành viên public. PascalCase là viết hoa chữ cái đầu mỗi từ trong tên biến. camelCase giống PascalCase, nhưng chữ cái đầu tiên viết thường — làm các chữ hoa trông như "cái bướu" của lạc đà.

Code dễ đọc hơn khi bạn dùng nhất quán cách viết hoa/thường cho tên trường, thuộc tính, biến và phương thức. Đây là quy ước nhiều lập trình viên theo.

Tốt hơn nên đặt trường này private để không ai đổi nó mà không đổi luôn bagsOfFeed — nếu lệch nhau sẽ sinh lỗi!

Khi tạo biểu mẫu cho người dùng nhập số bò vào ô số, bạn cần đổi được giá trị của trường numberOfCows. Để làm vậy, tạo phương thức trả giá trị của trường cho đối tượng biểu mẫu:

Hai cách này làm cùng một việc!

</template>
</Parallel>

<figure id="fig-05-040" data-figs="5.40">
  <img src="/figs-vi/ch05/fig-05-040.jpg" alt="Fig. 5.40" />
  <figcaption><strong>Fig. 5.40</strong> Figure from Chapter 5: Encapsulation — A quick example of encapsulation<br><strong>Hình 5.40</strong> Hình từ Chương 5: Tính đóng gói — Một ví dụ nhanh về đóng gói</figcaption>
</figure>

<h2><span class="hh-en">Properties make encapsulation easier</span> <span class="hh-vi">Thuộc tính làm đóng gói dễ hơn</span></h2>

```
private int numberOfCows; public int NumberOfCows { get { return numberOfCows; } set { numberOfCows = value; BagsOfFeed = numberOfCows * FeedMultiplier; } } You can use properties, which are methods that look just like fields to other objects. A property can be used to get or set a backing field, which is just a name for a field set by a property. We'll rename the private field to numberOfCows (notice the lowercase "n"). This will become the backing field for the NumberOfCows property. You'll often use properties by combining them with a normal field declaration. Here's the declaration for NumberOfCows. This is a get accessor. It's a method that's run any time the NumberOfCows property is read. It has a return value that matches the type of the variable-in this case it returns the value of the private numberOfCows property. This is a set accessor that's called every time the NumberOfCows property is set. Even though the method doesn't look like it has any parameters, it actually has one called value that contains whatever value the field was set to. private void button1_Click(object sender, EventArgs e) { Farmer myFarmer = new Farmer(); myFarmer.NumberOfCows = 10; int howManyBags = myFarmer.BagsOfFeed; myFarmer.NumberOfCows = 20; howManyBags = myFarmer.BagsOfFeed; } You use get and set accessors exactly like fields. Here's code for a button that sets the number of cows and then gets the bags of feed: When this line sets NumberOfCows to 10, the set accessor sets the private numberOfCows field and then updates the public BagsOfFeed field. Even though the code treats NumberOfCows like a field, it runs the set accessor, passing it 20. And when it queries the BagsOfFeed field it runs the get accessor, which returns 20*30=600. Since the NumberOfCows set accessor updated BagsOfFeed, now you can get its value.
```

<h2><span class="hh-en">Build an application to test the Farmer class</span> <span class="hh-vi">Xây ứng dụng thử lớp Farmer</span></h2>

<Parallel>
<template #en>

Create a new Windows Forms application that we can use to test the Farmer class and see properties in action. The Console.WriteLine() method will write the results to the Output Window in the IDE.

</template>
<template #vi>

Tạo ứng dụng Windows Forms mới để thử lớp Farmer và xem thuộc tính hoạt động ra sao. Console.WriteLine() sẽ ghi kết quả ra cửa sổ Output trong IDE.

</template>
</Parallel>

```
Add the Farmer class to your project: class Farmer { public int BagsOfFeed; public const int FeedMultiplier = 30; private int numberOfCows; public int NumberOfCows { // (add the get and set accessors from the // previous page) } }
```

<Parallel>
<template #en>

- Build this form: 2

Name this button "calculate"-it uses the public Farmer data to write a line to the output.

</template>
<template #vi>

- Xây biểu mẫu này: 2

Đặt tên nút "calculate" — nó dùng dữ liệu public của Farmer để ghi một dòng ra output.

</template>
</Parallel>

<figure id="fig-05-041" data-figs="5.41">
  <img src="/figs-vi/ch05/fig-05-041.jpg" alt="Fig. 5.41" />
  <figcaption><strong>Fig. 5.41</strong> Figure from Chapter 5: Encapsulation — Build an application to test the Farmer class<br><strong>Hình 5.41</strong> Hình từ Chương 5: Tính đóng gói — Xây ứng dụng thử lớp Farmer</figcaption>
</figure>

<figure id="fig-05-042" data-figs="5.42">
  <img src="/figs-vi/ch05/fig-05-042.jpg" alt="Fig. 5.42" />
  <figcaption><strong>Fig. 5.42</strong> Figure from Chapter 5: Encapsulation — Build an application to test the Farmer class<br><strong>Hình 5.42</strong> Hình từ Chương 5: Tính đóng gói — Xây ứng dụng thử lớp Farmer</figcaption>
</figure>

<figure id="fig-05-043" data-figs="5.43">
  <img src="/figs-vi/ch05/fig-05-043.jpg" alt="Fig. 5.43" />
  <figcaption><strong>Fig. 5.43</strong> Figure from Chapter 5: Encapsulation — Build an application to test the Farmer class<br><strong>Hình 5.43</strong> Hình từ Chương 5: Tính đóng gói — Xây ứng dụng thử lớp Farmer</figcaption>
</figure>

<Parallel>
<template #en>

Console output is displayed in the Output window.

When a Windows Forms application uses the Console.WriteLine() method to write output, the ouptut is displayed in the Output window in the IDE. WinForms apps don't typically use console output, but we will use it extensively as a learning tool.

Set the NumericUpDown control's Value to 15, its Minimum to 5, and its Maximum to 300.

Here's the code for the form. It uses Console.WriteLine() to send its output to the Output window (which you can bring up by selecting "Output" from the Debug→Windows menu). You can pass several parameters to WriteLine()-the first one is the string to write. If you include "{0}" inside the string, then WriteLine() replaces it with the first parameter. It replaces "{1}" with the second parameter, "{2}" with the third, etc.

</template>
<template #vi>

Kết quả console hiện trong cửa sổ Output.

Khi ứng dụng Windows Forms dùng Console.WriteLine(), kết quả hiện trong cửa sổ Output của IDE. Ứng dụng WinForms thường không dùng console output, nhưng ta sẽ dùng nhiều làm công cụ học tập.

Đặt Value của NumericUpDown là 15, Minimum 5, Maximum 300.

Đây là code của biểu mẫu. Nó dùng Console.WriteLine() gửi kết quả ra cửa sổ Output (mở bằng Debug→Windows→Output). Bạn truyền nhiều tham số cho WriteLine() — tham số đầu là chuỗi cần ghi. Nếu có "{0}" trong chuỗi, WriteLine() thay bằng tham số đầu; "{1}" bằng tham số hai, "{2}" bằng tham số ba, v.v.

</template>
</Parallel>

```
public partial class Form1 : Form { Farmer farmer; public Form1() { InitializeComponent(); farmer = new Farmer() { NumberOfCows = 15 }; } private void numericUpDown1_ValueChanged(object sender, EventArgs e) { farmer.NumberOfCows = (int)numericUpDown1.Value; } private void calculate_Click(object sender, EventArgs e) { Console.WriteLine("I need {0} bags of feed for {1} cows", farmer.BagsOfFeed, farmer.NumberOfCows); } } WriteLine() replaces "{0}" with the value in the first parameter, and "{1}" with the second parameter. Use the Console.WriteLine() method to send a line of text to the IDE's Output window.
```

<Parallel>
<template #en>

Don't forget that controls need to be "hooked up" to their event handlers! Double-click on Button and NumericUpDown in the designer to make the IDE create their event handler method stubs.

</template>
<template #vi>

Đừng quên điều khiển phải được "nối" với trình xử lý sự kiện! Nhấp đúp Button và NumericUpDown trong designer để IDE tạo method stub cho chúng.

</template>
</Parallel>

<h2><span class="hh-en">Use automatic properties to finish the class</span> <span class="hh-vi">Dùng thuộc tính tự động để hoàn thiện lớp</span></h2>

<Parallel>
<template #en>

It looks like the Cow Calculator works really well. Give it a shot-run it and click the button. Then change the number of cows to 30 and click it again. Do the same for 5 cows and then 20 cows. Here's what your Output window should look like:

But there's a problem with the class. Add a button to the form that executes this statement:

</template>
<template #vi>

Cow Calculator dường như chạy rất tốt. Thử ngay — chạy và nhấn nút. Rồi đổi số bò thành 30 nhấn lại, tương tự với 5 và 20. Cửa sổ Output của bạn nên trông như thế này:

Nhưng lớp này có vấn đề. Thêm nút vào biểu mẫu chạy lệnh sau:

</template>
</Parallel>

<figure id="fig-05-044" data-figs="5.44">
  <img src="/figs-vi/ch05/fig-05-044.jpg" alt="Fig. 5.44" />
  <figcaption><strong>Fig. 5.44</strong> Figure from Chapter 5: Encapsulation — Use automatic properties to finish the class<br><strong>Hình 5.44</strong> Hình từ Chương 5: Tính đóng gói — Dùng thuộc tính tự động để hoàn thiện lớp</figcaption>
</figure>

```
farmer.BagsOfFeed = 5;
```

<Parallel>
<template #en>

Now run your program again. It works fine until you press the new button. But press that button and then press the Calculate button again. Now your ouput tells you that you need 5 bags of feed-no matter how many cows you have! As soon as you change the NumericUpDown, the Calculate button should work again.

</template>
<template #vi>

Giờ chạy lại. Mọi thứ ổn cho tới khi bạn nhấn nút mới. Nhấn nút đó rồi nhấn Calculate lại: output bảo bạn cần 5 bao thức ăn — bất kể có bao nhiêu bò! Vừa đổi NumericUpDown, nút Calculate lại chạy đúng.

</template>
</Parallel>

<h2><span class="hh-en">Fully encapsulate the Farmer class</span> <span class="hh-vi">Đóng gói hoàn toàn lớp Farmer</span></h2>

<Parallel>
<template #en>

The problem is that your class isn't fully encapsulated. You used properties to encapsulate NumberOfCows, but BagsOfFeed is still public. This is a common problem. In fact, it's so common that C# has a way of automatically fixing it. Just change the public BagsOfFeed field to an automatic property. And the IDE makes it really easy for you to add automatic properties. Here's how: The prop-tab-tab code snippet

</template>
<template #vi>

Vấn đề là lớp chưa được đóng gói hoàn toàn. Bạn dùng thuộc tính để đóng gói NumberOfCows, nhưng BagsOfFeed vẫn public. Lỗi này rất phổ biến. Đến mức C# có cách tự sửa: chỉ cần đổi trường public BagsOfFeed thành thuộc tính tự động. IDE làm điều đó rất dễ. Cách làm: đoạn mẫu prop-tab-tab.

</template>
</Parallel>

<Parallel>
<template #en>

Can you see how this could lead you to accidentally add a really irritating bug in your program?

</template>
<template #vi>

Bạn có thấy cách này dễ dẫn tới lỗi cực kỳ khó chịu không?

</template>
</Parallel>

<figure id="fig-05-045" data-figs="5.45">
  <img src="/figs-vi/ch05/fig-05-045.jpg" alt="Fig. 5.45" />
  <figcaption><strong>Fig. 5.45</strong> Figure from Chapter 5: Encapsulation — Fully encapsulate the Farmer class<br><strong>Hình 5.45</strong> Hình từ Chương 5: Tính đóng gói — Đóng gói hoàn toàn lớp Farmer</figcaption>
</figure>

<figure id="fig-05-046" data-figs="5.46">
  <img src="/figs-vi/ch05/fig-05-046.jpg" alt="Fig. 5.46" />
  <figcaption><strong>Fig. 5.46</strong> Figure from Chapter 5: Encapsulation — Fully encapsulate the Farmer class<br><strong>Hình 5.46</strong> Hình từ Chương 5: Tính đóng gói — Đóng gói hoàn toàn lớp Farmer</figcaption>
</figure>

<Parallel>
<template #en>

Remove the BagsOfFeed field from the Farmer class. Put your cursor where the field used to be, and then type prop and press the Tab key twice. The IDE will add this line to your code:

</template>
<template #vi>

Xóa trường BagsOfFeed khỏi lớp Farmer. Đặt con trỏ vào chỗ từng có trường, gõ prop rồi nhấn Tab hai lần. IDE thêm dòng này:

</template>
</Parallel>

```
public int MyProperty { get; set; }
```

<Parallel>
<template #en>

- Press the Tab key-the cursor jumps to MyProperty. Change its name to BagsOfFeed: public int BagsOfFeed { get; set; } 2

Now you've got a property instead of a field. When C# sees this, it works exactly the same as if you had used a backing field (like the private numberOfCows behind the public NumberOfCows property).

</template>
<template #vi>

- Nhấn Tab — con trỏ nhảy tới MyProperty. Đổi thành BagsOfFeed: public int BagsOfFeed { get; set; } 2

Giờ bạn có thuộc tính thay vì trường. Khi C# thấy thế, nó hoạt động y hệt như dùng một trường nền (backing field), như private numberOfCows đứng sau public NumberOfCows.

</template>
</Parallel>

<figure id="fig-05-047" data-figs="5.47">
  <img src="/figs-vi/ch05/fig-05-047.jpg" alt="Fig. 5.47" />
  <figcaption><strong>Fig. 5.47</strong> Figure from Chapter 5: Encapsulation — Fully encapsulate the Farmer class<br><strong>Hình 5.47</strong> Hình từ Chương 5: Tính đóng gói — Đóng gói hoàn toàn lớp Farmer</figcaption>
</figure>

<Parallel>
<template #en>

That hasn't fixed our problem yet. But there's an easy fix-just make it a read-only property:

Try to rebuild your code-you'll get an error on the line in the button that sets BagsOfFeed telling you that the set accessor is inaccessible. You can't modify BagsOfFeed from outside the Farmer class-you'll need to remove that line in order to get your code to compile, so remove the button and its event handler from the form. Now your Farmer class is better encapsulated!

</template>
<template #vi>

Nhưng thế vẫn chưa sửa được lỗi. Cách sửa dễ: biến nó thành thuộc tính chỉ đọc:

Thử build lại — bạn gặp lỗi ở dòng nút gán BagsOfFeed báo set accessor không truy cập được. Không sửa được BagsOfFeed từ ngoài lớp Farmer — bạn phải bỏ dòng đó để code biên dịch, nên hãy xóa nút cùng trình xử lý khỏi biểu mẫu. Giờ lớp Farmer đóng gói tốt hơn rồi!

</template>
</Parallel>

<figure id="fig-05-048" data-figs="5.48">
  <img src="/figs-vi/ch05/fig-05-048.jpg" alt="Fig. 5.48" />
  <figcaption><strong>Fig. 5.48</strong> Figure from Chapter 5: Encapsulation — Fully encapsulate the Farmer class<br><strong>Hình 5.48</strong> Hình từ Chương 5: Tính đóng gói — Đóng gói hoàn toàn lớp Farmer</figcaption>
</figure>

<h2><span class="hh-en">What if we want to change the feed multiplier?</span> <span class="hh-vi">Điều gì nếu muốn đổi hệ số thức ăn?</span></h2>

<Parallel>
<template #en>

We built the Cow Calculator to use a const for the feed multiplier. But what if we want to use the same Farmer class in different programs that need different feed multipliers? You've seen how poor encapsulation can cause problems when you make fields in one class too accessible to other classes. That's why you should only make fields and methods public if you need to. Since the Cow Calculator never updates FeedMultiplier, there's no need to allow any other class to set it. So let's change it to a read-only property that uses a backing field.

</template>
<template #vi>

Chúng ta xây Cow Calculator dùng const cho hệ số thức ăn. Nhưng nếu muốn dùng cùng lớp Farmer ở chương trình khác cần hệ số khác thì sao? Bạn đã thấy đóng gói kém gây lỗi khi trường trong một lớp quá dễ bị lớp khác truy cập. Đó là lý do chỉ nên public khi cần. Vì Cow Calculator không bao giờ cập nhật FeedMultiplier, không cần cho lớp khác đặt nó. Nên đổi thành thuộc tính chỉ đọc dùng backing field.

</template>
</Parallel>

<Parallel>
<template #en>

Remove this line from your Farmer class:

</template>
<template #vi>

Xóa dòng này khỏi lớp Farmer:

</template>
</Parallel>

```
public const int FeedMultiplier = 30;
```

<Parallel>
<template #en>

Use prop-tab-tab to add a read-only property. But instead of adding an automatic property, use a backing field:

</template>
<template #vi>

Dùng prop-tab-tab để thêm thuộc tính chỉ đọc. Nhưng thay vì thuộc tính tự động, dùng backing field:

</template>
</Parallel>

```
private int feedMultiplier; public int FeedMultiplier { get { return feedMultiplier; } }
```

<figure id="fig-05-049" data-figs="5.49">
  <img src="/figs-vi/ch05/fig-05-049.jpg" alt="Fig. 5.49" />
  <figcaption><strong>Fig. 5.49</strong> Figure from Chapter 5: Encapsulation — What if we want to change the feed multiplier?<br><strong>Hình 5.49</strong> Hình từ Chương 5: Tính đóng gói — Điều gì nếu muốn đổi hệ số thức ăn?</figcaption>
</figure>

<Parallel>
<template #en>

This property acts just like an int field, except instead of storing a value it just returns the backing field, feedMultiplier. And since there's no set accessor, it's read-only. It has a public get, which means any other class can read the value of FeedMultiplier. But since its set is private, that makes it read-only- it can only be set by an instance of Farmer.

Since we changed FeedMultiplier from a public const to a private int field, we changed its name, so it starts with a lowercase "f." That's a pretty standard naming convention you'll see throughout the book.

Go ahead and make that change to your code. Then run it. Uh oh-something's wrong! BagsOfFeed always returns 0 bags.

Wait, that makes sense. FeedMultiplier never got initialized. It starts out with the default value of zero and never changes. When it's multiplied by the number of cows, it still gives you zero. So add an object initializer:

</template>
<template #vi>

Thuộc tính này hành xử như một trường int, nhưng thay vì lưu giá trị nó trả về backing field feedMultiplier. Vì không có set accessor, nó chỉ đọc. Nó có get public, nên lớp khác đọc được FeedMultiplier. Nhưng set là private, nên chỉ instance Farmer mới đặt được.

Vì đổi FeedMultiplier từ public const sang trường int private, ta đổi tên nó bắt đầu bằng "f" thường — quy ước đặt tên rất phổ biến bạn sẽ thấy xuyên suốt sách.

Cứ làm thay đổi đó rồi chạy. Úi ôi — có gì sai! BagsOfFeed luôn trả 0 bao.

Khoan, cũng hợp lý thôi. FeedMultiplier chưa bao giờ được khởi tạo. Nó mang giá trị mặc định 0 và không đổi. Nhân với số bò vẫn ra 0. Nên thêm object initializer:

</template>
</Parallel>

```
public Form1() { InitializeComponent(); farmer = new Farmer() { NumberOfCows = 15, feedMultiplier = 30 };
```

<Parallel>
<template #en>

Uh oh-the program won't compile! You should get this error:

You can only initialize public fields and properties inside an object initializer. So how can you make sure your object gets initialized properly if some of the fields that need to be initialized are private?

Check the Error List window for helpful warnings from the IDE about things like forgetting to initialize a variable before using it.

</template>
<template #vi>

Úi ôi — chương trình không biên dịch! Bạn sẽ gặp lỗi này:

Chỉ Initializes được trường và thuộc tính public trong object initializer. Vậy làm sao đảm bảo đối tượng khởi tạo đúng nếu một số trường cần khởi tạo lại là private?

Kiểm tra cửa sổ Error List để xem IDE cảnh báo hữu ích như quên khởi tạo biến trước khi dùng.

</template>
</Parallel>

<figure id="fig-05-050" data-figs="5.50">
  <img src="/figs-vi/ch05/fig-05-050.jpg" alt="Fig. 5.50" />
  <figcaption><strong>Fig. 5.50</strong> Figure from Chapter 5: Encapsulation — What if we want to change the feed multiplier?<br><strong>Hình 5.50</strong> Hình từ Chương 5: Tính đóng gói — Điều gì nếu muốn đổi hệ số thức ăn?</figcaption>
</figure>

<h2><span class="hh-en">Use a constructor to initialize private fields</span> <span class="hh-vi">Dùng hàm khởi tạo để khởi tạo trường private</span></h2>

<Parallel>
<template #en>

If you need to initialize your object, but some of the fields that need to be initialized are private, then an object initializer just won't do. Luckily, there's a special method that you can add to any class called a constructor. If a class has a constructor, then that constructor is the very first thing that gets executed when the class is created with the new statement. You can pass parameters to the constructor to give it values that need to be initialized. But the constructor does not have a return value, because you don't actually call it directly. You pass its parameters to the new statement. And you already know that new returns the object-so there's no way for a constructor to return anything.

</template>
<template #vi>

Nếu cần khởi tạo đối tượng nhưng một số trường cần khởi tạo là private, object initializer không dùng được. May là có một phương thức đặc biệt thêm được vào bất kỳ lớp nào gọi là hàm khởi tạo (constructor). Nếu lớp có hàm khởi tạo, hàm đó là thứ đầu tiên chạy khi lớp được tạo bằng lệnh new. Bạn truyền tham số cho hàm khởi tạo để cấp giá trị cần khởi tạo. Nhưng hàm khởi tạo không có giá trị trả về, vì bạn không gọi trực tiếp nó — bạn truyền tham số vào lệnh new. Và bạn đã biết new trả về đối tượng, nên hàm khởi tạo chẳng thể trả về gì cả.

</template>
</Parallel>

<h2><span class="hh-en">Add a constructor to your Farmer class.</span> <span class="hh-vi">Thêm hàm khởi tạo vào lớp Farmer.</span></h2>

<Parallel>
<template #en>

This constructor only has two lines, but there's a lot going on here. So let's take it step by step. We already know that we need the number of cows and a feed multiplier for the class, so we'll add them as parameters to the constructor. Since we changed feedMultiplier from a const to an int, now we need an initial value for it. So let's make sure it gets passed into the constructor. We'll use the constructor to set the number of cows, too.

</template>
<template #vi>

Hàm khởi tạo này chỉ hai dòng, nhưng có nhiều thứ đang diễn ra. Cùng đi từng bước. Ta đã biết lớp cần số bò và hệ số thức ăn, nên thêm cả hai làm tham số. Vì đổi feedMultiplier từ const sang int, giờ cần giá trị ban đầu cho nó. Nên đảm bảo nó được truyền vào hàm khởi tạo. Ta cũng dùng hàm khởi tạo để đặt số bò.

</template>
</Parallel>

<figure id="fig-05-051" data-figs="5.51">
  <img src="/figs-vi/ch05/fig-05-051.jpg" alt="Fig. 5.51" />
  <figcaption><strong>Fig. 5.51</strong> Figure from Chapter 5: Encapsulation — Add a constructor to your Farmer class.<br><strong>Hình 5.51</strong> Hình từ Chương 5: Tính đóng gói — Thêm hàm khởi tạo vào lớp Farmer.</figcaption>
</figure>

<h2><span class="hh-en">Now change the form so that it uses the constructor.</span> <span class="hh-vi">Giờ đổi biểu mẫu để dùng hàm khởi tạo.</span></h2>

<Parallel>
<template #en>

The only thing you need to do now is change the form so that the new statement that creates the Farmer object uses the constructor instead of an object initializer. Once you replace the new statement, both errors will go away, and your code will work! public Form1() { InitializeComponent(); farmer = new Farmer(15, 30);

You already know that the form is an object. Well, it's got a constructor too! That's what this method is-notice how it's named Form1 (like the class) and it doesn't have a return value.

Here's where the new statement calls the constructor. It looks just like any other new statement, except that it has parameters that it passes into the constructor method. When you type it in, watch for the IntelliSense pop up-it looks just like any other method.

All you have to do to add a constructor to a class is add a method that has the same name as the class and no return value.

}

</template>
<template #vi>

Việc duy nhất còn lại là đổi biểu mẫu để lệnh new tạo đối tượng Farmer dùng hàm khởi tạo thay vì object initializer. Thay lệnh new xong, cả hai lỗi biến mất và code chạy được! public Form1() { InitializeComponent(); farmer = new Farmer(15, 30);

Bạn đã biết biểu mẫu là một đối tượng. Vậy nó cũng có hàm khởi tạo! Chính là phương thức này — chú ý tên Form1 (giống lớp) và không có giá trị trả về.

Đây là chỗ lệnh new gọi hàm khởi tạo. Trông như mọi lệnh new khác, chỉ khác là có tham số truyền vào. Khi gõ, để ý IntelliSense bật lên — trông như phương thức thường.

Để thêm hàm khởi tạo vào lớp, chỉ cần thêm phương thức cùng tên lớp và không có kiểu trả về.

}

</template>
</Parallel>

<figure id="fig-05-052" data-figs="5.52">
  <img src="/figs-vi/ch05/fig-05-052.jpg" alt="Fig. 5.52" />
  <figcaption><strong>Fig. 5.52</strong> Figure from Chapter 5: Encapsulation — Now change the form so that it uses the constructor.<br><strong>Hình 5.52</strong> Hình từ Chương 5: Tính đóng gói — Giờ đổi biểu mẫu để dùng hàm khởi tạo.</figcaption>
</figure>

<figure id="fig-05-053" data-figs="5.53">
  <img src="/figs-vi/ch05/fig-05-053.jpg" alt="Fig. 5.53" />
  <figcaption><strong>Fig. 5.53</strong> Figure from Chapter 5: Encapsulation — Now change the form so that it uses the constructor.<br><strong>Hình 5.53</strong> Hình từ Chương 5: Tính đóng gói — Giờ đổi biểu mẫu để dùng hàm khởi tạo.</figcaption>
</figure>

<h2><span class="hh-en">Constructors Way Up Close</span> <span class="hh-vi">Nhìn kỹ hàm khởi tạo</span></h2>

<Parallel>
<template #en>

Constructors don't return anything, so there's no return type.

Let's take a closer look at the Farmer constructor so we can get a good sense of what's really going on.

This constructor has two parameters, which work just like ordinary parameters. The first one gives the number of cows, and the second one is the feed multiplier.

</template>
<template #vi>

Hàm khởi tạo không trả về gì, nên không có kiểu trả về.

Cùng nhìn kỹ hàm khởi tạo Farmer để hiểu rõ hơn.

Hàm khởi tạo có hai tham số, hoạt động như tham số thường. Tham số đầu cho số bò, tham số hai là hệ số thức ăn.

</template>
</Parallel>

<h2><span class="hh-en">public Farmer(int numberOfCows, int feedMultiplier) {</span> <span class="hh-vi">public Farmer(int numberOfCows, int feedMultiplier) {</span></h2>

<h2><span class="hh-en">this.feedMultiplier = feedMultiplier;</span> <span class="hh-vi">this.feedMultiplier = feedMultiplier;</span></h2>

<h2><span class="hh-en">NumberOfCows = numberOfCows;</span> <span class="hh-vi">NumberOfCows = numberOfCows;</span></h2>

<Parallel>
<template #en>

- } We need a way to differentiate the field called feedMultiplier from the parameter with the same name. That's where the "this" keyword comes in really handy.
- We need to set the feed multiplier first, because the second statement calls the NumberOfCows set accessor, which needs feedMultiplier to have a value in order to set BagsOfFeed.

Since "this" is always a reference to the current object, this.feedMultiplier refers to the field. If you leave "this" off, then feedMultiplier refers to the parameter. So the first line in the constructor sets the private feedMultiplier field equal to the second parameter of the constructor.

</template>
<template #vi>

- } Ta cần cách phân biệt trường feedMultiplier với tham số cùng tên. Đó là lúc từ khóa "this" phát huy tác dụng.
- Ta cần đặt hệ số thức ăn trước, vì lệnh thứ hai gọi set accessor của NumberOfCows, cần feedMultiplier có giá trị để đặt BagsOfFeed.

Vì "this" luôn là tham chiếu tới đối tượng hiện tại, this.feedMultiplier chỉ tới trường. Bỏ "this" thì feedMultiplier chỉ tới tham số. Nên dòng đầu hàm khởi tạo gán trường private feedMultiplier bằng tham số thứ hai.

</template>
</Parallel>

<h2><span class="hh-en">Q: Is it possible to have a constructor without any parameters?</span> <span class="hh-vi">Hỏi: Có thể có hàm khởi tạo không tham số không?</span></h2>

<Parallel>
<template #en>

A: Yes. It's actually very common for a class to have a constructor without a parameter. In fact, you've already seen an example of it-your form's constructor. Look inside a newly added Windows form and find its constructor's declaration:

</template>
<template #vi>

Đ: Đúng. Thực ra lớp có hàm khởi tạo không tham số rất phổ biến. Thậm chí bạn đã thấy một ví dụ — hàm khởi tạo của biểu mẫu. Mở một Windows Form mới tìm khai báo hàm khởi tạo:

</template>
</Parallel>

```
public Form1() { InitializeComponent(); }
```

<Parallel>
<template #en>

That's the constructor for your form object. It doesn't take any parameters, but it does have to do a lot. Take a minute and open up Form1.Designer.cs. Find the InitializeComponent() method by clicking on the plus sign next to "Windows Form Designer generated code."

That method initializes all of the controls on the form and sets all of their properties. If you drag a new control onto your form in the IDE's form designer and set some of its properties in the Properties window, you'll see those changes reflected inside the InitializeComponent() method.

The InitializeComponent() method is called inside the form's constructor so that the controls all get initialized as soon as the form object is created. (Remember, every form that gets displayed is just another object that happens to use methods that the .NET Framework provides in the System.Windows.Forms namespace to display windows, buttons, and other controls.)

</template>
<template #vi>

Đó là hàm khởi tạo của đối tượng biểu mẫu. Nó không tham số nhưng phải làm khá nhiều. Dành chút mở Form1.Designer.cs. Tìm InitializeComponent() bằng cách nhấp dấu cộng cạnh "Windows Form Designer generated code."

Phương thức này khởi tạo mọi điều khiển trên biểu mẫu và đặt thuộc tính cho chúng. Nếu kéo điều khiển mới vào trong designer và đặt thuộc tính trong Properties, bạn thấy thay đổi phản ánh trong InitializeComponent().

InitializeComponent() được gọi trong hàm khởi tạo biểu mẫu để điều khiển được khởi tạo ngay khi đối tượng biểu mẫu ra đời. (Nhớ rằng mỗi biểu mẫu hiện ra chỉ là một đối tượng dùng phương thức .NET Framework trong System.Windows.Forms để vẽ cửa sổ, nút bấm và điều khiển khác.)

</template>
</Parallel>

<figure id="fig-05-054" data-figs="5.54">
  <img src="/figs-vi/ch05/fig-05-054.jpg" alt="Fig. 5.54" />
  <figcaption><strong>Fig. 5.54</strong> Figure from Chapter 5: Encapsulation — Q: Is it possible to have a constructor without any parameters?<br><strong>Hình 5.54</strong> Hình từ Chương 5: Tính đóng gói — Hỏi: Có thể có hàm khởi tạo không tham số không?</figcaption>
</figure>

<h2><span class="hh-en">When a method's parameter has the same name as a field, then it masks the field.</span> <span class="hh-vi">Khi tham số của phương thức trùng tên với một trường, nó che lấp trường đó.</span></h2>

<Parallel>
<template #en>

The constructor's feedMultiplier parameter masks the backing field behind the FeedMultiplier property because they have the same name, so the parameter takes precedence inside the body of the constructor. If you wanted to use the backing field inside the constructor, you'd use the this keyword: feedMultiplier refers to the parameter, and this.feedMultiplier refers to the private field.

- Q: Why would I need complicated logic in a get or set accessor? Isn't it just a way of creating a field?

A: Because sometimes you know that every time you set a field, you'll have to do some calculation or perform some action. Think about Kathleen's problem-she ran into trouble because the form didn't run the method to recalculate the cost of the decorations after setting the number of people in the DinnerParty class. If we replaced the field with a set accessor, then we could make sure that the set accessor recalculates the cost of the decorations. (In fact, you're about to do exactly that in just a couple of pages!)

</template>
<template #vi>

Tham số feedMultiplier của hàm khởi tạo che lấp backing field sau thuộc tính FeedMultiplier vì cùng tên, nên tham số được ưu tiên trong thân hàm khởi tạo. Nếu muốn dùng backing field bên trong hàm khởi tạo, dùng this: feedMultiplier là tham số, this.feedMultiplier là trường private.

- Hỏi: Sao cần logic phức tạp trong get hay set accessor? Chẳng phải nó chỉ là cách tạo trường thôi sao?

Đ: Vì đôi khi bạn biết mỗi lần gán một trường sẽ phải tính toán hay thực hiện hành động gì đó. Nhớ vấn đề của Kathleen — cô gặp rắc rối vì biểu mẫu không chạy phương thức tính lại chi phí trang trí sau khi đặt số người trong DinnerParty. Nếu thay trường bằng set accessor, ta đảm bảo accessor tính lại chi phí trang trí. (Thực ra vài trang nữa bạn sẽ làm đúng thế!)

</template>
</Parallel>

<Parallel>
<template #en>

Q: Wait a minute-so what's the difference between a method and a get or set accessor?

A: There is none! Get and set accessors are a special kind of method-one that looks just like a field to other objects, and is called whenever that "field" is set. Get accessors always return a value that's the same type as the field, and set accessors always take exactly one parameter called value whose type is the same as the field. Oh, and by the way, you can just say "property" instead of "get and set accessor."

- Q: So you can have ANY kind of statement in a property?

A: Absolutely. Anything you can do in a method, you can do in a property. They can call other methods, access other fields, even create objects and instances. But they only get called when a property gets accessed, so it doesn't make sense to have any statements in them that don't have to do with getting or setting the property.

</template>
<template #vi>

Hỏi: Khoan đã — vậy khác gì giữa phương thức và get/set accessor?

Đ: Chẳng khác gì cả! Get và set accessor là dạng phương thức đặc biệt — trông như một trường với đối tượng khác, và được gọi khi "trường" đó được gán. Get accessor luôn trả về giá trị cùng kiểu trường, set accessor luôn nhận đúng một tham số tên value cùng kiểu trường. Nhân tiện, bạn cứ gọi "thuộc tính" (property) thay cho "get/set accessor" cũng được.

- Hỏi: Vậy có được bất kỳ lệnh nào trong property không?

Đ: Hoàn toàn được. Mọi thứ làm được trong phương thức đều làm được trong property: gọi phương thức khác, truy cập trường khác, thậm chí tạo đối tượng và instance. Nhưng chúng chỉ chạy khi property được truy cập, nên không nên có lệnh chẳng liên quan đến việc lấy/gán property.

</template>
</Parallel>

<Parallel>
<template #en>

Q: If a set accessor always takes a parameter called value, why doesn't its declaration have parentheses with the "int value" parameter in them, like you'd have with any other method that takes a parameter called value?

A: Because C# was built to keep you from having to type in extra information that the compiler doesn't need. The parameter gets declared without you having to explicitly type it in, which doesn't sound like much when you're only typing one or two-but when you have to type a few hundred, it can be a real time saver (not to mention a bug preventer).

Every set accessor always has exactly one parameter called value, and the type of that parameter always matches the type of the property. C# has all the information it needs about the type and parameter as soon as you type set {. So there's no need for you to type any more, and the C# compiler isn't going to make you type more than you have to.

</template>
<template #vi>

Hỏi: Nếu set accessor luôn nhận tham số tên value, sao khai báo không có dấu ngoặc với "int value" như phương thức khác?

Đ: Vì C# được thiết kế để bạn khỏi gõ thông tin thừa mà trình biên dịch không cần. Tham số được khai báo tự động, nghe thì chẳng đáng gì khi chỉ gõ một hai cái — nhưng khi phải gõ vài trăm thì tiết kiệm thời gian đáng kể (chứ chưa kể ngừa lỗi).

Mọi set accessor luôn có đúng một tham số value, kiểu luôn khớp kiểu property. C# đã có đủ thông tin ngay khi bạn gõ set {. Nên không cần gõ thêm, và trình biên dịch cũng không bắt bạn gõ thừa.

</template>
</Parallel>

<Parallel>
<template #en>

- Q:Wait a sec-is that why I don't add a return value to my constructor?

A: Exactly! Your constructor doesn't have a return value because every constructor is always void. It would be redundant to make you type void at the beginning of each constructor, so you don't have to.

- Q: Can I have a get without a set or a set without a get?

A: Yes! When you have a get accessor but no set, you create a read-only property. For example, the SecretAgent class might have public read-only field with a backing field for the name:

Here's something useful: the first line of a method that contains the access modifier, return value, name, and parameters is called the method's signature. Properties have signatures, too.

</template>
<template #vi>

- Hỏi: Khoan — đó là lý do mình không thêm giá trị trả về cho hàm khởi tạo phải không?

Đ: Chính xác! Hàm khởi tạo không có giá trị trả về vì mọi hàm khởi tạo vốn là void. Bắt bạn gõ void ở đầu mỗi hàm khởi tạo là thừa, nên không cần.

- Hỏi: Có thể có get không set, hoặc set không get không?

Đ: Có! Chỉ có get mà không set tạo thuộc tính chỉ đọc. Ví dụ SecretAgent có thể có thuộc tính chỉ đọc công khai với backing field cho tên:

Một điều hữu ích: dòng đầu phương thức chứa công cụ sửa truy cập, giá trị trả về, tên và tham số gọi là chữ ký phương thức. Property cũng có chữ ký.

</template>
</Parallel>

```
string name = "Dash Martin"; public string RealName { get { return name; } }
```

<Parallel>
<template #en>

And if you create a property with a set accessor but no get, then your backing field can only be written, not read. The SecretAgent class could use that for a Password property that other spies could write to, but not see:

</template>
<template #vi>

Còn nếu tạo property có set mà không get, backing field chỉ ghi được, không đọc được. SecretAgent có thể dùng cho thuộc tính Password để điệp viên khác ghi vào nhưng không xem được:

</template>
</Parallel>

```
public string Password { set { if (value == secretCode) { name = "Herb Jones"; } }
```

<Parallel>
<template #en>

Both of those techniques can come in really handy when you're doing encapsulation.

Q:I've been using objects for a while, but I haven't written a constructor. Does that mean some classes don't need one?

A: No, it just means that C# automatically makes a zero-parameter constructor if there's none defined. If you define a constructor, then it doesn't do that. That's a valuable tool for encapsulation, because it means that you have the option-but not the requirement-to force anyone instantiating your class to use your constructor.

Properties (get and set accessors) are just another kind of C# method that's only run when the property value is read or written.

</template>
<template #vi>

Cả hai kỹ thuật này rất hữu ích khi đóng gói.

Hỏi: Mình dùng đối tượng một lúc rồi, nhưng chưa viết hàm khởi tạo. Có nghĩa là vài lớp không cần hàm khởi tạo à?

Đ: Không, chỉ là C# tự tạo hàm khởi tạo không tham số nếu bạn không định nghĩa. Nếu bạn định nghĩa hàm khởi tạo, C# không tự làm nữa. Đó là công cụ giá trị cho đóng gói, vì bạn có quyền — chứ không bị bắt — buộc ai khởi tạo lớp phải đi qua hàm khởi tạo của bạn.

Property (get/set accessor) chỉ là một dạng phương thức C# khác, chỉ chạy khi giá trị property được đọc hoặc ghi.

</template>
</Parallel>

<figure id="fig-05-055" data-figs="5.55">
  <img src="/figs-vi/ch05/fig-05-055.jpg" alt="Fig. 5.55" />
  <figcaption><strong>Fig. 5.55</strong> Figure from Chapter 5: Encapsulation — When a method's parameter has the same name as a field, then it masks the field.<br><strong>Hình 5.55</strong> Hình từ Chương 5: Tính đóng gói — Khi tham số của phương thức trùng tên với một trường, nó che lấp trường đó.</figcaption>
</figure>

```
Take a look at the get and set accessors here. The form that is using this class has a new instance of CableBill called thisMonth and calls the GetThisMonthsBill() method with a button click. Write down the value of the amountOwed variable after the code below executed. class CableBill { private int rentalFee; public CableBill(int rentalFee) { this.rentalFee = rentalFee; discount = false; } private int payPerViewDiscount; private bool discount; public bool Discount { set { discount = value; if (discount) payPerViewDiscount = 2; else payPerViewDiscount = 0; } } public int CalculateAmount(int payPerViewMoviesOrdered) { return (rentalFee - payPerViewDiscount) * payPerViewMoviesOrdered; } } 1. CableBill january = new CableBill(4); MessageBox.Show(january.CalculateAmount(7).ToString()); 2. CableBill february = new CableBill(7); february.payPerViewDiscount = 1; MessageBox.Show(february.CalculateAmount(3).ToString()); 3. CableBill march = new CableBill(9); march.Discount = true; MessageBox.Show(march.CalculateAmount(6).ToString()); What's the value of amountOwed? What's the value of amountOwed? What's the value of amountOwed?
```

<figure id="fig-05-056" data-figs="5.56">
  <img src="/figs-vi/ch05/fig-05-056.jpg" alt="Fig. 5.56" />
  <figcaption><strong>Fig. 5.56</strong> Figure from Chapter 5: Encapsulation — When a method's parameter has the same name as a field, then it masks the field.<br><strong>Hình 5.56</strong> Hình từ Chương 5: Tính đóng gói — Khi tham số của phương thức trùng tên với một trường, nó che lấp trường đó.</figcaption>
</figure>

<Parallel>
<template #en>

Q: I noticed that you used uppercase names for some fields but lowercase ones for others. Does that matter?

A: Yes-it matters to you. But it doesn't matter to the compiler. C# doesn't care what you name your variables, but if you choose weird names then it makes your code hard to read. Sometimes it can get confusing when you have variables that are named the same, except one starts with an uppercase letter and the other starts with a lowercase one.

</template>
<template #vi>

Hỏi: Mình thấy bạn đặt tên trường có lúc hoa có lúc thường. Có quan trọng không?

Đ: Có — quan trọng với bạn. Nhưng với trình biên dịch thì không. C# chẳng quan tâm tên biến, nhưng tên lạ làm code khó đọc. Đôi khi rối rắm khi có hai biến chỉ khác nhau chữ cái đầu hoa/thường.

</template>
</Parallel>

<figure id="fig-05-057" data-figs="5.57">
  <img src="/figs-vi/ch05/fig-05-057.jpg" alt="Fig. 5.57" />
  <figcaption><strong>Fig. 5.57</strong> Figure from Chapter 5: Encapsulation — When a method's parameter has the same name as a field, then it masks the field.<br><strong>Hình 5.57</strong> Hình từ Chương 5: Tính đóng gói — Khi tham số của phương thức trùng tên với một trường, nó che lấp trường đó.</figcaption>
</figure>

<Parallel>
<template #en>

Case matters in C#. You can have two different variables called Party and party in the same method. It'll be confusing to read, but your code will compile just fine. Here are a few tips about variable names to help you keep it straight. They're not hard-and-fast rules-the compiler doesn't care whether a variable is uppercase or lowercase-but they're good suggestions to help make your code easier to read.

1. When you declare a private field, it should be in camelCase and start with a lowercase letter. (It's called camelCase because it starts with a lowercase letter and additional words are uppercase, so they resemble humps on a camel.)

2. Public properties and methods are in PascalCase (they start with an uppercase letter).

</template>
<template #vi>

C# phân biệt hoa/thường. Trong cùng một phương thức bạn có hai biến Party và party. Đọc thì rối, nhưng code biên dịch tốt. Dưới đây là vài mẹo đặt tên để rõ ràng hơn. Không phải luật cứng — trình biên dịch chẳng để ý hoa hay thường — nhưng là gợi ý giúp code dễ đọc:

1. Khi khai báo trường private, dùng camelCase bắt đầu chữ thường. (Gọi là camelCase vì chữ đầu thường, các từ sau viết hoa, trông như bướu lạc đà.)

2. Thuộc tính và phương thức public dùng PascalCase (bắt đầu chữ hoa).

</template>
</Parallel>

<Parallel>
<template #en>

3. Parameters to methods should be in camelCase.

4. Some methods, especially constructors, will have parameters with the same names as fields. When this happens, the parameter masks the field, which means statements in the method that use the name end up referring to the parameter, not the field. Use the this keyword to fix the problem-add it to the variable to tell the compiler you're talking about the field, not the parameter.

This code has problems. Write down what you think is wrong with the code, and what you'd change.

</template>
<template #vi>

3. Tham số phương thức dùng camelCase.

4. Một số phương thức, đặc biệt hàm khởi tạo, có tham số trùng tên trường. Khi đó tham số che lấp trường, nên lệnh trong phương thức dùng tên ấy sẽ trỏ tới tham số chứ không phải trường. Dùng this để sửa: thêm vào biến để báo trình biên dịch bạn nói về trường, không phải tham số.

Đoạn code này có vấn đề. Hãy ghi lại điều bạn thấy sai và cách sửa.

</template>
</Parallel>

```
class GumballMachine { private int gumballs; private int price; public int Price { get { return price; } } public GumballMachine(int gumballs, int price) { gumballs = this.gumballs; price = Price; } public string DispenseOneGumball(int price, int coinsInserted) { if (this.coinsInserted >= price) { // check the field gumballs -= 1; return "Here's your gumball"; } else { return "Please insert more coins"; } } }
```

<figure id="fig-05-058" data-figs="5.58">
  <img src="/figs-vi/ch05/fig-05-058.jpg" alt="Fig. 5.58" />
  <figcaption><strong>Fig. 5.58</strong> Figure from Chapter 5: Encapsulation — When a method's parameter has the same name as a field, then it masks the field.<br><strong>Hình 5.58</strong> Hình từ Chương 5: Tính đóng gói — Khi tham số của phương thức trùng tên với một trường, nó che lấp trường đó.</figcaption>
</figure>

<figure id="fig-05-059" data-figs="5.59">
  <img src="/figs-vi/ch05/fig-05-059.jpg" alt="Fig. 5.59" />
  <figcaption><strong>Fig. 5.59</strong> Figure from Chapter 5: Encapsulation — When a method's parameter has the same name as a field, then it masks the field.<br><strong>Hình 5.59</strong> Hình từ Chương 5: Tính đóng gói — Khi tham số của phương thức trùng tên với một trường, nó che lấp trường đó.</figcaption>
</figure>

<figure id="fig-05-060" data-figs="5.60">
  <img src="/figs-vi/ch05/fig-05-060.jpg" alt="Fig. 5.60" />
  <figcaption><strong>Fig. 5.60</strong> Figure from Chapter 5: Encapsulation — When a method's parameter has the same name as a field, then it masks the field.<br><strong>Hình 5.60</strong> Hình từ Chương 5: Tính đóng gói — Khi tham số của phương thức trùng tên với một trường, nó che lấp trường đó.</figcaption>
</figure>

<figure id="fig-05-061" data-figs="5.61">
  <img src="/figs-vi/ch05/fig-05-061.jpg" alt="Fig. 5.61" />
  <figcaption><strong>Fig. 5.61</strong> Figure from Chapter 5: Encapsulation — When a method's parameter has the same name as a field, then it masks the field.<br><strong>Hình 5.61</strong> Hình từ Chương 5: Tính đóng gói — Khi tham số của phương thức trùng tên với một trường, nó che lấp trường đó.</figcaption>
</figure>

<Parallel>
<template #en>

Write down the value of the amountOwed variable after the code below executed.

1. CableBill january = new CableBill(4); MessageBox.Show(january.CalculateAmount(7).ToString());

2. CableBill february = new CableBill(7); february.payPerViewDiscount = 1; MessageBox.Show(february.CalculateAmount(3).ToString());

3. CableBill march = new CableBill(9); march.Discount = true; MessageBox.Show(march.CalculateAmount(6).ToString());

What's the value of amountOwed?

28 What's the value of amountOwed? won't compile What's the value of amountOwed?

42

</template>
<template #vi>

Ghi lại giá trị của biến amountOwed sau khi chạy đoạn code dưới.

1. CableBill january = new CableBill(4); MessageBox.Show(january.CalculateAmount(7).ToString());

2. CableBill february = new CableBill(7); february.payPerViewDiscount = 1; MessageBox.Show(february.CalculateAmount(3).ToString());

3. CableBill march = new CableBill(9); march.Discount = true; MessageBox.Show(march.CalculateAmount(6).ToString());

amountOwed bằng bao nhiêu?

28 amountOwed bằng bao nhiêu? sẽ không biên dịch amountOwed bằng bao nhiêu?

42

</template>
</Parallel>

<figure id="fig-05-062" data-figs="5.62">
  <img src="/figs-vi/ch05/fig-05-062.jpg" alt="Fig. 5.62" />
  <figcaption><strong>Fig. 5.62</strong> Figure from Chapter 5: Encapsulation — When a method's parameter has the same name as a field, then it masks the field.<br><strong>Hình 5.62</strong> Hình từ Chương 5: Tính đóng gói — Khi tham số của phương thức trùng tên với một trường, nó che lấp trường đó.</figcaption>
</figure>

<figure id="fig-05-063" data-figs="5.63">
  <img src="/figs-vi/ch05/fig-05-063.jpg" alt="Fig. 5.63" />
  <figcaption><strong>Fig. 5.63</strong> Figure from Chapter 5: Encapsulation — When a method's parameter has the same name as a field, then it masks the field.<br><strong>Hình 5.63</strong> Hình từ Chương 5: Tính đóng gói — Khi tham số của phương thức trùng tên với một trường, nó che lấp trường đó.</figcaption>
</figure>
