---
title: "Chapter 6: Inheritance"
description: "Chương 6: Tính kế thừa"
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 5: Tính đóng gói</span><span class=\"nav-en\">Chapter 5: Encapsulation</span></span>"
  link: "/ch05/encapsulation"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 7: Giao diện và Lớp trừu tượng</span><span class=\"nav-en\">Chapter 7: Interfaces and abstract classes</span></span>"
  link: "/ch07/interfaces-and-abstract-classes"
---

<h1><span class="hh-en">Chapter 6: Inheritance</span> <span class="hh-vi">Chương 6: Tính kế thừa</span></h1>

<h2><span class="hh-en">Your object's family tree</span> <span class="hh-vi">Cây phả hệ đối tượng của bạn</span></h2>

<Parallel>
<template #en>

So there I was riding my Bicycle object down Dead Man's Curve when I realized it inherited from TwoWheeler and I forgot to override the Brakes() method...long story short, twenty-six stitches and Mom said I'm grounded for a month.

</template>
<template #vi>

Thế là tôi đang cưỡi đối tượng Bicycle xuống khúc cua Dead Man's Curve thì nhận ra nó kế thừa từ TwoWheeler và tôi quên ghi đè phương thức Brakes()… nói ngắn gọn là 26 mũi khâu và mẹ bảo tôi bị cấm đi một tháng.

</template>
</Parallel>

<figure id="fig-06-001" data-figs="6.1">
  <img src="/figs-vi/ch06/fig-06-001.jpg" alt="Fig. 6.1" />
  <figcaption><strong>Fig. 6.1</strong> Figure from Chapter 6: Inheritance — Your object's family tree<br><strong>Hình 6.1</strong> Hình từ Chương 6: Tính kế thừa — Cây phả hệ đối tượng của bạn</figcaption>
</figure>

<h2><span class="hh-en">Sometimes you DO want to be just like your parents.</span> <span class="hh-vi">Đôi khi bạn THẬT SỰ muốn giống hệt bố mẹ.</span></h2>

<Parallel>
<template #en>

Ever run across an object that almost does exactly what you want your object to do? Found yourself wishing that if you could just change a few things, that object would be perfect? Well, that's just one reason that inheritance is one of the most powerful concepts and techniques in the C# language. Before you're through with this chapter, you'll learn how to subclass an object to get its behavior, but keep the flexibility to make changes to that behavior. You'll avoid duplicate code, model the real world more closely, and end up with code that's easier to maintain.

</template>
<template #vi>

Bạn có từng gặp một đối tượng gần như làm đúng điều bạn muốn không? Tự nhủ rằng chỉ cần đổi vài thứ là nó hoàn hảo? Vậy thì đó mới chỉ là một lý do khiến kế thừa (inheritance) là một trong những khái niệm và kỹ thuật mạnh mẽ nhất của C#. Trước khi kết thúc chương này, bạn sẽ học cách tạo lớp con từ một đối tượng để có được hành vi của nó, nhưng vẫn giữ linh hoạt để thay đổi hành vi ấy. Bạn sẽ tránh được code trùng lặp, mô phỏng thực tế sát hơn, và có code dễ bảo trì hơn.

</template>
</Parallel>

<h2><span class="hh-en">Kathleen does birthday parties, too</span> <span class="hh-vi">Kathleen cũng tổ chức tiệc sinh nhật</span></h2>

<Parallel>
<template #en>

Now that you got your program working, Kathleen is using it all the time. But she doesn't just handle dinner parties-she does birthdays too, and they're priced a little differently. She'll need you to add birthdays to her program.

Most of the changes have to do with cakes and writing.

I just got a call for a birthday party for 10 people. Can your program handle that?

</template>
<template #vi>

Giờ chương trình đã chạy ổn, Kathleen dùng nó liên tục. Nhưng cô không chỉ làm tiệc tối — cô còn làm tiệc sinh nhật, và giá tính hơi khác. Cô cần bạn thêm tiệc sinh nhật vào chương trình.

Hầu hết thay đổi liên quan đến bánh và chữ viết trên bánh.

Vừa có điện thoại đặt tiệc sinh nhật 10 người. Chương trình của bạn làm được không?

</template>
</Parallel>

<figure id="fig-06-002" data-figs="6.2">
  <img src="/figs-vi/ch06/fig-06-002.jpg" alt="Fig. 6.2" />
  <figcaption><strong>Fig. 6.2</strong> Figure from Chapter 6: Inheritance — Kathleen does birthday parties, too<br><strong>Hình 6.2</strong> Hình từ Chương 6: Tính kế thừa — Kathleen cũng tổ chức tiệc sinh nhật</figcaption>
</figure>

<h2><span class="hh-en">Cost Estimate for a Birthday Party</span> <span class="hh-vi">Ước tính chi phí cho tiệc sinh nhật</span></h2>

<Parallel>
<template #en>

- $25 per person.
- There are two options for the cost of decorations. If a client goes with the normal decorations, it's $7.50 per person with a $30 decorating fee. A client can also upgrade the party decorations to the "Fancy Decorations"-that costs $15 per person with a $50 one-time decorating fee.
- When the party has four people or fewer, use an 8-inch cake ($40), Otherwise, she uses a 16-inch cake ($75).
- Writing on the cake costs $.25 for each letter. The 8-inch cake can have up to 16 letters of writing, and the 16-inch one can have up to 40 letters of writing.

The application should handle both types of parties. Use a tab control, one tab for each kind of party.

</template>
<template #vi>

- 25 đô la mỗi người.
- Có hai phương án trang trí. Trang trí thường 7,50 đô la một người cộng phí 30 đô la. Nâng cấp lên "Trang trí sang trọng" (Fancy Decorations) là 15 đô la một người cộng phí một lần 50 đô la.
- Khi tiệc có từ 4 người trở xuống, dùng bánh 8 inch (40 đô la); nếu không dùng bánh 16 inch (75 đô la).
- Viết chữ trên bánh 0,25 đô la mỗi chữ cái. Bánh 8 inch viết tối đa 16 chữ, bánh 16 inch tối đa 40 chữ.

Ứng dụng cần xử lý cả hai loại tiệc. Dùng điều khiển tab, mỗi tab cho một loại.

</template>
</Parallel>

<figure id="fig-06-003" data-figs="6.3">
  <img src="/figs-vi/ch06/fig-06-003.jpg" alt="Fig. 6.3" />
  <figcaption><strong>Fig. 6.3</strong> Figure from Chapter 6: Inheritance — Cost Estimate for a Birthday Party<br><strong>Hình 6.3</strong> Hình từ Chương 6: Tính kế thừa — Ước tính chi phí cho tiệc sinh nhật</figcaption>
</figure>

<Parallel>
<template #en>

There's no healthy option for birthday parties. Can you think of how this could lead to bugs if you start out a project by copying and pasting code from the DinnerParty class from the last chapter?

These are both the same as the dinner party.

</template>
<template #vi>

Tiệc sinh nhật không có lựa chọn lành mạnh. Bạn có nghĩ ra cách điều này có thể gây lỗi nếu bắt đầu dự án bằng sao chép-dán code từ lớp DinnerParty chương trước không?

Những mục này giống hệt tiệc tối.

</template>
</Parallel>

<h2><span class="hh-en">We need a BirthdayParty class</span> <span class="hh-vi">Ta cần một lớp BirthdayParty</span></h2>

<Parallel>
<template #en>

Modifying your program to calculate the cost of Kathleen's birthday parties means adding a new class and changing the form to let you handle both kinds of parties.

</template>
<template #vi>

Sửa chương trình để tính chi phí tiệc sinh nhật của Kathleen nghĩa là thêm một lớp mới và đổi biểu mẫu để xử lý cả hai loại tiệc.

</template>
</Parallel>

<h2><span class="hh-en">Here's what we're going to do:</span> <span class="hh-vi">Đây là những gì ta sẽ làm:</span></h2>

<Parallel>
<template #en>

You'll do all this in a minute-but first you'll need to get a sense of what the job involves.

- Create a new class for birthday parties. Your new class will need to calculate the costs, deal with decorations, and check the size of the writing on the cake. 1
- Add a tab control to your form. Each tab on the form is a lot like the GroupBox control you used to choose which guy placed the bet in the Betting Parlor lab. Just click on the tab you want to display, and drag controls into it. 2

</template>
<template #vi>

Bạn sẽ làm tất cả trong chút nữa — nhưng trước hết cần nắm công việc gồm những gì.

- Tạo lớp mới cho tiệc sinh nhật. Lớp mới cần tính chi phí, xử lý trang trí và kiểm tra độ dài chữ trên bánh. 1
- Thêm TabControl vào biểu mẫu. Mỗi tab giống điều khiển GroupBox bạn dùng trong lab Betting Parlor để chọn ai đặt cược. Chỉ cần nhấn tab muốn hiện rồi kéo điều khiển vào. 2

</template>
</Parallel>

<h2><span class="hh-en">BirthdayParty</span> <span class="hh-vi">BirthdayParty</span></h2>

<Parallel>
<template #en>

NumberOfPeople CostOfDecorations CakeSize CakeWriting Cost

- Label the first tab and move the Dinner Party controls into it. You'll drag each of the controls that handle the dinner party into the new tab. They'll work exactly like before, but they'll only be displayed when the dinner party tab is selected. 3
- Label the second tab and add new Birthday Party controls to it. You'll design the interface for handling birthday parties just like you did for the dinner parties. 4
- Wire your birthday party class up to the controls. Now all you need to do is add a BirthdayParty reference to the form's fields, and add the code to each of your new controls so that it uses its methods and properties. 5
- Q: Why can't we just create a new instance of DinnerParty, like Mike did when he wanted to compare three routes in his navigation program?

</template>
<template #vi>

NumberOfPeople CostOfDecorations CakeSize CakeWriting Cost

- Đặt nhãn tab đầu và chuyển các điều khiển Dinner Party vào. Kéo từng điều khiển xử lý tiệc tối vào tab mới. Chúng hoạt động y hệt trước, nhưng chỉ hiện khi tab Dinner Party được chọn. 3
- Đặt nhãn tab hai và thêm điều khiển Birthday Party. Thiết kế giao diện xử lý tiệc sinh nhật giống như bạn đã làm cho tiệc tối. 4
- Nối lớp tiệc sinh nhật với các điều khiển. Giờ chỉ cần thêm tham chiếu BirthdayParty vào trường của biểu mẫu, rồi thêm code cho từng điều khiển mới để dùng phương thức và thuộc tính của nó. 5
- Hỏi: Sao không tạo một instance mới của DinnerParty như Mike đã làm khi muốn so sánh ba lộ trình?

</template>
</Parallel>

<figure id="fig-06-004" data-figs="6.4">
  <img src="/figs-vi/ch06/fig-06-004.jpg" alt="Fig. 6.4" />
  <figcaption><strong>Fig. 6.4</strong> Figure from Chapter 6: Inheritance — BirthdayParty<br><strong>Hình 6.4</strong> Hình từ Chương 6: Tính kế thừa — BirthdayParty</figcaption>
</figure>

<Parallel>
<template #en>

A: Because if you created another instance of the DinnerParty class, you'd only be able to use it to plan extra dinner parties. Two instances of the same class can be really useful if you need to manage two different pieces of the same kind of data. But if you need to store different kinds of data, you'll need different classes to do it.

- Q: How do I know what to put in the new class?

</template>
<template #vi>

Đ: Vì nếu tạo thêm instance của DinnerParty, bạn chỉ dùng được để lên kế hoạch thêm tiệc tối. Hai instance cùng lớp rất hữu ích khi cần quản lý hai phần dữ liệu cùng loại. Nhưng nếu cần lưu các loại dữ liệu khác nhau, bạn cần các lớp khác nhau.

- Hỏi: Làm sao biết nên đặt gì vào lớp mới?

</template>
</Parallel>

<figure id="fig-06-005" data-figs="6.5">
  <img src="/figs-vi/ch06/fig-06-005.jpg" alt="Fig. 6.5" />
  <figcaption><strong>Fig. 6.5</strong> Figure from Chapter 6: Inheritance — BirthdayParty<br><strong>Hình 6.5</strong> Hình từ Chương 6: Tính kế thừa — BirthdayParty</figcaption>
</figure>

<Parallel>
<template #en>

A: Before you can start building a class, you need to know what problem it's supposed to solve. That's why you had to talk to Kathleen-she's going to be using the program. Good thing you took a lot of notes! You can come up with your class's methods, fields, and properties by thinking about its behavior (what it needs to do) and its state (what it needs to know).

</template>
<template #vi>

Đ: Trước khi xây lớp, bạn cần biết nó phải giải quyết vấn đề gì. Đó là lý do bạn phải nói chuyện với Kathleen — cô ấy là người dùng chương trình. May là bạn ghi chép kỹ! Bạn tìm ra phương thức, trường và thuộc tính của lớp bằng cách nghĩ về hành vi (nó cần làm gì) và trạng thái (nó cần biết gì).

</template>
</Parallel>

<h2><span class="hh-en">Build the Party Planner version 2.0</span> <span class="hh-vi">Xây Party Planner phiên bản 2.0</span></h2>

<Parallel>
<template #en>

Start a new project-we're going to build Kathleen a new version of her program that handles birthdays and dinner parties. We'll start by creating a wellencapsulated BirthdayParty class to do the actual calculation.

</template>
<template #vi>

Bắt đầu dự án mới — ta sẽ xây cho Kathleen phiên bản chương trình xử lý cả tiệc sinh nhật lẫn tiệc tối. Ta bắt đầu bằng lớp BirthdayParty đóng gói tốt để làm phép tính.

</template>
</Parallel>

<figure id="fig-06-006" data-figs="6.6">
  <img src="/figs-vi/ch06/fig-06-006.jpg" alt="Fig. 6.6" />
  <figcaption><strong>Fig. 6.6</strong> Figure from Chapter 6: Inheritance — Build the Party Planner version 2.0<br><strong>Hình 6.6</strong> Hình từ Chương 6: Tính kế thừa — Xây Party Planner phiên bản 2.0</figcaption>
</figure>

<Parallel>
<template #en>

- Add the new BirthdayParty class to your program. 1

You already know how you'll handle the NumberOfPeople and FancyDecorations properties-they're just like their counterparts in DinnerParty. We'll start by creating your new class and adding those,

- and then we'll add the rest of the behavior.
- ≥ ≥ Add the CostOfFoodPerPerson constant, and the NumberOfPeople and FancyDecorations properties. You'll also need a private int property called actualLength. (Yes, properties can be private, too!)

</template>
<template #vi>

- Thêm lớp BirthdayParty mới vào chương trình. 1

Bạn đã biết xử lý NumberOfPeople và FancyDecorations ra sao — giống hệt bản trong DinnerParty. Ta bắt đầu tạo lớp mới và thêm chúng,

- rồi thêm phần hành vi còn lại.
- ≥ ≥ Thêm hằng CostOfFoodPerPerson, thuộc tính NumberOfPeople và FancyDecorations. Bạn cũng cần một thuộc tính int private tên actualLength. (Đúng vậy, thuộc tính cũng có thể private!)

</template>
</Parallel>

```
class BirthdayParty { public const int CostOfFoodPerPerson = 25; public int NumberOfPeople { get; set; } public bool FancyDecorations { get; set; } public string CakeWriting { get; set; } public BirthdayParty(int numberOfPeople, bool fancyDecorations, string cakeWriting) { NumberOfPeople = numberOfPeople; FancyDecorations = fancyDecorations; CakeWriting = cakeWriting; } The constructor sets up the object's state by setting the properties so that it can calculate the cost later. When the BirthdayParty object is initialized, it needs to know the number of people, the kind of decorations, and the writing on the cake, so it can start out with the right cake cost when the Cost property is accessed. You'll add this CakeWriting property on the next page.
```

<figure id="fig-06-007" data-figs="6.7">
  <img src="/figs-vi/ch06/fig-06-007.jpg" alt="Fig. 6.7" />
  <figcaption><strong>Fig. 6.7</strong> Figure from Chapter 6: Inheritance — Build the Party Planner version 2.0<br><strong>Hình 6.7</strong> Hình từ Chương 6: Tính kế thừa — Xây Party Planner phiên bản 2.0</figcaption>
</figure>

<Parallel>
<template #en>

Make sure you use decimal as the type for the fields and properties that hold currency.

</template>
<template #vi>

Đảm bảo dùng decimal làm kiểu cho trường và thuộc tính chứa tiền tệ.

</template>
</Parallel>

<h2><span class="hh-en">BirthdayParty</span> <span class="hh-vi">BirthdayParty</span></h2>

<Parallel>
<template #en>

NumberOfPeople: int FancyDecorations: bool Cost: decimal CakeWriting: string CakeWritingTooLong: bool private ActualLength: int private methods: CalculateCostOfDecorations() CakeSize() MaxWritingLength()

- ≥ ≥ You'll need a CakeWriting string property to hold the writing on the cake. Its get accessor just returns the contents of a backing field called cakeWriting.
- ≥ ≥ The CakeWriting set accessor first sets the cakeWriting field. Then it checks to see if the writing is too long and sets the actualLength field so it matches the actual number of letters added to the cake.
- ≥ ≥ The CakeWriting set accessor needs to know the size of the cake (which varies based on the number of people) and the maximum number of letters that will fit on the cake (based on the cake size). You'll add two methods to calculate these things.

</template>
<template #vi>

NumberOfPeople: int FancyDecorations: bool Cost: decimal CakeWriting: string CakeWritingTooLong: bool private ActualLength: int private methods: CalculateCostOfDecorations() CakeSize() MaxWritingLength()

- ≥ ≥ Bạn cần thuộc tính chuỗi CakeWriting để chứa chữ viết trên bánh. get accessor chỉ trả nội dung của backing field cakeWriting.
- ≥ ≥ set accessor của CakeWriting trước hết gán cakeWriting, rồi kiểm tra chữ có quá dài không và đặt actualLength khớp số chữ thực sự thêm lên bánh.
- ≥ ≥ set accessor cần biết cỡ bánh (thay đổi theo số người) và số chữ tối đa vừa trên bánh (dựa vào cỡ bánh). Bạn thêm hai phương thức để tính các giá trị này.

</template>
</Parallel>

<figure id="fig-06-008" data-figs="6.8">
  <img src="/figs-vi/ch06/fig-06-008.jpg" alt="Fig. 6.8" />
  <figcaption><strong>Fig. 6.8</strong> Figure from Chapter 6: Inheritance — BirthdayParty<br><strong>Hình 6.8</strong> Hình từ Chương 6: Tính kế thừa — BirthdayParty</figcaption>
</figure>

```
private int ActualLength { get { if (CakeWriting.Length > MaxWritingLength()) return MaxWritingLength(); else return CakeWriting.Length; } } private int CakeSize() { if (NumberOfPeople <= 4) return 8; else return 16; } private int MaxWritingLength() { if (CakeSize() == 8) return 16; else return 40; } Properties can be private, too. This property only has a get accessor, which calculates the actual length of the writing to use for the calculation. This if/else block checks the length of the writing and updates the actualLength field with the number of letters that will fit on the cake. Did you notice how we left out some of the brackets? When you only have one statement in a code block, you don't need to add curly brackets around it. will fit on the cake.
```

<h2><span class="hh-en">Curly brackets are optional for single-line blocks</span> <span class="hh-vi">Dấu ngoặc nhọn là tùy chọn cho khối một dòng</span></h2>

<Parallel>
<template #en>

&lt;!-- formula-not-decoded --&gt; if (myValue == 36)

A lot of times you'll have an if statement or while loop that's just got a single statement inside its block. When that happens a lot, you can end up with a whole lot of curly brackets-and that can be a real eyesore! C# helps you avoid that problem by letting you drop the curly brackets if there's just one statement. So this is perfectly valid syntax for a loop and an if statement: myValue *= 5;

If the writing is too long for the cake, the private ActualLength property calculates the actual number of letters that

</template>
<template #vi>

&lt;!-- formula-not-decoded --&gt; if (myValue == 36)

Nhiều khi lệnh if hay vòng while chỉ có đúng một lệnh trong khối. Khi gặp thường xuyên, bạn có cả đống dấu ngoặc nhọn — nhìn thật rối mắt! C# giúp tránh điều đó bằng cách cho bỏ dấu ngoặc nếu chỉ có một lệnh. Nên dạng này hoàn toàn hợp lệ: myValue *= 5;

Nếu chữ quá dài so với bánh, thuộc tính private ActualLength tính số chữ thực tế có thể

</template>
</Parallel>

<figure id="fig-06-009" data-figs="6.9">
  <img src="/figs-vi/ch06/fig-06-009.jpg" alt="Fig. 6.9" />
  <figcaption><strong>Fig. 6.9</strong> Figure from Chapter 6: Inheritance — Curly brackets are optional for single-line blocks<br><strong>Hình 6.9</strong> Hình từ Chương 6: Tính kế thừa — Dấu ngoặc nhọn là tùy chọn cho khối một dòng</figcaption>
</figure>

<h2><span class="hh-en">Keep on going with the BirthdayParty class…</span> <span class="hh-vi">Tiếp tục với lớp BirthdayParty…</span></h2>

<Parallel>
<template #en>

- ≥ ≥ Finish off the BirthdayParty class by adding the Cost property. But instead of taking the decoration cost and adding the cost of beverages (which is what happens in DinnerParty), it'll add the cost of the cake.

</template>
<template #vi>

- ≥ ≥ Hoàn thiện lớp BirthdayParty bằng thuộc tính Cost. Nhưng thay vì cộng chi phí đồ uống (như DinnerParty), nó cộng chi phí cái bánh.

</template>
</Parallel>

```
public bool CakeWritingTooLong { get { if (CakeWriting.Length > MaxWritingLength()) return true; else return false; } } private decimal CalculateCostOfDecorations() { decimal costOfDecorations; if (FancyDecorations) costOfDecorations = (NumberOfPeople * 15.00M) + 50M; else costOfDecorations = (NumberOfPeople * 7.50M) + 30M; return costOfDecorations; } public decimal Cost { get { decimal totalCost = CalculateCostOfDecorations(); totalCost += CostOfFoodPerPerson * NumberOfPeople; decimal cakeCost; if (CakeSize() == 8) cakeCost = 40M + ActualLength * .25M; else cakeCost = 75M + ActualLength * .25M; return totalCost + cakeCost; } } This property returns true if the writing is too long for the cake. We'll use it to display a "TOO LONG" message to Kathleen. Flip back a page and take a closer look at how the CakeWriting property sets the actualLength field. If the writing is too long for the cake, it sets actualLength to the number of letters that actually fit on This property only has a get accessor, because it doesn't change the state of the object at all. It just uses the fields and methods to calculate a bool value. The BirthdayParty class has a decimal Cost property, just like DinnerParty. But it does a different calculation that uses the CakeSize() method and actualLength field (which is set by the CakeWriting property). This method is just like the one in the DinnerParty class.
```

<Parallel>
<template #en>

the cake. Once the writing hits its maximum length, the cost stops going up.

}

</template>
<template #vi>

cái bánh. Khi chữ đạt độ dài tối đa, chi phí ngừng tăng.

}

</template>
</Parallel>

<figure id="fig-06-010" data-figs="6.10">
  <img src="/figs-vi/ch06/fig-06-010.jpg" alt="Fig. 6.10" />
  <figcaption><strong>Fig. 6.10</strong> Figure from Chapter 6: Inheritance — Keep on going with the BirthdayParty class…<br><strong>Hình 6.10</strong> Hình từ Chương 6: Tính kế thừa — Tiếp tục với lớp BirthdayParty…</figcaption>
</figure>

<figure id="fig-06-011" data-figs="6.11">
  <img src="/figs-vi/ch06/fig-06-011.jpg" alt="Fig. 6.11" />
  <figcaption><strong>Fig. 6.11</strong> Figure from Chapter 6: Inheritance — Keep on going with the BirthdayParty class…<br><strong>Hình 6.11</strong> Hình từ Chương 6: Tính kế thừa — Tiếp tục với lớp BirthdayParty…</figcaption>
</figure>

<Parallel>
<template #en>

- Use a TabControl to add tabs to the form.

Drag a TabControl out of the toolbox and onto your form, and resize it so it takes up the entire form. Change the text of each tab using the TabPages property: a "…" button shows up in the Properties window next to the property. When you click it, the IDE pops up a window that lets you edit the properties of each tab. Set the Text property of the tabs to "Dinner Party" and "Birthday Party".

</template>
<template #vi>

- Dùng TabControl để thêm tab vào biểu mẫu.

Kéo TabControl từ toolbox vào biểu mẫu và chỉnh để phủ toàn bộ. Đổi chữ từng tab qua thuộc tính TabPages: một nút "…" hiện cạnh thuộc tính trong Properties. Nhấn nó, IDE bật cửa sổ chỉnh thuộc tính từng tab. Đặt Text của_two tab thành "Dinner Party" và "Birthday Party".

</template>
</Parallel>

<h2><span class="hh-en">Paste the Dinner Party controls onto their tab. 3</span> <span class="hh-vi">Dán các điều khiển Dinner Party vào tab của chúng. 3</span></h2>

<Parallel>
<template #en>

Open up the Party Planner program from Chapter 5 in another IDE window. Select the controls on the tab, copy them, and paste them into the new Dinner Party tab. You'll need to click inside the tab to make sure they get pasted into the right place (otherwise you'll get an error about not being able to add a component to a container of type TabControl).

One thing to keep in mind here: when you copy and paste a control into a form, you're only adding the control itself, not the event handlers for the control. And you'll need to check to make sure that (Name) is set correctly in the Properties window for each of them. Make sure that each control has the same name as it did in your Chapter 5 project, and then double-click on each control after you add it to add a new empty event handler.

</template>
<template #vi>

Mở chương trình Party Planner từ Chương 5 trong cửa sổ IDE khác. Chọn các điều khiển trên tab, sao chép rồi dán vào tab Dinner Party mới. Nhớ nhấp vào bên trong tab để dán đúng chỗ (nếu không bạn gặp lỗi không thể thêm component vào container TabControl).

Cần lưu ý: khi sao chép-dán điều khiển vào biểu mẫu, bạn chỉ thêm điều khiển, không thêm trình xử lý sự kiện. Bạn cũng cần kiểm tra (Name) trong Properties cho từng cái. Đảm bảo mỗi điều khiển trùng tên với dự án Chương 5, rồi nhấp đúp từng điều khiển sau khi thêm để tạo trình xử lý trống mới.

</template>
</Parallel>

<h2><span class="hh-en">Build the Birthday Party user interface. 4</span> <span class="hh-vi">Xây giao diện cho Birthday Party. 4</span></h2>

<Parallel>
<template #en>

The Birthday Party GUI has a NumericUpDown control for the number of people, a CheckBox control for fancy decorations, and a Label control with a 3D border for the cost. Then you'll add a TextBox control for the cake writing.

</template>
<template #vi>

Giao diện Birthday Party có NumericUpDown cho số người, CheckBox cho trang trí sang trọng, và Label có viền 3D cho chi phí. Rồi bạn thêm TextBox cho chữ trên bánh.

</template>
</Parallel>

<figure id="fig-06-012" data-figs="6.12">
  <img src="/figs-vi/ch06/fig-06-012.jpg" alt="Fig. 6.12" />
  <figcaption><strong>Fig. 6.12</strong> Figure from Chapter 6: Inheritance — Build the Birthday Party user interface. 4<br><strong>Hình 6.12</strong> Hình từ Chương 6: Tính kế thừa — Xây giao diện cho Birthday Party. 4</figcaption>
</figure>

<Parallel>
<template #en>

Click on the Birthday Party tab and add the new controls.

Add a TextBox control called cakeWriting for the writing on the cake (and a label above it so the user knows what it's for). Use its Text property to give it a default value of "Happy Birthday".

</template>
<template #vi>

Nhấn tab Birthday Party và thêm điều khiển mới.

Thêm TextBox tên cakeWriting cho chữ trên bánh (kèm nhãn phía trên để người dùng biết). Dùng Text đặt giá trị mặc định "Happy Birthday".

</template>
</Parallel>

<figure id="fig-06-013" data-figs="6.13">
  <img src="/figs-vi/ch06/fig-06-013.jpg" alt="Fig. 6.13" />
  <figcaption><strong>Fig. 6.13</strong> Figure from Chapter 6: Inheritance — Build the Birthday Party user interface. 4<br><strong>Hình 6.13</strong> Hình từ Chương 6: Tính kế thừa — Xây giao diện cho Birthday Party. 4</figcaption>
</figure>

<Parallel>
<template #en>

Click on the tabs to switch between them. Use the TabPages property to change the text for each tab. Click the "…" button next to it and select each tab's Text property.

After you drag the Dinner Party controls onto the tab, they'll only be visible when the Dinner Party tab is selected.

</template>
<template #vi>

Nhấn các tab để chuyển qua lại. Dùng TabPages để đổi chữ từng tab. Nhấn nút "…" cạnh nó rồi chọn Text của từng tab.

Sau khi kéo điều khiển Dinner Party vào tab, chúng chỉ hiện khi tab Dinner Party được chọn.

</template>
</Parallel>

<figure id="fig-06-014" data-figs="6.14">
  <img src="/figs-vi/ch06/fig-06-014.jpg" alt="Fig. 6.14" />
  <figcaption><strong>Fig. 6.14</strong> Figure from Chapter 6: Inheritance — Build the Birthday Party user interface. 4<br><strong>Hình 6.14</strong> Hình từ Chương 6: Tính kế thừa — Xây giao diện cho Birthday Party. 4</figcaption>
</figure>

<Parallel>
<template #en>

This tab uses the NumericUpDown, CheckBox, and Label controls just like the Dinner Party tab does. Name them numberBirthday, fancyBirthday, and birthdayCost.

Add a Label called tooLongLabel that has the text TOO LONG and a red background.

</template>
<template #vi>

Tab này dùng NumericUpDown, CheckBox và Label như tab Dinner Party. Đặt tên numberBirthday, fancyBirthday, birthdayCost.

Thêm Label tên tooLongLabel với chữ TOO LONG và nền đỏ.

</template>
</Parallel>

<h2><span class="hh-en">Keep on going with the code for the form…</span> <span class="hh-vi">Tiếp tục với code của biểu mẫu…</span></h2>

<h2><span class="hh-en">Put it all together. 5</span> <span class="hh-vi">Ghép mọi thứ lại. 5</span></h2>

<Parallel>
<template #en>

All the pieces are there-now it's just a matter of writing a little code to make the controls work.

- ≥ ≥ You'll need fields in your form that have references to a BirthdayParty object and a DinnerParty object, and you'll need to instantiate them in the constructor.
- ≥ ≥ You already have code for the dinner party controls' event handlers-they're in your Chapter 5 project. If you haven't double-clicked on the NumericUpDown and CheckBox controls in the Dinner Party tab to add the event handlers, do it now. Then copy the contents of each event handler from the Chapter 5 program and paste them in here. Here's the code for the form:
- ≥ ≥ Add code to the NumericUpDown control's event handler method to set the object's NumberOfPeople property, and make the Fancy Decorations checkbox work.

</template>
<template #vi>

Mọi mảnh ghép đã sẵn — giờ chỉ cần viết chút code để điều khiển hoạt động.

- ≥ ≥ Cần trường trong biểu mẫu chứa tham chiếu tới đối tượng BirthdayParty và DinnerParty, và khởi tạo chúng trong hàm khởi tạo.
- ≥ ≥ Bạn đã có code cho trình xử lý sự kiện của điều khiển tiệc tối trong dự án Chương 5. Nếu chưa nhấp đúp NumericUpDown và CheckBox trong tab Dinner Party để thêm trình xử lý, làm ngay. Rồi chép nội dung từng trình xử lý từ Chương 5 dán vào. Đây là code của biểu mẫu:
- ≥ ≥ Thêm code vào trình xử lý NumericUpDown để đặt NumberOfPeople của đối tượng, và làm ô Fancy Decorations hoạt động.

</template>
</Parallel>

```
The BirthdayParty instance is
```

```
public partial class Form1 : Form { DinnerParty dinnerParty; BirthdayParty birthdayParty; public Form1() { InitializeComponent(); dinnerParty = new DinnerParty((int)numericUpDown1.Value, healthyBox.Checked, fancyBox.Checked); DisplayDinnerPartyCost(); birthdayParty = new BirthdayParty((int)numberBirthday.Value, fancyBirthday.Checked, cakeWriting.Text); DisplayBirthdayPartyCost(); } // The fancyBox, healthyBox, and numericUpDown1 event handlers and // the DisplayPartyDinnerCost() method are identical to the ones in // the Dinner Party exercise at the end of Chapter 5. initialized in the form's constructor, just like the instance of DinnerParty.
```

```
private void numberBirthday_ValueChanged(object sender, EventArgs e) { birthdayParty.NumberOfPeople = (int)numberBirthday.Value; DisplayBirthdayPartyCost(); } private void fancyBirthday_CheckedChanged(object sender, EventArgs e) { birthdayParty.FancyDecorations = fancyBirthday.Checked; DisplayBirthdayPartyCost(); } The CheckBox and NumericUpDown controls' event handlers are just like the ones for the dinner party.
```

<figure id="fig-06-015" data-figs="6.15">
  <img src="/figs-vi/ch06/fig-06-015.jpg" alt="Fig. 6.15" />
  <figcaption><strong>Fig. 6.15</strong> Figure from Chapter 6: Inheritance — Put it all together. 5<br><strong>Hình 6.15</strong> Hình từ Chương 6: Tính kế thừa — Ghép mọi thứ lại. 5</figcaption>
</figure>

<Parallel>
<template #en>

- ≥ ≥ Use the Events page in the Properties window to add a new TextChanged event handler to the cakeWriting TextBox. Click on the lightning bolt button in the Properties window to switch to the Events page. Then select the TextBox and scroll down until you find the TextChanged event. Double-click on it to add a new event handler for it.

</template>
<template #vi>

- ≥ ≥ Dùng trang Events trong Properties để thêm trình xử lý TextChanged cho cakeWriting TextBox. Nhấn biểu tượng tia sét để chuyển sang Events. Chọn TextBox, cuộn tới TextChanged, nhấp đúp để thêm trình xử lý.

</template>
</Parallel>

<figure id="fig-06-016" data-figs="6.16">
  <img src="/figs-vi/ch06/fig-06-016.jpg" alt="Fig. 6.16" />
  <figcaption><strong>Fig. 6.16</strong> Figure from Chapter 6: Inheritance — Put it all together. 5<br><strong>Hình 6.16</strong> Hình từ Chương 6: Tính kế thừa — Ghép mọi thứ lại. 5</figcaption>
</figure>

<h2><span class="hh-en">Your program's done...time to run it!</span> <span class="hh-vi">Chương trình xong rồi... chạy thử thôi!</span></h2>

<Parallel>
<template #en>

Make sure the program works the way it's supposed to. Check that it pops up a message box if the writing is too long for the cake. Make sure the price is always right. If it's working, you're done!

</template>
<template #vi>

Đảm bảo chương trình chạy đúng. Kiểm tra nó bật hộp thông báo nếu chữ quá dài cho bánh. Chắc chắn giá luôn đúng. Nếu ổn thì xong!

</template>
</Parallel>

<figure id="fig-06-017" data-figs="6.17">
  <img src="/figs-vi/ch06/fig-06-017.jpg" alt="Fig. 6.17" />
  <figcaption><strong>Fig. 6.17</strong> Figure from Chapter 6: Inheritance — Your program's done...time to run it!<br><strong>Hình 6.17</strong> Hình từ Chương 6: Tính kế thừa — Chương trình xong rồi... chạy thử thôi!</figcaption>
</figure>

<Parallel>
<template #en>

Click on the Birthday Party tab. Make sure the cost changes when you change the number of people or click the Fancy Decorations checkbox.

Start up the program and go to the Dinner Party tab. Make sure that it works just like your old Party Planner program.

</template>
<template #vi>

Nhấn tab Birthday Party. Kiểm tra chi phí đổi khi đổi số người hoặc nhấn Fancy Decorations.

Khởi chạy chương trình, vào tab Dinner Party. Đảm bảo nó chạy y hệt Party Planner cũ.

</template>
</Parallel>

<figure id="fig-06-018" data-figs="6.18">
  <img src="/figs-vi/ch06/fig-06-018.jpg" alt="Fig. 6.18" />
  <figcaption><strong>Fig. 6.18</strong> Figure from Chapter 6: Inheritance — Your program's done...time to run it!<br><strong>Hình 6.18</strong> Hình từ Chương 6: Tính kế thừa — Chương trình xong rồi... chạy thử thôi!</figcaption>
</figure>

<figure id="fig-06-019" data-figs="6.19">
  <img src="/figs-vi/ch06/fig-06-019.jpg" alt="Fig. 6.19" />
  <figcaption><strong>Fig. 6.19</strong> Figure from Chapter 6: Inheritance — Your program's done...time to run it!<br><strong>Hình 6.19</strong> Hình từ Chương 6: Tính kế thừa — Chương trình xong rồi... chạy thử thôi!</figcaption>
</figure>

<figure id="fig-06-020" data-figs="6.20">
  <img src="/figs-vi/ch06/fig-06-020.jpg" alt="Fig. 6.20" />
  <figcaption><strong>Fig. 6.20</strong> Figure from Chapter 6: Inheritance — Your program's done...time to run it!<br><strong>Hình 6.20</strong> Hình từ Chương 6: Tính kế thừa — Chương trình xong rồi... chạy thử thôi!</figcaption>
</figure>

<figure id="fig-06-021" data-figs="6.21">
  <img src="/figs-vi/ch06/fig-06-021.jpg" alt="Fig. 6.21" />
  <figcaption><strong>Fig. 6.21</strong> Figure from Chapter 6: Inheritance — Your program's done...time to run it!<br><strong>Hình 6.21</strong> Hình từ Chương 6: Tính kế thừa — Chương trình xong rồi... chạy thử thôi!</figcaption>
</figure>

<Parallel>
<template #en>

When you type in the Cake Writing text box, the TextChanged event handler should update the cost every time you add or remove a letter.

If the cake writing is too long for the cake, the BirthdayParty class sets its CakeWritingTooLong property to true and calculates the cost with the maximum length. The form doesn't need to do any calculation at all.

</template>
<template #vi>

Khi gõ vào ô Cake Writing, trình xử lý TextChanged nên cập nhật chi phí mỗi lần thêm hay bớt một chữ.

Nếu chữ quá dài, lớp BirthdayParty đặt CakeWritingTooLong = true và tính chi phí theo độ dài tối đa. Biểu mẫu chẳng cần tính gì cả.

</template>
</Parallel>

<figure id="fig-06-022" data-figs="6.22">
  <img src="/figs-vi/ch06/fig-06-022.jpg" alt="Fig. 6.22" />
  <figcaption><strong>Fig. 6.22</strong> Figure from Chapter 6: Inheritance — Your program's done...time to run it!<br><strong>Hình 6.22</strong> Hình từ Chương 6: Tính kế thừa — Chương trình xong rồi... chạy thử thôi!</figcaption>
</figure>

<Parallel>
<template #en>

Does the calculation work correctly? In this case, 10 people means $25 per person ($250) plus $75 for a 16" cake plus $7.50 per person ($75) for the non-fancy decorations plus a $30 decorating fee plus $.25 per letter for 21 letters on the cake ($5.25).

So $250 + $75 + $75 + $30 + $5.25 = $435.25. It works!

</template>
<template #vi>

Phép tính đúng chứ? Ở đây 10 người là 25 đô la/người (250) + 75 đô la cho bánh 16" + 7,50 đô la/người (75) trang trí thường + 30 phí trang trí + 0,25 đô la/chữ cho 21 chữ (5,25).

Vậy 250 + 75 + 75 + 30 + 5,25 = 435,25 đô la. Chuẩn!

</template>
</Parallel>

<figure id="fig-06-023" data-figs="6.23">
  <img src="/figs-vi/ch06/fig-06-023.jpg" alt="Fig. 6.23" />
  <figcaption><strong>Fig. 6.23</strong> Figure from Chapter 6: Inheritance — Your program's done...time to run it!<br><strong>Hình 6.23</strong> Hình từ Chương 6: Tính kế thừa — Chương trình xong rồi... chạy thử thôi!</figcaption>
</figure>

<figure id="fig-06-024" data-figs="6.24">
  <img src="/figs-vi/ch06/fig-06-024.jpg" alt="Fig. 6.24" />
  <figcaption><strong>Fig. 6.24</strong> Figure from Chapter 6: Inheritance — Your program's done...time to run it!<br><strong>Hình 6.24</strong> Hình từ Chương 6: Tính kế thừa — Chương trình xong rồi... chạy thử thôi!</figcaption>
</figure>

<figure id="fig-06-025" data-figs="6.25">
  <img src="/figs-vi/ch06/fig-06-025.jpg" alt="Fig. 6.25" />
  <figcaption><strong>Fig. 6.25</strong> Figure from Chapter 6: Inheritance — Your program's done...time to run it!<br><strong>Hình 6.25</strong> Hình từ Chương 6: Tính kế thừa — Chương trình xong rồi... chạy thử thôi!</figcaption>
</figure>

<h2><span class="hh-en">One more thing…can you add a $100 fee for parties over 12?</span> <span class="hh-vi">Thêm một chuyện nữa… bạn có thể cộng thêm 100 đô la cho tiệc trên 12 người không?</span></h2>

<Parallel>
<template #en>

Kathleen's gotten so much business using your program that she can afford to charge a little more for some of her larger clients. So what would it take to change your program to add in the extra charge?

- ≥ ≥ Change the DinnerParty.Cost property to check NumberOfPeople and add $100 to the return value if it's over 12.
- ≥ ≥ Do the exact same thing for the BirthdayParty.Cost property.

Take a minute and think about how you'd add a fee to both the DinnerParty and BirthdayParty classes. What code would you write? Where would it have to go?

Easy enough…but what happens if there are three similar classes? Or four? Or twelve? And what if you had to maintain that code and make more changes later? What if you had to make the same exact change to five or six closely related classes?

</template>
<template #vi>

Kathleen làm ăn phát đạt nhờ chương trình của bạn nên cô có thể thu thêm chút với mấy khách lớn. Vậy cần gì để đổi chương trình cộng thêm khoản phí ấy?

- ≥ ≥ Đổi thuộc tính DinnerParty.Cost để kiểm tra NumberOfPeople và cộng 100 đô la nếu trên 12.
- ≥ ≥ Làm đúng y hệt với BirthdayParty.Cost.

Dành chút nghĩ xem bạn sẽ cộng phí cho cả hai lớp thế nào. Viết code gì? Đặt ở đâu?

Cũng dễ… nhưng nếu có ba lớp tương tự thì sao? Bốn? Mười hai? Và nếu phải bảo trì code đó, sửa thêm về sau? Nếu phải sửa y hệt một thay đổi trên năm sáu lớp liên quan thì sao?

</template>
</Parallel>

<figure id="fig-06-026" data-figs="6.26">
  <img src="/figs-vi/ch06/fig-06-026.jpg" alt="Fig. 6.26" />
  <figcaption><strong>Fig. 6.26</strong> Figure from Chapter 6: Inheritance — One more thing…can you add a $100 fee for parties over 12?<br><strong>Hình 6.26</strong> Hình từ Chương 6: Tính kế thừa — Thêm một chuyện nữa… bạn có thể cộng thêm 100 đô la cho tiệc trên 12 người không?</figcaption>
</figure>

<figure id="fig-06-027" data-figs="6.27">
  <img src="/figs-vi/ch06/fig-06-027.jpg" alt="Fig. 6.27" />
  <figcaption><strong>Fig. 6.27</strong> Figure from Chapter 6: Inheritance — One more thing…can you add a $100 fee for parties over 12?<br><strong>Hình 6.27</strong> Hình từ Chương 6: Tính kế thừa — Thêm một chuyện nữa… bạn có thể cộng thêm 100 đô la cho tiệc trên 12 người không?</figcaption>
</figure>

<Parallel>
<template #en>

You're right! Having the same code repeated in different classes is inefficient and error-prone.

Lucky for us, C# gives us a better way to build classes that are related to each other and share behavior: inheritance.

</template>
<template #vi>

Bạn nói đúng! Lặp cùng một code ở nhiều lớp vừa kém hiệu quả vừa dễ lỗi.

May là C# cho ta cách tốt hơn để xây các lớp liên quan và chia sẻ hành vi: kế thừa.

</template>
</Parallel>

<h2><span class="hh-en">When your classes use inheritance, you only need to write your code once</span> <span class="hh-vi">Khi các lớp dùng kế thừa, bạn chỉ viết code một lần</span></h2>

<Parallel>
<template #en>

It's no coincidence that your DinnerParty and BirthdayParty classes have a lot of the same code. When you write C# programs, you often create classes that represent things in the real world-and those things are usually related to each other. Your classes have similar code because the things they represent in the real world-a birthday party and a dinner party-have similar behaviors.

</template>
<template #vi>

Không phải ngẫu nhiên mà DinnerParty và BirthdayParty có nhiều code giống nhau. Khi viết C#, bạn thường tạo lớp biểu diễn sự vật thực tế — và mấy thứ ấy thường liên quan nhau. Lớp có code giống nhau vì sự vật chúng mô phỏng — tiệc sinh nhật và tiệc tối — có hành vi giống nhau.

</template>
</Parallel>

<figure id="fig-06-028" data-figs="6.28">
  <img src="/figs-vi/ch06/fig-06-028.jpg" alt="Fig. 6.28" />
  <figcaption><strong>Fig. 6.28</strong> Figure from Chapter 6: Inheritance — When your classes use inheritance, you only need to write your code once<br><strong>Hình 6.28</strong> Hình từ Chương 6: Tính kế thừa — Khi các lớp dùng kế thừa, bạn chỉ viết code một lần</figcaption>
</figure>

<h2><span class="hh-en">Dinner parties and birthday parties are both parties</span> <span class="hh-vi">Tiệc tối và tiệc sinh nhật đều là tiệc</span></h2>

<Parallel>
<template #en>

When you have two classes that are specific cases of something more general, you can set them up to inherit from the same class. When you do that, each of them is a subclass of the same base class.

</template>
<template #vi>

Khi có hai lớp là trường hợp cụ thể của một thứ tổng quát hơn, bạn có thể cho chúng kế thừa từ cùng một lớp. Khi đó mỗi lớp là lớp con (subclass) của cùng một lớp cơ sở (base class).

</template>
</Parallel>

<figure id="fig-06-029" data-figs="6.29">
  <img src="/figs-vi/ch06/fig-06-029.jpg" alt="Fig. 6.29" />
  <figcaption><strong>Fig. 6.29</strong> Figure from Chapter 6: Inheritance — Dinner parties and birthday parties are both parties<br><strong>Hình 6.29</strong> Hình từ Chương 6: Tính kế thừa — Tiệc tối và tiệc sinh nhật đều là tiệc</figcaption>
</figure>

<h2><span class="hh-en">Build up your class model by starting general and getting more specific</span> <span class="hh-vi">Xây mô hình lớp bằng cách bắt đầu từ tổng quát rồi dần cụ thể hơn</span></h2>

<Parallel>
<template #en>

C# programs use inheritance because it mimics the relationship that the things they model have in the real world. Real-world things are often in a hierarchy that goes from more general to more specific, and your programs have their own class hierarchy that does the same thing. In your class model, classes further down in the hierarchy inherit from those above it.

</template>
<template #vi>

Chương trình C# dùng kế thừa vì nó phản ánh quan hệ của sự vật trong thực tế. Sự vật thường nằm trong hệ thống phân cấp từ tổng quát tới cụ thể, và chương trình cũng có hệ thống phân cấp lớp tương tự. Trong mô hình lớp, lớp càng thấp kế thừa từ lớp ở trên.

</template>
</Parallel>

<figure id="fig-06-030" data-figs="6.30">
  <img src="/figs-vi/ch06/fig-06-030.jpg" alt="Fig. 6.30" />
  <figcaption><strong>Fig. 6.30</strong> Figure from Chapter 6: Inheritance — Build up your class model by starting general and getting more specific<br><strong>Hình 6.30</strong> Hình từ Chương 6: Tính kế thừa — Xây mô hình lớp bằng cách bắt đầu từ tổng quát rồi dần cụ thể hơn</figcaption>
</figure>

<h2><span class="hh-en">How would you design a zoo simulator?</span> <span class="hh-vi">Bạn sẽ thiết kế trình mô phỏng sở thú thế nào?</span></h2>

<Parallel>
<template #en>

Lions and tigers and bears…oh my! Also, hippos, wolves, and the occasional cat. Your job is to design a program that simulates a zoo. (Don't get too excited-we're not going to actually build the code, just design the classes to represent the animals.)

We've been given a list of some of the animals that will be in the program, but not all of them. We know that each animal will be represented by an object, and that the objects will move around in the simulator, doing whatever it is that each particular animal is programmed to do.

More importantly, we want the program to be easy for other programmers to maintain, which means they'll need to be able to add their own classes later on if they want to add new animals to the simulator.

</template>
<template #vi>

Sư tử, hổ, gấu… ôi trời! Thêm hà mã, sói, và thỉnh thoảng là mèo. Nhiệm vụ của bạn là thiết kế chương trình mô phỏng sở thú. (Đừng hứng quá — ta không viết code thật, chỉ thiết kế lớp cho các con vật.)

Ta được cho danh sách một số con vật sẽ có trong chương trình, không phải tất cả. Ta biết mỗi con vật được biểu diễn bằng một đối tượng, và các đối tượng di chuyển trong trình mô phỏng, làm đúng việc riêng của nó.

Quan trọng hơn, ta muốn chương trình dễ để lập trình viên khác bảo trì, nghĩa là họ có thể thêm lớp của riêng họ nếu muốn thêm con vật mới.

</template>
</Parallel>

<Parallel>
<template #en>

So what's the first step? Well, before we can talk about specific animals, we need to figure out the general things they have in common-the abstract characteristics that all animals have. Then we can build those characteristics into a class that all animal classes can inherit from.

1 The terms parent, superclass, and base class are often used interchangeably. Also, the terms extend and inherit from mean the same thing. The terms child and subclass are also synonymous, but subclass can also be used as a verb.

Some people use the term "base class" to specifically mean the class at the top of the inheritance tree...but not the VERY top, because every class inherits from Object or a subclass of Object.

</template>
<template #vi>

Vậy bước đầu tiên là gì? Trước khi nói về từng loài cụ thể, ta cần tìm ra đặc điểm chung tổng quát mà mọi con vật đều có. Rồi xây các đặc điểm ấy vào một lớp mà mọi lớp động vật đều kế thừa.

1 Các thuật ngữ parent, superclass và base class thường dùng lẫn lộn. Ngoài ra, extend và inherit from cùng nghĩa. Child và subclass cũng đồng nghĩa, nhưng subclass còn dùng được làm động từ.

Có người dùng "base class" riêng để chỉ lớp trên cùng của cây kế thừa... nhưng không phải ĐỈNH tuyệt đối, vì mọi lớp đều kế thừa từ Object hoặc một lớp con của Object.

</template>
</Parallel>

<h2><span class="hh-en">Look for things the animals have in common.</span> <span class="hh-vi">Tìm điểm chung giữa các con vật.</span></h2>

<Parallel>
<template #en>

Take a look at these six animals. What do a lion, a hippo, a tiger, a cat, a wolf, and a dog have in common? How are they related? You'll need to figure out their relationships so you can come up with a class model that includes all of them.

</template>
<template #vi>

Nhìn sáu con vật này. Sư tử, hà mã, hổ, mèo, sói và chó có gì chung? Chúng liên quan nhau thế nào? Bạn cần tìm ra quan hệ để đưa ra mô hình lớp chứa được tất cả.

</template>
</Parallel>

<figure id="fig-06-031" data-figs="6.31">
  <img src="/figs-vi/ch06/fig-06-031.jpg" alt="Fig. 6.31" />
  <figcaption><strong>Fig. 6.31</strong> Figure from Chapter 6: Inheritance — Look for things the animals have in common.<br><strong>Hình 6.31</strong> Hình từ Chương 6: Tính kế thừa — Tìm điểm chung giữa các con vật.</figcaption>
</figure>

<figure id="fig-06-032" data-figs="6.32">
  <img src="/figs-vi/ch06/fig-06-032.jpg" alt="Fig. 6.32" />
  <figcaption><strong>Fig. 6.32</strong> Figure from Chapter 6: Inheritance — Look for things the animals have in common.<br><strong>Hình 6.32</strong> Hình từ Chương 6: Tính kế thừa — Tìm điểm chung giữa các con vật.</figcaption>
</figure>

<h2><span class="hh-en">Use inheritance to avoid duplicate code in subclasses</span> <span class="hh-vi">Dùng kế thừa để tránh code trùng lặp trong lớp con</span></h2>

<Parallel>
<template #en>

You already know that duplicate code sucks. It's hard to maintain, and always leads to headaches down the road. So let's choose fields and methods for an Animal base class that you only have to write once, and each of the animal subclasses can inherit from them. Let's start with the public fields:

- ≥ ≥ Picture: an image that you can put into a PictureBox.
- ≥ ≥ Food: the type of food this animal eats. Right now, there can be only two values: meat and grass.
- ≥ ≥ Hunger: an int representing the hunger level of the animal. It changes depending on when (and how much) the animal eats.
- ≥ ≥ Boundaries: a reference to a class that stores the height, width, and location of the pen that the animal will roam around in.

</template>
<template #vi>

Bạn đã biết code trùng lặp rất tệ: khó bảo trì, luôn gây đau đầu về sau. Nên hãy chọn trường và phương thức cho lớp cơ sở Animal chỉ phải viết một lần, và mọi lớp con kế thừa. Bắt đầu với các trường public:

- ≥ ≥ Picture: hình ảnh có thể đưa vào PictureBox.
- ≥ ≥ Food: loại thức ăn con vật này ăn. Hiện chỉ có hai giá trị: thịt và cỏ.
- ≥ ≥ Hunger: int thể hiện mức đói, thay đổi tùy lúc và lượng ăn.
- ≥ ≥ Boundaries: tham chiếu tới lớp lưu chiều cao, rộng và vị trí của chuồng con vật đi lại.

</template>
</Parallel>

<Parallel>
<template #en>

- ≥ ≥ Location: the X and Y coordinates where the animal is standing.

In addition, the Animal class has four methods the animals can inherit:

- ≥ ≥ MakeNoise(): a method to let the animal make a sound.
- ≥ ≥ Eat(): behavior for when the animal encounters its preferred food.
- ≥ ≥ Sleep(): a method to make the animal lie down and take a nap.
- ≥ ≥ Roam(): the animals like to wander around their pens in the zoo.

</template>
<template #vi>

- ≥ ≥ Location: tọa độ X, Y con vật đang đứng.

Ngoài ra lớp Animal có bốn phương thức để các con vật kế thừa:

- ≥ ≥ MakeNoise(): để con vật kêu.
- ≥ ≥ Eat(): hành vi khi gặp đồ ăn ưa thích.
- ≥ ≥ Sleep(): nằm ngủ một chút.
- ≥ ≥ Roam(): con vật thích đi lang thang trong chuồng.

</template>
</Parallel>

<h2><span class="hh-en">Build a base class to give the animals everything they have in common. 2</span> <span class="hh-vi">Xây lớp cơ sở chứa mọi thứ các con vật có chung. 2</span></h2>

<Parallel>
<template #en>

The fields, properties, and methods in the base class will give all of the animals that inherit from it a common state and behavior. They're all animals, so it makes sense to call the base class Animal.

</template>
<template #vi>

Các trường, thuộc tính và phương thức trong lớp cơ sở cấp cho mọi con vật kế thừa cùng một trạng thái và hành vi. Tất cả đều là động vật, nên gọi lớp cơ sở là Animal rất hợp lý.

</template>
</Parallel>

<h2><span class="hh-en">Animal</span> <span class="hh-vi">Animal</span></h2>

<Parallel>
<template #en>

Picture Food Hunger Boundaries Location MakeNoise()

Eat()

Sleep()

Roam()

</template>
<template #vi>

Picture Food Hunger Boundaries Location MakeNoise()

Eat()

Sleep()

Roam()

</template>
</Parallel>

<figure id="fig-06-033" data-figs="6.33">
  <img src="/figs-vi/ch06/fig-06-033.jpg" alt="Fig. 6.33" />
  <figcaption><strong>Fig. 6.33</strong> Figure from Chapter 6: Inheritance — Animal<br><strong>Hình 6.33</strong> Hình từ Chương 6: Tính kế thừa — Animal</figcaption>
</figure>

<h2><span class="hh-en">Different animals make different noises</span> <span class="hh-vi">Mỗi loài kêu khác nhau</span></h2>

<Parallel>
<template #en>

Lions roar, dogs bark, and as far as we know hippos don't make any sound at all. Each of the classes that inherit from Animal will have a MakeNoise() method, but each of those methods will work a different way and will have different code. When a subclass changes the behavior of one of the methods that it inherited, we say that it overrides the method.

3 Just because a property or a method is in the Animal base class, that doesn't mean every subclass has to use it the same way…or at all!

</template>
<template #vi>

Sư tử gầm, chó sủa, còn hà mã theo như ta biết thì chẳng kêu tí nào. Mỗi lớp kế thừa Animal sẽ có phương thức MakeNoise(), nhưng mỗi cái làm khác đi với code riêng. Khi lớp con thay đổi hành vi của một phương thức kế thừa, ta nói nó ghi đè (override) phương thức đó.

3 Chỉ vì một thuộc tính hay phương thức nằm trong lớp cơ sở Animal không có nghĩa là mọi lớp con phải dùng nó cùng cách… hoặc dùng nó.

</template>
</Parallel>

<h2><span class="hh-en">Figure out what each animal does that the Animal class does differently-or not at all.</span> <span class="hh-vi">Xem mỗi con vật làm gì khác lớp Animal — hoặc hoàn toàn không có.</span></h2>

<Parallel>
<template #en>

What does each type of animal do that all the other animals don't? Dogs eat dog food, so the dog's Eat() method will need to override the Animal.Eat() method. Hippos swim, so a hippo will have a Swim() method that isn't in the Animal class at all.

</template>
<template #vi>

Mỗi loài làm gì mà các loài khác không làm? Chó ăn thức ăn cho chó, nên Eat() của chó phải ghi đè Animal.Eat(). Hà mã bơi, nên hà mã có Swim() mà lớp Animal hoàn toàn không có.

</template>
</Parallel>

<figure id="fig-06-034" data-figs="6.34">
  <img src="/figs-vi/ch06/fig-06-034.jpg" alt="Fig. 6.34" />
  <figcaption><strong>Fig. 6.34</strong> Figure from Chapter 6: Inheritance — Figure out what each animal does that the Animal class does differently-or not at all.<br><strong>Hình 6.34</strong> Hình từ Chương 6: Tính kế thừa — Xem mỗi con vật làm gì khác lớp Animal — hoặc hoàn toàn không có.</figcaption>
</figure>

<h2><span class="hh-en">Think about what you need to override</span> <span class="hh-vi">Nghĩ xem cần ghi đè những gì</span></h2>

<Parallel>
<template #en>

Every animal needs to eat. But a dog might take little bites of meat, while a hippo eats huge mouthfuls of grass. So what would the code for that behavior look like? Both the dog and the hippo would override the Eat() method. The hippo's method would have it consume, say, 20 pounds of hay each time it was called. The dog's Eat() method, on the other hand, would reduce the zoo's food supply by one 12-ounce can of dog food.

So when you've got a subclass that inherits from a base class, it must inherit all of the base class's behaviors… but you can modify them in the subclass so they're not performed exactly the same way. That's what overriding is all about.

</template>
<template #vi>

Con vật nào cũng cần ăn. Nhưng chó có thể nhấm từng miếng thịt, còn hà mã ngốn một miếng cỏ khổng lồ. Code cho hành vi đó thế nào? Cả chó và hà mã đều ghi đè Eat(). Eat() của hà mã mỗi lần gọi tiêu thụ, nói, 20 pound cỏ khô. Eat() của chó thì trừ khỏi kho thức ăn sở thú một lon 12 ounce.

Nên khi có lớp con kế thừa lớp cơ sở, nó bắt buộc kế thừa mọi hành vi của lớp cơ sở… nhưng có thể chỉnh lại trong lớp con cho khác đi. Đó chính là ý nghĩa của ghi đè.

</template>
</Parallel>

<h2><span class="hh-en">Animal</span> <span class="hh-vi">Animal</span></h2>

<Parallel>
<template #en>

Picture Food Hunger Boundaries Location MakeNoise() Eat() Sleep() Roam()

</template>
<template #vi>

Picture Food Hunger Boundaries Location MakeNoise() Eat() Sleep() Roam()

</template>
</Parallel>

<figure id="fig-06-035" data-figs="6.35">
  <img src="/figs-vi/ch06/fig-06-035.jpg" alt="Fig. 6.35" />
  <figcaption><strong>Fig. 6.35</strong> Figure from Chapter 6: Inheritance — Animal<br><strong>Hình 6.35</strong> Hình từ Chương 6: Tính kế thừa — Animal</figcaption>
</figure>

<figure id="fig-06-036" data-figs="6.36">
  <img src="/figs-vi/ch06/fig-06-036.jpg" alt="Fig. 6.36" />
  <figcaption><strong>Fig. 6.36</strong> Figure from Chapter 6: Inheritance — Animal<br><strong>Hình 6.36</strong> Hình từ Chương 6: Tính kế thừa — Animal</figcaption>
</figure>

<Parallel>
<template #en>

We already know that some animals will override the MakeNoise() and Eat() methods. Which animals will override Sleep() or Roam()? Will any of them? What about the properties-which animals will override some properties?

</template>
<template #vi>

Ta đã biết vài con vật sẽ ghi đè MakeNoise() và Eat(). Con nào sẽ ghi đè Sleep() hay Roam()? Có con nào không? Còn thuộc tính — con nào sẽ ghi đè một vài thuộc tính?

</template>
</Parallel>

<h2><span class="hh-en">Think about how to group the animals</span> <span class="hh-vi">Nghĩ cách nhóm các con vật</span></h2>

<Parallel>
<template #en>

Aged Vermont cheddar is a kind of cheese, which is a dairy product, which is a kind of food, and a good class model for food would represent that. Lucky for us, C# gives us an easy way to do it. You can create a chain of classes that inherit from each other, starting with the topmost base class and working down. So you could have a Food class, with a subclass called DairyProduct that serves as the base class for Cheese, which has a subclass called Cheddar, which is what AgedVermontCheddar inherits from.

</template>
<template #vi>

Phô mai Cheddar Vermont ủ lâu là một loại phô mai, phô mai là sản phẩm sữa, sản phẩm sữa là một loại thực phẩm — mô hình lớp tốt cho đồ ăn nên phản ánh điều đó. May là C# cho ta cách dễ làm. Bạn tạo chuỗi lớp kế thừa nhau, từ lớp cơ sở cao nhất đi xuống. Như có lớp Food, lớp con DairyProduct làm cơ sở cho Cheese, lớp con Cheddar, rồi AgedVermontCheddar kế thừa từ Cheddar.

</template>
</Parallel>

<h2><span class="hh-en">Look for classes that have a lot in common. 4</span> <span class="hh-vi">Tìm những lớp có nhiều điểm chung. 4</span></h2>

<figure id="fig-06-037" data-figs="6.37">
  <img src="/figs-vi/ch06/fig-06-037.jpg" alt="Fig. 6.37" />
  <figcaption><strong>Fig. 6.37</strong> Figure from Chapter 6: Inheritance — Look for classes that have a lot in common. 4<br><strong>Hình 6.37</strong> Hình từ Chương 6: Tính kế thừa — Tìm những lớp có nhiều điểm chung. 4</figcaption>
</figure>

<h2><span class="hh-en">Create the class hierarchy</span> <span class="hh-vi">Tạo hệ thống phân cấp lớp</span></h2>

<figure id="fig-06-038" data-figs="6.38">
  <img src="/figs-vi/ch06/fig-06-038.jpg" alt="Fig. 6.38" />
  <figcaption><strong>Fig. 6.38</strong> Figure from Chapter 6: Inheritance — Create the class hierarchy<br><strong>Hình 6.38</strong> Hình từ Chương 6: Tính kế thừa — Tạo hệ thống phân cấp lớp</figcaption>
</figure>

<h2><span class="hh-en">Every subclass extends its base class</span> <span class="hh-vi">Mỗi lớp con mở rộng lớp cơ sở của nó</span></h2>

<Parallel>
<template #en>

You're not limited to the methods that a subclass inherits from its base class…but you already know that! After all, you've been building your own classes all along. When you add inheritance to a class, what you're doing is taking the class you've already built and extending it by adding all of the fields, properties, and methods in the base class. So if you wanted to add a Fetch() method to Dog, that's perfectly normal. It won't inherit or override anything-only Dog objects will have that method, and it won't end up in Wolf, Canine, Animal, Hippo, or any other class.

</template>
<template #vi>

Bạn không bị giới hạn ở những phương thức lớp con kế thừa từ lớp cơ sở… và bạn đã biết điều đó rồi! Sau cùng, bạn vẫn tự xây lớp từ đầu. Khi thêm kế thừa vào lớp, bạn đang lấy lớp đã xây và mở rộng bằng mọi trường, thuộc tính, phương thức của lớp cơ sở. Nên muốn thêm Fetch() vào Dog thì hoàn toàn bình thường. Nó không kế thừa hay ghi đè gì — chỉ đối tượng Dog có phương thức ấy, và nó không xuất hiện trong Wolf, Canine, Animal, Hippo hay lớp nào khác.

</template>
</Parallel>

<h2><span class="hh-en">hi-er-ar-chy, noun.</span> <span class="hh-vi">hi-er-ar-chy, danh từ.</span></h2>

<Parallel>
<template #en>

an arrangement or classification in which groups or things are ranked one above the other. The president of Dynamco had worked his way up from the mailroom to the top of the corporate hierarchy.

</template>
<template #vi>

sự sắp xếp hay phân loại mà các nhóm hoặc sự vật được xếp trên dưới nhau. Chủ tịch Dynamco đã leo từ phòng thư lên tới đỉnh của hệ thống phân cấp công ty.

</template>
</Parallel>

<figure id="fig-06-039" data-figs="6.39">
  <img src="/figs-vi/ch06/fig-06-039.jpg" alt="Fig. 6.39" />
  <figcaption><strong>Fig. 6.39</strong> Figure from Chapter 6: Inheritance — hi-er-ar-chy, noun.<br><strong>Hình 6.39</strong> Hình từ Chương 6: Tính kế thừa — hi-er-ar-chy, danh từ.</figcaption>
</figure>

<h2><span class="hh-en">Use a colon to inherit from a base class</span> <span class="hh-vi">Dùng dấu hai chấm để kế thừa từ lớp cơ sở</span></h2>

<Parallel>
<template #en>

When you're writing a class, you use a colon (:) to have it inherit from a base class. That makes it a subclass, and gives it all of the fields, properties, and methods of the class it inherits from.

</template>
<template #vi>

Khi viết lớp, bạn dùng dấu hai chấm (:) để kế thừa từ lớp cơ sở. Điều đó biến nó thành lớp con và cấp cho nó mọi trường, thuộc tính, phương thức của lớp được kế thừa.

</template>
</Parallel>

<figure id="fig-06-040" data-figs="6.40">
  <img src="/figs-vi/ch06/fig-06-040.jpg" alt="Fig. 6.40" />
  <figcaption><strong>Fig. 6.40</strong> Figure from Chapter 6: Inheritance — Use a colon to inherit from a base class<br><strong>Hình 6.40</strong> Hình từ Chương 6: Tính kế thừa — Dùng dấu hai chấm để kế thừa từ lớp cơ sở</figcaption>
</figure>

<Parallel>
<template #en>

tweety is an instance of Bird, so it's got the Bird methods and fields as usual. public int NumberOfLegs; public void Eat() { // code to make it eat } } The Bird class uses a colon to inherit from the Vertebrate class. This means that it inherits all of the fields, properties, and methods from Vertebrate.

When a subclass inherits from a base class, all of the fields, properties, and methods in the base class are automatically added to the subclass.

You inherit a class by adding a colon to the end of the class declaration, followed by the base class to inherit from.

Since the Bird class inherits from Vertebrate, every instance of Bird also has the fields and methods defined in the Vertebrate class.

</template>
<template #vi>

tweety là instance của Bird nên có phương thức và trường của Bird như thường. public int NumberOfLegs; public void Eat() { // code to make it eat } } Lớp Bird dùng dấu hai chấm để kế thừa từ Vertebrate, nghĩa là kế thừa mọi trường, thuộc tính và phương thức từ Vertebrate.

Khi lớp con kế thừa lớp cơ sở, mọi trường, thuộc tính, phương thức trong lớp cơ sở tự động được thêm vào lớp con.

Bạn kế thừa lớp bằng cách thêm dấu hai chấm vào cuối khai báo lớp, rồi tên lớp cơ sở.

Vì Bird kế thừa từ Vertebrate, mọi instance Bird cũng có các trường và phương thức định nghĩa trong Vertebrate.

</template>
</Parallel>

```
class Bird : Vertebrate { public double Wingspan; public void Fly() { // code to make the bird fly } } public button1_Click(object sender, EventArgs e) { Bird tweety = new Bird(); tweety.Wingspan = 7.5; tweety.Fly(); tweety.NumberOfLegs = 2; tweety.Eat();
```

<Parallel>
<template #en>

} Q: Why does the arrow point up, from the subclass to the base class? Wouldn't the diagram look better with the arrow pointing down instead?

A: It might look better, but it wouldn't be as accurate. When you set up a class to inherit from another one, you build that relationship into the subclass-the base class remains the same. And that makes sense when you think about it from the perspective of the base class.

Its behavior is completely unchanged when you add a class that inherits from it. The base class isn't even aware of this new class that inherited from it. Its methods, fields, and properties remain entirely intact. But the subclass definitely changes its behavior. Every instance of the subclass automatically gets all of the properties, fields, and methods from the base class, and it all happens just by adding a colon. That's why you draw the arrow on your diagram so that it's part of the subclass, and points to the base class that it inherits from.

class Vertebrate {

</template>
<template #vi>

} Hỏi: Sao mũi tên lại chỉ lên, từ lớp con tới lớp cơ sở? Sơ đồ có đẹp hơn nếu mũi tên chỉ xuống không?

Đ: Có thể đẹp hơn, nhưng không chính xác bằng. Khi cho lớp kế thừa lớp khác, bạn xây quan hệ ấy vào trong lớp con — lớp cơ sở vẫn không đổi. Nhìn từ phía lớp cơ sở thì điều đó hợp lý.

Hành vi của nó hoàn toàn không đổi khi bạn thêm lớp kế thừa từ nó. Lớp cơ sở thậm chí chẳng hay biết có lớp mới kế thừa mình. Phương thức, trường, thuộc tính của nó nguyên vẹn. Nhưng lớp con thì chắc chắn thay đổi: mọi instance tự động nhận toàn bộ thuộc tính, trường, phương thức từ lớp cơ sở, chỉ bằng một dấu hai chấm. Đó là lý do mũi tên vẽ như một phần của lớp con và chỉ tới lớp cơ sở nó kế thừa.

class Vertebrate {

</template>
</Parallel>

<figure id="fig-06-041" data-figs="6.41">
  <img src="/figs-vi/ch06/fig-06-041.jpg" alt="Fig. 6.41" />
  <figcaption><strong>Fig. 6.41</strong> Figure from Chapter 6: Inheritance — Use a colon to inherit from a base class<br><strong>Hình 6.41</strong> Hình từ Chương 6: Tính kế thừa — Dùng dấu hai chấm để kế thừa từ lớp cơ sở</figcaption>
</figure>

<figure id="fig-06-042" data-figs="6.42">
  <img src="/figs-vi/ch06/fig-06-042.jpg" alt="Fig. 6.42" />
  <figcaption><strong>Fig. 6.42</strong> Figure from Chapter 6: Inheritance — Use a colon to inherit from a base class<br><strong>Hình 6.42</strong> Hình từ Chương 6: Tính kế thừa — Dùng dấu hai chấm để kế thừa từ lớp cơ sở</figcaption>
</figure>

<figure id="fig-06-043" data-figs="6.43">
  <img src="/figs-vi/ch06/fig-06-043.jpg" alt="Fig. 6.43" />
  <figcaption><strong>Fig. 6.43</strong> Figure from Chapter 6: Inheritance — Use a colon to inherit from a base class<br><strong>Hình 6.43</strong> Hình từ Chương 6: Tính kế thừa — Dùng dấu hai chấm để kế thừa từ lớp cơ sở</figcaption>
</figure>

<h2><span class="hh-en">We know that inheritance adds the base class fields, properties, and methods to the subclass…</span> <span class="hh-vi">Ta biết kế thừa thêm trường, thuộc tính và phương thức của lớp cơ sở vào lớp con…</span></h2>

<figure id="fig-06-044" data-figs="6.44">
  <img src="/figs-vi/ch06/fig-06-044.jpg" alt="Fig. 6.44" />
  <figcaption><strong>Fig. 6.44</strong> Figure from Chapter 6: Inheritance — We know that inheritance adds the base class fields, properties, and methods to the subclass…<br><strong>Hình 6.44</strong> Hình từ Chương 6: Tính kế thừa — Ta biết kế thừa thêm trường, thuộc tính và phương thức của lớp cơ sở vào lớp con…</figcaption>
</figure>

<h2><span class="hh-en">A subclass can override methods to change or replace methods it inherited</span> <span class="hh-vi">Lớp con có thể ghi đè phương thức để thay đổi hoặc thay thế phương thức kế thừa</span></h2>

<Parallel>
<template #en>

Sometimes you've got a subclass that you'd like to inherit most of the behaviors from the base class, but not all of them. When you want to change the behaviors that a class has inherited, you can override the methods.

</template>
<template #vi>

Đôi khi bạn có lớp con muốn kế thừa hầu hết hành vi từ lớp cơ sở, nhưng không phải tất cả. Khi muốn thay đổi hành vi đã kế thừa, bạn ghi đè phương thức.

</template>
</Parallel>

<h2><span class="hh-en">Add the virtual keyword to the method in the base class.</span> <span class="hh-vi">Thêm từ khóa virtual vào phương thức trong lớp cơ sở.</span></h2>

<Parallel>
<template #en>

A subclass can only override a method if it's marked with the virtual keyword, which tells C# to allow the subclass to override methods.

</template>
<template #vi>

Lớp con chỉ ghi đè được phương thức nếu phương thức đó được đánh dấu virtual — từ khóa báo cho C# cho phép lớp con ghi đè.

</template>
</Parallel>

```
class Bird { public virtual void Fly() { // code to make the bird fly } }
```

<Parallel>
<template #en>

Adding the virtual keyword to the Fly() method tells C# that a subclass is allowed to override it.

</template>
<template #vi>

Thêm virtual vào Fly() báo cho C# rằng lớp con được phép ghi đè nó.

</template>
</Parallel>

<h2><span class="hh-en">Add a method with the same name to the derived class.</span> <span class="hh-vi">Thêm phương thức cùng tên vào lớp dẫn xuất.</span></h2>

<Parallel>
<template #en>

You'll need to have exactly the same signature-meaning the same return value and parameters-and you'll need to use the override keyword in the declaration.

</template>
<template #vi>

Bạn cần đúng cùng chữ ký — tức cùng giá trị trả về và tham số — và dùng từ khóa override trong khai báo.

</template>
</Parallel>

```
class Penguin : Bird { public override void Fly() { an identical method to the subclass
```

<Parallel>
<template #en>

To override the Fly() method, add and use the override keyword.

MessageBox.Show("Penguins can't fly!")

Use the override keyword to add a method to your subclass that replaces one that it inherited. Before you can override a method, you need to mark it virtual in the base class.

} When you override a method, your new method needs to have exactly the same signature as the method in the base class it's overriding. In this case, that means it needs to be called Fly, return void, and have no parameters.

}

</template>
<template #vi>

Để ghi đè Fly(), thêm và dùng override. / MessageBox.Show("Penguins can't fly!")

Dùng override thêm phương thức vào lớp con thay thế phương thức kế thừa. Trước khi ghi đè, phải đánh dấu virtual trong lớp cơ sở.

} Khi ghi đè, phương thức mới phải có đúng chữ ký với phương thức bị ghi đè. Ở đây là tên Fly, trả về void, không tham số.

}

</template>
</Parallel>

<h2><span class="hh-en">Any place where you can use a base class, you can use one of its subclasses instead</span> <span class="hh-vi">Bất cứ chỗ nào dùng được lớp cơ sở, bạn đều dùng thay một lớp con của nó</span></h2>

<Parallel>
<template #en>

One of the most useful things you can do with inheritance is use a subclass in place of the base class it inherits from. So if your Recipe() method takes a Cheese object and you've got an AgedVermontCheddar class that inherits from Cheese, then you can pass an instance of AgedVermontCheddar to the Recipe() method. Recipe() only has access to the fields, properties, and methods that are part of the Cheese class, though-it doesn't have access to anything specific to AgedVermontCheddar.

- 1
- You could pass a sandwich to the method-but you could also pass a BLT. Since a BLT is a kind of sandwich, we set it up so that it inherits from the Sandwich class: 2
- You can always move down the class diagram-a reference variable can always be set equal to an instance of one of its subclasses. But you can't move up the class diagram. 3

</template>
<template #vi>

Một trong những điều hữu ích nhất của kế thừa là dùng lớp con thay cho lớp cơ sở nó kế thừa. Nên nếu Recipe() nhận Cheese và bạn có lớp AgedVermontCheddar kế thừa từ Cheese, bạn truyền instance AgedVermontCheddar vào Recipe() được. Tuy Recipe() chỉ truy cập trường, thuộc tính, phương thức thuộc Cheese — không thấy gì riêng của AgedVermontCheddar.

- 1
- Bạn truyền một ổ sandwich vào phương thức — hoặc cũng truyền được BLT. Vì BLT là một loại sandwich, ta cho nó kế thừa Sandwich: 2
- Bạn luôn đi xuống được trên sơ đồ lớp — biến tham chiếu luôn gán được instance của một lớp con. Nhưng không đi lên ngược được. 3

</template>
</Parallel>

```
public void SandwichAnalyzer(Sandwich specimen) { int calories = specimen.CountCalories(); UpdateDietPlan(calories); PerformBreadCalculations(specimen.SlicesOfBread, specimen.Toasted); } Let's say we have a method to analyze Sandwich objects: AddSideOfFries()
```

```
public button1_Click(object sender, EventArgs e) { We'll talk about this more in the next chapter!
```

```
BLT myBLT = new BLT(); SandwichAnalyzer(myBLT); }
```

```
public button2_Click(object sender, EventArgs e) { Sandwich mySandwich = new Sandwich(); BLT myBLT = new BLT(); Sandwich someRandomSandwich = myBLT; BLT anotherBLT = mySandwich; // <--- THIS WON'T COMPILE!!! } You can assign myBLT to any Sandwich variable because a BLT is a kind of sandwich. But you can't assign mySandwich to a BLT variable, because not every sandwich is a BLT! That's why this last line will cause an error.
```

<figure id="fig-06-045" data-figs="6.45">
  <img src="/figs-vi/ch06/fig-06-045.jpg" alt="Fig. 6.45" />
  <figcaption><strong>Fig. 6.45</strong> Figure from Chapter 6: Inheritance — Any place where you can use a base class, you can use one of its subclasses instead<br><strong>Hình 6.45</strong> Hình từ Chương 6: Tính kế thừa — Bất cứ chỗ nào dùng được lớp cơ sở, bạn đều dùng thay một lớp con của nó</figcaption>
</figure>

<figure id="fig-06-046" data-figs="6.46">
  <img src="/figs-vi/ch06/fig-06-046.jpg" alt="Fig. 6.46" />
  <figcaption><strong>Fig. 6.46</strong> Figure from Chapter 6: Inheritance — Any place where you can use a base class, you can use one of its subclasses instead<br><strong>Hình 6.46</strong> Hình từ Chương 6: Tính kế thừa — Bất cứ chỗ nào dùng được lớp cơ sở, bạn đều dùng thay một lớp con của nó</figcaption>
</figure>

<h2><span class="hh-en">Instructions:</span> <span class="hh-vi">Hướng dẫn:</span></h2>

<Parallel>
<template #en>

1. Fill in the four blanks in the code.

2. Match the code candidates to the output.

</template>
<template #vi>

1. Điền vào bốn chỗ trống trong code.

2. Ghép ứng viên code với kết quả.

</template>
</Parallel>

```
class A { public int ivar = 7; public ___________ string m1() { return "A's m1, "; } public string m2() { return "A's m2, "; } public ___________ string m3() { return "A's m3, "; } } class B : A { public ___________ string m1() { return "B's m1, "; } }
```

<h2><span class="hh-en">Code candidates: q += b.m1(); q += c.m2(); q += a.m3(); q += c.m1(); q += c.m2(); q += c.m3(); q += a.m1(); q += b.m2(); q += c.m3(); q += a2.m1(); q += a2.m2(); q += a2.m3(); } } } }</span> <span class="hh-vi">Ứng viên code: q += b.m1(); q += c.m2(); q += a.m3(); q += c.m1(); q += c.m2(); q += c.m3(); q += a.m1(); q += b.m2(); q += c.m3(); q += a2.m1(); q += a2.m2(); q += a2.m3(); } } } }</span></h2>

<Parallel>
<template #en>

A short C# program is listed below. One block of the program is missing! Your challenge is to match the candidate block of code (on the left) with the output-what's in the message box that the program pops up-that you'd see if the block were inserted. Not all the lines of output will be used, and some of the lines of output might be used more than once. Draw lines connecting the candidate blocks of code with their matching output.

</template>
<template #vi>

Một chương trình C# ngắn dưới đây bị thiếu một khối! Thử thách của bạn là ghép khối code ứng viên (bên trái) với kết quả — nội dung hộp thông báo hiện ra — nếu chèn khối ấy vào. Không phải dòng kết quả nào cũng dùng, và có dòng có thể dùng nhiều lần. Vẽ đường nối từng khối code với kết quả tương ứng.

</template>
</Parallel>

<figure id="fig-06-047" data-figs="6.47">
  <img src="/figs-vi/ch06/fig-06-047.jpg" alt="Fig. 6.47" />
  <figcaption><strong>Fig. 6.47</strong> Figure from Chapter 6: Inheritance — Code candidates: q += b.m1(); q += c.m2(); q += a.m3(); q += c.m1(); q += c.m2(); q += c.m3(); q += a.m1();...<br><strong>Hình 6.47</strong> Hình từ Chương 6: Tính kế thừa — Ứng viên code: q += b.m1(); q += c.m2(); q += a.m3(); q += c.m1(); q += c.m2(); q += c.m3(); q += a.m1(); q += b.m2(); q += c.m3(); q += a2.m1(); q += a2.m2(); q += a2.m3(); } } } }</figcaption>
</figure>

<h2><span class="hh-en">Output:</span> <span class="hh-vi">Kết quả:</span></h2>

```
A's m1, A's m2, C's m3, 6 B's m1, A's m2, A's m3, A's m1, B's m2, C's m3, 6 B's m1, A's m2, C's m3, 13 B's m1, C's m2, A's m3, A's m1, B's m2, A's m3, B's m1, A's m2, C's m3, 6 A's m1, A's m2, C's m3, 13
```

<Parallel>
<template #en>

Mixed Messages a = 6;

56 b = 5;

11 a = 5;

65

</template>
<template #vi>

Mixed Messages a = 6;

56 b = 5;

11 a = 5;

65

</template>
</Parallel>

<figure id="fig-06-048" data-figs="6.48">
  <img src="/figs-vi/ch06/fig-06-048.jpg" alt="Fig. 6.48" />
  <figcaption><strong>Fig. 6.48</strong> Figure from Chapter 6: Inheritance — Output:<br><strong>Hình 6.48</strong> Hình từ Chương 6: Tính kế thừa — Kết quả:</figcaption>
</figure>

<figure id="fig-06-049" data-figs="6.49">
  <img src="/figs-vi/ch06/fig-06-049.jpg" alt="Fig. 6.49" />
  <figcaption><strong>Fig. 6.49</strong> Figure from Chapter 6: Inheritance — Output:<br><strong>Hình 6.49</strong> Hình từ Chương 6: Tính kế thừa — Kết quả:</figcaption>
</figure>

<Parallel>
<template #en>

You can always substitute a reference to a subclass in place of a base class. In other words, you can always use something more specific in place of something more general-so if you've got a line of code that asks for a Canine, you can send it a reference to a Dog. So this line of code:

</template>
<template #vi>

Bạn luôn thay được tham chiếu tới lớp con ở vị trí cần lớp cơ sở. Nói cách khác, luôn dùng được thứ cụ thể hơn thay thứ tổng quát hơn — nên nếu dòng code cần Canine, bạn gửi tham chiếu tới Dog được. Nên dòng này:

</template>
</Parallel>

```
A a2 = new C();
```

<Parallel>
<template #en>

means that you're instantiating a new C object, and then creating an A reference called a2 and pointing it at that object. Names like A, a2, and C make for a good puzzle, but they're a little hard to understand. Here are a few lines that follow the same pattern, but have names that you can understand:

</template>
<template #vi>

nghĩa là bạn khởi tạo đối tượng C mới, rồi tạo tham chiếu A tên a2 trỏ tới nó. Tên A, a2, C hợp làm câu đố, nhưng hơi khó hiểu. Đây là vài dòng cùng mẫu nhưng tên dễ hiểu hơn:

</template>
</Parallel>

```
Sandwich mySandwich = new BLT();
```

```
Cheese ingredient= new AgedVermontCheddar(); Songbird tweety = new NorthernMockingbird();
```

```
q += b.m1(); q += c.m2(); q += a.m3(); q += c.m1(); q += c.m2(); q += c.m3(); q += a.m1(); q += b.m2(); q += c.m3(); q += a2.m1(); q += a2.m2(); q += a2.m3(); A's m1, A's m2, C's m3, 6 B's m1, A's m2, A's m3, A's m1, B's m2, C's m3, 6 B's m1, A's m2, C's m3, 13 B's m1, C's m2, A's m3, A's m1, B's m2, A's m3, B's m1, A's m2, C's m3, 6 A's m1, A's m2, C's m3, 13 } } } } public ___________ string m1() { public ___________ string m3() { class B : A { public ___________ string m1() { ... class C : B { public ___________ string m3() { override override a = 6; 56 b = 5; 11 a = 5; 65 Messages
```

<h2><span class="hh-en">Pool Puzzle Solution</span> <span class="hh-vi">Đáp án Câu đố hồ bơi</span></h2>

<figure id="fig-06-050" data-figs="6.50">
  <img src="/figs-vi/ch06/fig-06-050.jpg" alt="Fig. 6.50" />
  <figcaption><strong>Fig. 6.50</strong> Figure from Chapter 6: Inheritance — Pool Puzzle Solution<br><strong>Hình 6.50</strong> Hình từ Chương 6: Tính kế thừa — Đáp án Câu đố hồ bơi</figcaption>
</figure>

<Parallel>
<template #en>

} 264 Chapter 6 class Rowboat:

Boat { public string rowTheBoat() { return "stroke natasha";

} } class Boat { private int length ; public void setLength ( int len ) { length = len;

</template>
<template #vi>

} 264 Chương 6 class Rowboat:

Boat { public string rowTheBoat() { return "stroke natasha";

} } class Boat { private int length ; public void setLength ( int len ) { length = len;

</template>
</Parallel>

```
class TestBoats { public static void Main(){ string xyz = ""; Boat b1 = new Boat(); Sailboat b2 = new Sailboat (); Rowboat b3 = new Rowboat(); b2.setLength(32); xyz = b1. move (); xyz += b3. move (); xyz += b2 .move(); System.Windows.Forms.MessageBox.Show(xyz); } } class Sailboat : Boat { public override string move () { return " hoist sail "; } }
```

<Parallel>
<template #en>

} public int getLength() { return length ;

} public virtual string move() { return " drift ";

} Q: About the entry point that you pointed out in the Pool Puzzle-does this mean I can have a program that doesn't have a Form1 form?

A: Yes. When you create a new Windows Application project, the IDE creates all the files for that project for you, including Program.cs (which contains a static class with an entry point) and Form1.cs (which contains an empty form called Form1).

Try this: instead of creating a new Windows Application project, create an empty project by selecting Empty Project instead of Windows Application when you create a new project in the IDE. Then add a class file to it in the Solution Explorer and type in everything in the Pool Puzzle solution. Since your program uses a message box, you need to add a reference by right-clicking on References in the Solution Explorer, selecting Add Reference, and choosing System.Windows.Forms. (That's another thing the IDE does for you automatically when you create a Windows Application.) Finally, select Properties from the Project menu and choose the Windows Application output type. Now run it…you'll see the results! Congratulations, you just created a C# program from scratch.

</template>
<template #vi>

} public int getLength() { return length ;

} public virtual string move() { return " drift ";

} Hỏi: Về điểm vào bạn chỉ trong Pool Puzzle — có nghĩa là mình có thể có chương trình không có biểu mẫu Form1 không?

Đ: Có. Khi tạo dự án Windows Application mới, IDE tạo mọi tệp cho dự án đó, gồm Program.cs (chứa lớp static có điểm vào) và Form1.cs (chứa biểu mẫu trống Form1).

Thử này: thay vì tạo Windows Application, chọn Empty Project khi tạo dự án mới. Rồi thêm tệp lớp trong Solution Explorer và gõ toàn bộ nội dung lời giải Pool Puzzle. Vì chương trình dùng hộp thông báo, bạn thêm tham chiếu bằng nhấp chuột phải References → Add Reference → System.Windows.Forms. (Đó cũng là thứ IDE tự làm khi tạo Windows Application.) Cuối cùng chọn Project→Properties, đặt Output type là Windows Application. Giờ chạy… bạn sẽ thấy kết quả! Chúc mừng, bạn vừa tạo chương trình C# từ con số không.

</template>
</Parallel>

<figure id="fig-06-051" data-figs="6.51">
  <img src="/figs-vi/ch06/fig-06-051.jpg" alt="Fig. 6.51" />
  <figcaption><strong>Fig. 6.51</strong> Figure from Chapter 6: Inheritance — Pool Puzzle Solution<br><strong>Hình 6.51</strong> Hình từ Chương 6: Tính kế thừa — Đáp án Câu đố hồ bơi</figcaption>
</figure>

<Parallel>
<template #en>

You can show the Class View page using the View menu, and it's yet another tool the IDE gives you to help you explore C#. It's usually docked in the Solution Explorer window, and it lets you explore the classes in your solution-which can come in very handy.

</template>
<template #vi>

Bạn mở trang Class View qua menu View — đây là công cụ nữa của IDE giúp khám phá C#. Thường nó nằm ghép trong Solution Explorer, cho bạn duyệt các lớp trong solution, rất tiện.

</template>
</Parallel>

<h2><span class="hh-en">Q: Can I inherit from the class that contains the entry point?</span> <span class="hh-vi">Hỏi: Mình có thể kế thừa từ lớp chứa điểm vào không?</span></h2>

<Parallel>
<template #en>

A: Yes. The entry point must be a static method, but that method doesn't have to be in a static class. (Remember, the static keyword means that the class can't be instantiated, but that its methods are available as soon as the program starts. So in the Pool Puzzle program, you can call TestBoats.Main() from any other method without declaring a reference variable or instantiating an object using a new statement.)

</template>
<template #vi>

Đ: Đúng. Điểm vào phải là phương thức static, nhưng phương thức đó không nhất thiết nằm trong lớp static. (Nhớ static nghĩa là lớp không thể khởi tạo, còn phương thức sẵn sàng ngay khi chương trình bắt đầu. Nên trong Pool Puzzle, bạn gọi TestBoats.Main() từ phương thức khác mà không cần khai báo biến tham chiếu hay new.)

</template>
</Parallel>

<h2><span class="hh-en">Q: I still don't get why they're called "virtual" methods-they seem real to me!</span> <span class="hh-vi">Hỏi: Mình vẫn không hiểu sao gọi là phương thức "virtual" (ảo) — với mình nó có vẻ thật đấy chứ!</span></h2>

<Parallel>
<template #en>

A: The name "virtual" has to do with how .NET handles the virtual methods behind the scenes. It uses something called a virtual method table (or vtable). That's a table that .NET uses to keep track of which methods are inherited and which ones have been overridden. Don't worry-you don't need to know how it works to use virtual methods!

Q: What did you mean by only being able to move up the class diagram but not being able to move down?

A: When you've got a diagram with one class that's above another one, the class that's higher up is more abstract than the one that's lower down. More specific or concrete classes (like Shirt or Car) inherit from more abstract ones (like Clothing or Vehicle). When you think about it that way, it's easy to see how if all you need is a vehicle, a car or van or motorcycle will do. But if you need a car, a motorcycle won't be useful to you.

</template>
<template #vi>

Đ: Tên "virtual" liên quan đến cách .NET xử lý phương thức ảo ở bên trong. Nó dùng bảng phương thức ảo (vtable) để theo dõi phương thức nào kế thừa, phương thức nào bị ghi đè. Đừng lo — bạn không cần biết nó hoạt động ra sao mới dùng được!

Hỏi: Ý bạn là chỉ đi xuống được trên sơ đồ lớp chứ không đi lên được là sao?

Đ: Khi có lớp nằm trên lớp kia, lớp trên trừu tượng hơn lớp dưới. Lớp cụ thể hơn (như Shirt hay Car) kế thừa từ lớp trừu tượng hơn (như Clothing hay Vehicle). Nghĩ vậy thì dễ thấy: nếu chỉ cần một phương tiện thì car, van hay motorcycle đều được. Nhưng nếu cần một chiếc car thì motorcycle chẳng giúp gì.

</template>
</Parallel>

<Parallel>
<template #en>

Inheritance works exactly the same way. If you have a method with Vehicle as a parameter, and if the Motorcycle class inherits from the Vehicle class, then you can pass an instance of Motorcycle to the method. But if the method takes Motorcycle as a parameter, you can't pass any Vehicle object, because it may be a Van instance. Then C# wouldn't know what to do when the method tries to access the Handlebars property!

</template>
<template #vi>

Kế thừa cũng vậy. Nếu phương thức nhận Vehicle và Motorcycle kế thừa từ Vehicle, bạn truyền instance Motorcycle vào được. Nhưng nếu phương thức nhận Motorcycle, bạn không truyền bất kỳ Vehicle nào được, vì nó có thể là Van. Khi đó C# chẳng biết làm gì nếu phương thức truy cập Handlebars!

</template>
</Parallel>

<figure id="fig-06-052" data-figs="6.52">
  <img src="/figs-vi/ch06/fig-06-052.jpg" alt="Fig. 6.52" />
  <figcaption><strong>Fig. 6.52</strong> Figure from Chapter 6: Inheritance — Q: I still don't get why they're called "virtual" methods-they seem real to me!<br><strong>Hình 6.52</strong> Hình từ Chương 6: Tính kế thừa — Hỏi: Mình vẫn không hiểu sao gọi là phương thức "virtual" (ảo) — với mình nó có vẻ thật đấy chứ!</figcaption>
</figure>

<Parallel>
<template #en>

You can always pass an instance of a subclass to any method whose parameters expect a class that it extends.

Use the Base Types folder in the Class View to explore a class's inheritance hierarchy.

</template>
<template #vi>

Bạn luôn truyền được instance của lớp con vào phương thức có tham số là lớp mà nó mở rộng.

Dùng thư mục Base Types trong Class View để khám phá hệ thống kế thừa của lớp.

</template>
</Parallel>

<figure id="fig-06-053" data-figs="6.53">
  <img src="/figs-vi/ch06/fig-06-053.jpg" alt="Fig. 6.53" />
  <figcaption><strong>Fig. 6.53</strong> Figure from Chapter 6: Inheritance — Q: I still don't get why they're called "virtual" methods-they seem real to me!<br><strong>Hình 6.53</strong> Hình từ Chương 6: Tính kế thừa — Hỏi: Mình vẫn không hiểu sao gọi là phương thức "virtual" (ảo) — với mình nó có vẻ thật đấy chứ!</figcaption>
</figure>

<Parallel>
<template #en>

Look, I just don't see why I need to use those "virtual" and "override" keywords. If I don't use them, the IDE just gives me a warning, but the warning doesn't actually mean anything...my program still runs! I mean, I'll put the keywords in if it's the "right" thing to do, but it just seems like I'm jumping through hoops for no good reason.

</template>
<template #vi>

Nghe này, tôi thật không hiểu sao cần mấy từ "virtual" và "override". Không dùng thì IDE chỉ cảnh báo, mà cảnh báo chẳng có nghĩa gì… chương trình vẫn chạy! Ý tôi là, tôi sẽ thêm nếu đó là cách "đúng", nhưng cứ như phải nhảy qua mấy vòng lửa vô lý.

</template>
</Parallel>

<h2><span class="hh-en">There's an important reason for virtual and override!</span> <span class="hh-vi">Có lý do quan trọng cho virtual và override!</span></h2>

<Parallel>
<template #en>

The virtual and override keywords aren't just for decoration. They actually make a real difference in how your program works. But don't take our word for it-here's a real example to show you how they work.

Instead of creating a Windows Forms application, you're going to create a new console application instead! This means it won't have a form.

</template>
<template #vi>

virtual và override không chỉ để trang trí. Chúng thực sự tạo khác biệt trong cách chương trình chạy. Nhưng đừng chỉ tin lời chúng tôi — đây là ví dụ thực để bạn thấy.

Thay vì ứng dụng Windows Forms, bạn tạo ứng dụng console mới! Nghĩa là sẽ không có biểu mẫu.

</template>
</Parallel>

<figure id="fig-06-054" data-figs="6.54">
  <img src="/figs-vi/ch06/fig-06-054.jpg" alt="Fig. 6.54" />
  <figcaption><strong>Fig. 6.54</strong> Figure from Chapter 6: Inheritance — There's an important reason for virtual and override!<br><strong>Hình 6.54</strong> Hình từ Chương 6: Tính kế thừa — Có lý do quan trọng cho virtual và override!</figcaption>
</figure>

<h2><span class="hh-en">Create a new console application and add classes. 1</span> <span class="hh-vi">Tạo ứng dụng console mới và thêm các lớp. 1</span></h2>

<Parallel>
<template #en>

Right-click on the project in the Solution Explorer and add classes, just like normal. Add the following five classes: Jewels, Safe, Owner, Locksmith, and JewelThief.

</template>
<template #vi>

Nhấp chuột phải dự án trong Solution Explorer và thêm lớp như thường. Thêm năm lớp: Jewels, Safe, Owner, Locksmith, JewelThief.

</template>
</Parallel>

<h2><span class="hh-en">Add the code for the new classes. 2</span> <span class="hh-vi">Thêm code cho các lớp mới. 2</span></h2>

<Parallel>
<template #en>

Here's the code for the five new classes you added:

Notice how the private keyword hides the contents and combination.

</template>
<template #vi>

Đây là code của năm lớp mới:

Chú ý private giấu nội dung và mật mã.

</template>
</Parallel>

```
class Safe { private Jewels contents = new Jewels(); private string safeCombination = "12345"; public Jewels Open(string combination) { if (combination == safeCombination) return contents; else return null; } public void PickLock(Locksmith lockpicker) { lockpicker.WriteDownCombination(safeCombination); } } class Jewels { public string Sparkle() { return "Sparkle, sparkle!"; } } A Safe object keeps a Jewels reference in its contents field. It doesn't return that reference unless Open() is called with the right combination.
```

<figure id="fig-06-055" data-figs="6.55">
  <img src="/figs-vi/ch06/fig-06-055.jpg" alt="Fig. 6.55" />
  <figcaption><strong>Fig. 6.55</strong> Figure from Chapter 6: Inheritance — Add the code for the new classes. 2<br><strong>Hình 6.55</strong> Hình từ Chương 6: Tính kế thừa — Thêm code cho các lớp mới. 2</figcaption>
</figure>

<h2><span class="hh-en">Console applications don't use forms</span> <span class="hh-vi">Ứng dụng console không dùng biểu mẫu</span></h2>

<Parallel>
<template #en>

If you create a console application instead of a Windows Forms application, all the IDE creates for you is a new class called Program with an empty Main() entry point method. When you run it, it pops up a command window to display the output. You'll get a lot of practice using console applications over the next few chapters.

</template>
<template #vi>

Nếu tạo ứng dụng console thay vì Windows Forms, IDE chỉ tạo lớp Program với phương thức Main() trống. Khi chạy, nó bật cửa sổ lệnh để hiện kết quả. Mấy chương tới bạn sẽ luyện nhiều với console.

</template>
</Parallel>

<figure id="fig-06-056" data-figs="6.56">
  <img src="/figs-vi/ch06/fig-06-056.jpg" alt="Fig. 6.56" />
  <figcaption><strong>Fig. 6.56</strong> Figure from Chapter 6: Inheritance — Console applications don't use forms<br><strong>Hình 6.56</strong> Hình từ Chương 6: Tính kế thừa — Ứng dụng console không dùng biểu mẫu</figcaption>
</figure>

<Parallel>
<template #en>

A locksmith can pick the combination lock and get the combination by calling the PickLock() method and passing in a reference to himself. The safe calls his WriteDownCombination() method with the combination.

</template>
<template #vi>

Thợ khóa mở được ổ khóa và lấy mật mã bằng cách gọi PickLock(), truyền tham chiếu tới chính anh ta. Két sắt gọi WriteDownCombination() với mật mã.

</template>
</Parallel>

```
class Owner { private Jewels returnedContents; public void ReceiveContents(Jewels safeContents) { returnedContents = safeContents; Console.WriteLine("Thank you for returning my jewels! " + safeContents.Sparkle()); } }
```

<h2><span class="hh-en">The JewelThief class inherits from Locksmith. 3</span> <span class="hh-vi">Lớp JewelThief kế thừa từ Locksmith. 3</span></h2>

<Parallel>
<template #en>

Jewel thieves are locksmiths gone bad! They can pick the lock on the safe, but instead of returning the jewels to the owner, they steal them!

</template>
<template #vi>

Tên trộm kim cương là thợ khóa hư hỏng! Chúng mở được két, nhưng thay vì trả kim cương cho chủ, chúng lấy cắp!

</template>
</Parallel>

```
class Locksmith { public void OpenSafe(Safe safe, Owner owner) { safe.PickLock(this); Jewels safeContents = safe.Open(writtenDownCombination); ReturnContents(safeContents, owner); } private string writtenDownCombination = null; public void WriteDownCombination(string combination) { writtenDownCombination = combination; } public void ReturnContents(Jewels safeContents, Owner owner) { owner.ReceiveContents(safeContents); } } class JewelThief : Locksmith { private Jewels stolenJewels = null; public void ReturnContents(Jewels safeContents, Owner owner) { stolenJewels = safeContents; Console.WriteLine("I'm stealing the contents! " + stolenJewels.Sparkle()); } } OpenSafe() A Locksmith's OpenSafe() method picks the lock, opens the safe, and returns the contents to the owner.
```

<h2><span class="hh-en">Here's the Main() method for the Program.</span> <span class="hh-vi">Đây là phương thức Main() của Program.</span></h2>

<figure id="fig-06-057" data-figs="6.57">
  <img src="/figs-vi/ch06/fig-06-057.jpg" alt="Fig. 6.57" />
  <figcaption><strong>Fig. 6.57</strong> Figure from Chapter 6: Inheritance — Here's the Main() method for the Program.<br><strong>Hình 6.57</strong> Hình từ Chương 6: Tính kế thừa — Đây là phương thức Main() của Program.</figcaption>
</figure>

<Parallel>
<template #en>

But don't run it just yet! Before you run the program, try to figure out what it's going to print to the console.

</template>
<template #vi>

Nhưng đừng chạy vội! Trước khi chạy, hãy đoán xem nó sẽ in gì ra console.

</template>
</Parallel>

```
class Program { static void Main(string[] args) { Owner owner = new Owner(); Safe safe = new Safe(); JewelThief jewelThief = new JewelThief(); jewelThief.OpenSafe(safe, owner); Console.ReadKey(); } } ReadKey() waits for the user to press a key. It keeps the program from ending.
```

<figure id="fig-06-058" data-figs="6.58">
  <img src="/figs-vi/ch06/fig-06-058.jpg" alt="Fig. 6.58" />
  <figcaption><strong>Fig. 6.58</strong> Figure from Chapter 6: Inheritance — Here's the Main() method for the Program.<br><strong>Hình 6.58</strong> Hình từ Chương 6: Tính kế thừa — Đây là phương thức Main() của Program.</figcaption>
</figure>

<Parallel>
<template #en>

A JewelThief object inherits the OpenSafe() and WriteDownCombination() methods. But when the OpenSafe() method calls ReturnContents() to return the jewels to the owner, the JewelThief steals them instead!

</template>
<template #vi>

Đối tượng JewelThief kế thừa OpenSafe() và WriteDownCombination(). Nhưng khi OpenSafe() gọi ReturnContents() để trả kim cương cho chủ, JewelThief lấy cắp chúng!

</template>
</Parallel>

<figure id="fig-06-059" data-figs="6.59">
  <img src="/figs-vi/ch06/fig-06-059.jpg" alt="Fig. 6.59" />
  <figcaption><strong>Fig. 6.59</strong> Figure from Chapter 6: Inheritance — Here's the Main() method for the Program.<br><strong>Hình 6.59</strong> Hình từ Chương 6: Tính kế thừa — Đây là phương thức Main() của Program.</figcaption>
</figure>

<Parallel>
<template #en>

Read through the code for your program. Before you run it, write down what you think it will print to the console. (Hint: figure out what JewelThief inherits from Locksmith!)

</template>
<template #vi>

Đọc qua code chương trình. Trước khi chạy, ghi lại điều bạn nghĩ nó sẽ in. (Gợi ý: tìm hiểu JewelThief kế thừa từ Locksmith!)

</template>
</Parallel>

<figure id="fig-06-060" data-figs="6.60">
  <img src="/figs-vi/ch06/fig-06-060.jpg" alt="Fig. 6.60" />
  <figcaption><strong>Fig. 6.60</strong> Figure from Chapter 6: Inheritance — Here's the Main() method for the Program.<br><strong>Hình 6.60</strong> Hình từ Chương 6: Tính kế thừa — Đây là phương thức Main() của Program.</figcaption>
</figure>

<h2><span class="hh-en">A subclass can hide methods in the superclass</span> <span class="hh-vi">Lớp con có thể che lấp phương thức trong lớp cha</span></h2>

<Parallel>
<template #en>

Go ahead and run the JewelThief program. Since it's a console application, instead of writing its console output to the Output window, it'll pop up a command window and print the output there. Here's what you should see:

</template>
<template #vi>

Chạy chương trình JewelThief đi. Vì là console, thay vì ghi vào Output, nó bật cửa sổ lệnh in kết quả. Bạn nên thấy:

</template>
</Parallel>

<figure id="fig-06-061" data-figs="6.61">
  <img src="/figs-vi/ch06/fig-06-061.jpg" alt="Fig. 6.61" />
  <figcaption><strong>Fig. 6.61</strong> Figure from Chapter 6: Inheritance — A subclass can hide methods in the superclass<br><strong>Hình 6.61</strong> Hình từ Chương 6: Tính kế thừa — Lớp con có thể che lấp phương thức trong lớp cha</figcaption>
</figure>

<Parallel>
<template #en>

Did you expect the program's output to be different? Maybe something like this:

I'm stealing the contents! Sparkle, sparkle!

It looks like the JewelThief acted just like a Locksmith! So what happened?

</template>
<template #vi>

Bạn có đoán kết quả khác không? Có thể đại loại:

I'm stealing the contents! Sparkle, sparkle!

Có vẻ JewelThief hành xử y hệt Locksmith! Chuyện gì đã xảy ra?

</template>
</Parallel>

<h2><span class="hh-en">Hiding methods versus overriding methods</span> <span class="hh-vi">Che lấp phương thức hay ghi đè phương thức</span></h2>

<Parallel>
<template #en>

The reason the JewelThief object acted like a Locksmith object when its ReturnContents() method was called was because of the way the JewelThief class declared its ReturnContents() method. There's a big hint in that warning message you got when you compiled your program:

</template>
<template #vi>

Lý do JewelThief hành xử như Locksmith khi gọi ReturnContents() nằm ở cách lớp JewelThief khai báo ReturnContents(). Có gợi ý lớn trong thông báo cảnh báo lúc biên dịch:

</template>
</Parallel>

<figure id="fig-06-062" data-figs="6.62">
  <img src="/figs-vi/ch06/fig-06-062.jpg" alt="Fig. 6.62" />
  <figcaption><strong>Fig. 6.62</strong> Figure from Chapter 6: Inheritance — Hiding methods versus overriding methods<br><strong>Hình 6.62</strong> Hình từ Chương 6: Tính kế thừa — Che lấp phương thức hay ghi đè phương thức</figcaption>
</figure>

<Parallel>
<template #en>

Since the JewelThief class inherits from Locksmith and replaces the ReturnContents() method with its own method, it looks like JewelThief is overriding Locksmith's ReturnContents() method. But that's not actually what's happening. You probably expected JewelThief to override the method (which we'll talk about in a minute), but instead JewelThief is hiding it.

There's a big difference. When a subclass hides the method, it replaces (technically, it redeclares) a method in its base class that has the same name. So now our subclass really has two different methods that share a name: one that it inherits from its base class, and another brand-new one that's defined in its own class.

If a subclass just adds a method with the same name as a method in its superclass, it only hides the superclass method instead of overriding it.

</template>
<template #vi>

Vì JewelThief kế thừa Locksmith và thay ReturnContents() bằng phương thức của nó, thoạt nhìn như ghi đè. Nhưng thực tế không phải. Bạn kỳ vọng JewelThief ghi đè (sẽ nói sau), nhưng nó lại che lấp (hiding).

Khác nhau rất nhiều. Khi lớp con che lấp, nó thay thế (về mặt kỹ thuật là khai báo lại) phương thức cùng tên trong lớp cơ sở. Giờ lớp con có hai phương thức khác nhau cùng tên: một kế thừa từ cơ sở, một hoàn toàn mới định nghĩa trong chính nó.

Nếu lớp con chỉ thêm phương thức trùng tên phương thức lớp cha, nó chỉ che lấp chứ không ghi đè.

</template>
</Parallel>

<h2><span class="hh-en">Use different references to call hidden methods</span> <span class="hh-vi">Dùng tham chiếu khác nhau để gọi phương thức bị che lấp</span></h2>

<Parallel>
<template #en>

The JewelThief only hides the ReturnContents() method (as opposed to overriding it), and that causes it to act like a Locksmith object whenever it's called like a Locksmith object. JewelThief inherits one version of ReturnContents() from Locksmith, and it defines a second version of it, which means that there are two different methods with the same name. That means your class needs two different ways to call it.

And, in fact, it has exactly that. If you've got an instance of JewelThief, you can use a JewelThief reference variable to call the new ReturnContents() method. But if you use a Locksmith reference variable to call it, it'll call the hidden Locksmith ReturnContents() method.

</template>
<template #vi>

JewelThief chỉ che lấp ReturnContents() (chứ không ghi đè), nên hành xử như Locksmith bất cứ khi nào được gọi như một Locksmith. Nó kế thừa một phiên bản ReturnContents() từ Locksmith và định nghĩa phiên bản thứ hai, tức có hai phương thức khác nhau cùng tên. Nên lớp cần hai cách gọi khác nhau.

Và thực tế đúng vậy. Nếu có instance JewelThief, dùng biến tham chiếu JewelThief gọi được ReturnContents() mới. Nhưng dùng biến Locksmith thì gọi phải ReturnContents() bị che của Locksmith.

</template>
</Parallel>

```
// The JewelThief subclass hides a method in the Locksmith base class, // so you can get different behavior from the same object based on the // reference you use to call it! // Declaring your JewelThief object as a Locksmith reference causes it to // call the base class ReturnContents() method Locksmith calledAsLocksmith = new JewelThief(); calledAsLocksmith.ReturnContents(safeContents, owner); // Declaring your JewelThief object as a JewelThief reference causes it to // call the JewelThief's ReturnContents() method instead, because it hides // the base class's method of the same name. JewelThief calledAsJewelThief = new JewelThief(); calledAsJewelThief.ReturnContents(safeContents, owner);
```

<h2><span class="hh-en">Use the new keyword when you're hiding methods</span> <span class="hh-vi">Dùng từ khóa new khi che lấp phương thức</span></h2>

<Parallel>
<template #en>

Take a close look at that warning message. Sure, we never really read most of our warnings, right? But this time, actually read what it says: To make the current member override that implementation, add the override keyword. Otherwise add the new keyword.

So go back to your program and add the new keyword.

</template>
<template #vi>

Nhìn kỹ thông báo cảnh báo đi. Chúng ta thường chẳng đọc cảnh báo, nhỉ? Nhưng lần này hãy đọc: "To make the current member override that implementation, add the override keyword. Otherwise add the new keyword."

Vậy quay lại thêm từ khóa new.

</template>
</Parallel>

```
new public void ReturnContents(Jewels safeContents, Owner owner) {
```

<Parallel>
<template #en>

As soon as you add new to your JewelThief class's ReturnContents() method declaration, that warning message will go away. But your program still won't act the way you expect it to! It still calls the ReturnContents() method defined in the Locksmith object. Why? Because the ReturnContents() method is being called from a method defined by the Locksmith class-specifically, from inside Locksmith.OpenSafe(), even though it's being initiated by a JewelThief object. If JewelThief only hides the ReturnContents() method, its own ReturnContents() will never be called.

Can you figure out how to get JewelThief to override the ReturnContents() method instead of just hiding it? See if you can do it before turning to the next page!

</template>
<template #vi>

Vừa thêm new vào khai báo ReturnContents() của JewelThief, cảnh báo biến mất. Nhưng chương trình vẫn chưa hành xử như bạn mong! Nó vẫn gọi ReturnContents() định nghĩa trong Locksmith. Tại sao? Vì ReturnContents() được gọi từ phương thức do Locksmith định nghĩa — cụ thể bên trong Locksmith.OpenSafe() — dù khởi đầu bởi đối tượng JewelThief. Nếu JewelThief chỉ che lấp, ReturnContents() của nó không bao giờ được gọi.

Bạn có nghĩ ra cách để JewelThief ghi đè thay vì chỉ che lấp không? Thử trước khi lật trang nhé!

</template>
</Parallel>

<h2><span class="hh-en">Use the override and virtual keywords to inherit behavior</span> <span class="hh-vi">Dùng override và virtual để kế thừa hành vi</span></h2>

<Parallel>
<template #en>

We really want our JewelThief class to always use its own ReturnContents() method, no matter how it's called. This is the way we expect inheritance to work most of the time, and it's called overriding. And it's very easy to get your class to do it. The first thing you need to do is use the override keyword when you declare the ReturnContents() method, like this:

</template>
<template #vi>

Ta thật sự muốn JewelThief luôn dùng ReturnContents() của chính nó, bất kể gọi thế nào. Đó là cách ta kỳ vọng kế thừa hoạt động hầu hết thời gian, gọi là ghi đè (overriding). Rất dễ: trước hết dùng override khi khai báo ReturnContents(), như thế này:

</template>
</Parallel>

```
class JewelThief { ... override public void ReturnContents (Jewels safeContents, Owner owner)
```

<Parallel>
<template #en>

But that's not everything you need to do. If you just add that override and try to compile, you'll get an error that looks like this:

Again, take a really close look and actually read the error. JewelThief can't override the inherited member ReturnContents() because it's not marked virtual, abstract, or override in Locksmith. Well, that's an easy error to fix! Just mark Locksmith's ReturnContents() with the virtual keyword:

</template>
<template #vi>

Nhưng thế vẫn chưa đủ. Nếu chỉ thêm override rồi biên dịch, bạn gặp lỗi:

Lại đọc kỹ lỗi: JewelThief không ghi đè được ReturnContents() kế thừa vì nó không được đánh dấu virtual, abstract hay override trong Locksmith. Sửa dễ thôi! Đánh dấu ReturnContents() của Locksmith bằng virtual:

</template>
</Parallel>

<figure id="fig-06-063" data-figs="6.63">
  <img src="/figs-vi/ch06/fig-06-063.jpg" alt="Fig. 6.63" />
  <figcaption><strong>Fig. 6.63</strong> Figure from Chapter 6: Inheritance — Use the override and virtual keywords to inherit behavior<br><strong>Hình 6.63</strong> Hình từ Chương 6: Tính kế thừa — Dùng override và virtual để kế thừa hành vi</figcaption>
</figure>

```
class Locksmith { ... virtual public void ReturnContents (Jewels safeContents, Owner owner)
```

<Parallel>
<template #en>

Now run your program again. Here's what you should see:

And that's the output we were looking for.

When I come up with my class hierarchy, I usually want to override methods and not hide them. But if I do hide them, I'll always use the new keyword, right?

</template>
<template #vi>

Giờ chạy lại chương trình. Bạn nên thấy:

Và đó chính là kết quả mong chờ.

Khi nghĩ ra hệ thống phân cấp lớp, tôi thường muốn ghi đè phương thức chứ không che lấp. Nhưng nếu có che lấp, tôi luôn dùng new, đúng không?

</template>
</Parallel>

<figure id="fig-06-064" data-figs="6.64">
  <img src="/figs-vi/ch06/fig-06-064.jpg" alt="Fig. 6.64" />
  <figcaption><strong>Fig. 6.64</strong> Figure from Chapter 6: Inheritance — Use the override and virtual keywords to inherit behavior<br><strong>Hình 6.64</strong> Hình từ Chương 6: Tính kế thừa — Dùng override và virtual để kế thừa hành vi</figcaption>
</figure>

<figure id="fig-06-065" data-figs="6.65">
  <img src="/figs-vi/ch06/fig-06-065.jpg" alt="Fig. 6.65" />
  <figcaption><strong>Fig. 6.65</strong> Figure from Chapter 6: Inheritance — Use the override and virtual keywords to inherit behavior<br><strong>Hình 6.65</strong> Hình từ Chương 6: Tính kế thừa — Dùng override và virtual để kế thừa hành vi</figcaption>
</figure>

<h2><span class="hh-en">Exactly. Most of the time you want to override methods, but hiding them is an option.</span> <span class="hh-vi">Chính xác. Hầu hết bạn muốn ghi đè phương thức, nhưng che lấp cũng là một lựa chọn.</span></h2>

<Parallel>
<template #en>

When you're working with a subclass that extends a base class, you're much more likely to use overriding than you are to use hiding. So when you see that compiler warning about hiding a method, pay attention to it! Make sure you really want to hide the method, and didn't just forget to use the virtual and override keywords. If you always use the virtual, override, and new keywords correctly, you'll never run into a problem like this again!

If you want to override a method in a base class, always mark it with the virtual keyword, and always use the override keyword any time you want to override the method in a subclass. If you don't, you'll end up accidentally hiding methods instead.

</template>
<template #vi>

Khi làm việc với lớp con mở rộng lớp cơ sở, bạn dùng ghi đè nhiều hơn che lấp. Nên khi thấy cảnh báo biên dịch về che lấp phương thức, hãy để ý! Chắc chắn bạn thật sự muốn che lấp, chứ không phải quên virtual và override. Nếu luôn dùng đúng virtual, override và new, bạn sẽ không gặp lại rắc rối này!

</template>
</Parallel>

<h2><span class="hh-en">A subclass can access its base class using the base keyword</span> <span class="hh-vi">Lớp con truy cập lớp cơ sở qua từ khóa base</span></h2>

<Parallel>
<template #en>

Even when you override a method or property in your base class, sometimes you'll still want to access it. Luckily, we can use base, which lets us access any method in the base class.

</template>
<template #vi>

Ngay cả khi đã ghi đè phương thức hay thuộc tính của lớp cơ sở, đôi khi bạn vẫn muốn truy cập bản gốc. May là có base, cho phép gọi bất kỳ phương thức nào của lớp cơ sở.

</template>
</Parallel>

<figure id="fig-06-066" data-figs="6.66">
  <img src="/figs-vi/ch06/fig-06-066.jpg" alt="Fig. 6.66" />
  <figcaption><strong>Fig. 6.66</strong> Figure from Chapter 6: Inheritance — A subclass can access its base class using the base keyword<br><strong>Hình 6.66</strong> Hình từ Chương 6: Tính kế thừa — Lớp con truy cập lớp cơ sở qua từ khóa base</figcaption>
</figure>

<Parallel>
<template #en>

- Chameleons eat by catching food with their tongues. So the Chameleon class inherits from Vertebrate but overrides Eat(). 2
- Instead of duplicating the code, we can use the base keyword to call the method that was overridden. Now we have access to both the old and the new version of Eat(). 3

</template>
<template #vi>

- Tắc kè ăn bằng cách bắt mồi với lưỡi. Nên Chameleon kế thừa từ Vertebrate nhưng ghi đè Eat(). 2
- Thay vì lặp code, dùng base để gọi phương thức đã bị ghi đè. Giờ ta dùng được cả bản cũ lẫn bản mới của Eat(). 3

</template>
</Parallel>

```
class Chameleon : Vertebrate { public override void Eat(Food morsel) { CatchWithTongue(morsel); Swallow(morsel); Digest(); } } The chameleon needs to swallow and digest the food, just like any other animal. Do we really need to duplicate this code, though?
```

```
class Chameleon : Vertebrate { public override void Eat(Food morsel) { CatchWithTongue(morsel); base.Eat(morsel); } } This line calls the Eat() method in the base class that Chameleon inherited from.
```

<Parallel>
<template #en>

Now that you've had a chance to absorb some of the ideas behind inheritance, here's something to think about. While reusing code is a good way to save keystrokes, another valuable part of inheritance is that it makes it easier to maintain your code later. Can you think of a reason why that's true?

</template>
<template #vi>

Giờ bạn đã nắm vài ý tưởng cốt lõi của kế thừa, hãy nghĩ thêm một điều. Dù tái sử dụng code giúp tiết kiệm gõ phím, giá trị khác của kế thừa là làm code dễ bảo trì về sau. Bạn có nghĩ ra lý do không?

</template>
</Parallel>

<h2><span class="hh-en">When a base class has a constructor, your subclass needs one, too</span> <span class="hh-vi">Khi lớp cơ sở có hàm khởi tạo, lớp con cũng cần một hàm khởi tạo</span></h2>

<Parallel>
<template #en>

If your class has constructors that take parameters, then any class that inherits from it must call one of those constructors. The subclass's

</template>
<template #vi>

Nếu lớp có hàm khởi tạo nhận tham số, thì mọi lớp kế thừa từ nó phải gọi một trong các hàm khởi tạo ấy. Hàm khởi tạo của lớp con

</template>
</Parallel>

<figure id="fig-06-067" data-figs="6.67">
  <img src="/figs-vi/ch06/fig-06-067.jpg" alt="Fig. 6.67" />
  <figcaption><strong>Fig. 6.67</strong> Figure from Chapter 6: Inheritance — When a base class has a constructor, your subclass needs one, too<br><strong>Hình 6.67</strong> Hình từ Chương 6: Tính kế thừa — Khi lớp cơ sở có hàm khởi tạo, lớp con cũng cần một hàm khởi tạo</figcaption>
</figure>

```
constructor can have different parameters from the base class constructor. class Subclass : BaseClass { public Subclass(parameter list) : base(the base class's parameter list) { // first the base class constructor is executed // then any statements here get executed } } The base class constructor is executed before the subclass constructor But don't take our word for it-see for yourself ! Fix the error by making the constructor call the one from the base class. Then instantiate the subclass and see what order the two message boxes pop up in! class MySubclass : MyBaseClass{ 3 Do this! Create a base class with a constructor that pops up a message box. Then add a button to a form that instantiates this base class and shows a message box: class MyBaseClass { public MyBaseClass(string baseClassNeedsThis) { MessageBox.Show("This is the base class: " + baseClassNeedsThis); } } 1 Try adding a subclass, but don't call the constructor. Then add a button to a form that instantiates this subclass and shows a message box: class MySubclass : MyBaseClass{ public MySubclass(string baseClassNeedsThis, int anotherValue) { MessageBox.Show("This is the subclass: " + baseClassNeedsThis + " and " + anotherValue); } } 2 Keep an eye out for this error. It means that your subclass didn't call the base constructor. subclass is instantiated. Here's the constructor for the subclass. Select Build→Build Solution in the IDE and you'll get an error from this code. This is a parameter that the base class constructor needs. You can call the new statement without assigning the result to a variable. The following statement creates an instance of MySubclass: new MySubclass(); It will be garbage-collected quickly because there's no reference to it.
```

```
public MySubclass(string baseClassNeedsThis, int anotherValue) : base(baseClassNeedsThis) { // the rest of the subclass is the same Add this line to tell C# to call the constructor in the base class. It has a parameter list that shows what gets passed to the base class constructor. Then the error will go away and you can make a button to see the two message boxes pop up! This is how we send the base class the parameter its constructor needs.
```

```
Add this extra line to the end of your subclass's constructor declaration to tell C# that it needs to call the base class's constructor every time the
```

<h2><span class="hh-en">Now you're ready to finish the job for Kathleen!</span> <span class="hh-vi">Giờ bạn đã sẵn sàng hoàn tất việc cho Kathleen!</span></h2>

<Parallel>
<template #en>

When you last left Kathleen, you'd finished adding birthday parties to her program. She needs you to charge an extra $100 for parties over 12. It seemed like you were going to have to write the same exact code twice, once for each class. Now that you know how to use inheritance, you can have them inherit from the same base class that contains all of their shared code, so you only have to write it once.

If we play our cards right, we should be able to change the two classes without making any changes to the form!

</template>
<template #vi>

Lần trước với Kathleen, bạn vừa thêm tiệc sinh nhật. Cô cần cộng thêm 100 đô la cho tiệc trên 12 người. Tưởng như phải viết y hệt một đoạn code hai lần, mỗi lớp một lần. Giờ bạn biết kế thừa, bạn cho cả hai kế thừa từ cùng lớp cơ sở chứa code chung, nên chỉ viết một lần.

Nếu làm khéo, ta đổi hai lớp mà không cần đụng vào biểu mẫu!

</template>
</Parallel>

<figure id="fig-06-068" data-figs="6.68">
  <img src="/figs-vi/ch06/fig-06-068.jpg" alt="Fig. 6.68" />
  <figcaption><strong>Fig. 6.68</strong> Figure from Chapter 6: Inheritance — Now you're ready to finish the job for Kathleen!<br><strong>Hình 6.68</strong> Hình từ Chương 6: Tính kế thừa — Giờ bạn đã sẵn sàng hoàn tất việc cho Kathleen!</figcaption>
</figure>

<figure id="fig-06-069" data-figs="6.69">
  <img src="/figs-vi/ch06/fig-06-069.jpg" alt="Fig. 6.69" />
  <figcaption><strong>Fig. 6.69</strong> Figure from Chapter 6: Inheritance — Now you're ready to finish the job for Kathleen!<br><strong>Hình 6.69</strong> Hình từ Chương 6: Tính kế thừa — Giờ bạn đã sẵn sàng hoàn tất việc cho Kathleen!</figcaption>
</figure>

<figure id="fig-06-070" data-figs="6.70">
  <img src="/figs-vi/ch06/fig-06-070.jpg" alt="Fig. 6.70" />
  <figcaption><strong>Fig. 6.70</strong> Figure from Chapter 6: Inheritance — Now you're ready to finish the job for Kathleen!<br><strong>Hình 6.70</strong> Hình từ Chương 6: Tính kế thừa — Giờ bạn đã sẵn sàng hoàn tất việc cho Kathleen!</figcaption>
</figure>

```
public string CakeWriting { get; set; } private int ActualLength { get { if (CakeWriting.Length > MaxWritingLength()) return MaxWritingLength(); else return CakeWriting.Length; } } private int CakeSize() { if (NumberOfPeople <= 4) return 8; else return 16; } private int MaxWritingLength() { if (CakeSize() == 8) return 16; else return 40; } public bool CakeWritingTooLong { get { if (CakeWriting.Length > MaxWritingLength()) return true; else return false; } } override public decimal Cost { get { decimal totalCost = base.Cost; decimal cakeCost; if (CakeSize() == 8) cakeCost = 40M + ActualLength * .25M; else cakeCost = 75M + ActualLength * .25M; return totalCost + cakeCost; } } } CakeWriting and ActualLength are only used by BirthdayParty but not Party, so they stay in BirthdayParty. The CakeWriting property, ActualLength property, and the methods that they use stay in the BirthdayParty class. So does the CakeWritingTooLong property. We moved the first two statements of the Cost property into the base class because they were identical in both DinnerParty and BirthdayParty. The first thing the BirthdayParty's Cost property does is call base.Cost to execute those two statements.
```

<figure id="fig-06-071" data-figs="6.71">
  <img src="/figs-vi/ch06/fig-06-071.jpg" alt="Fig. 6.71" />
  <figcaption><strong>Fig. 6.71</strong> Figure from Chapter 6: Inheritance — Now you're ready to finish the job for Kathleen!<br><strong>Hình 6.71</strong> Hình từ Chương 6: Tính kế thừa — Giờ bạn đã sẵn sàng hoàn tất việc cho Kathleen!</figcaption>
</figure>

```
continued from p.277 class DinnerParty : Party { public bool HealthyOption { get; set; } public DinnerParty(int numberOfPeople, bool healthyOption, bool fancyDecorations) { NumberOfPeople = numberOfPeople; FancyDecorations = fancyDecorations; HealthyOption = healthyOption; } private decimal CalculateCostOfBeveragesPerPerson() { decimal costOfBeveragesPerPerson; if (HealthyOption) costOfBeveragesPerPerson = 5.00M; else costOfBeveragesPerPerson = 20.00M; return costOfBeveragesPerPerson; } override public decimal Cost { get { decimal totalCost = base.Cost; totalCost += CalculateCostOfBeveragesPerPerson() * NumberOfPeople; if (HealthyOption) totalCost *= .95M; return totalCost; } } } Here's the last class in Kathleen's solution. There's no change to the form code at all! The HealthyOption property is only used in dinner parties, not birthday parties, so it stays in the class. The CalculatecostOfBeveragesPerPerson() method and the constructor stay in the DinnerParty class because they're not used by BirthdayParty. The Cost property works just like in the BirthdayParty class. It uses base. Cost to execute the statements in Party.Cost, and uses the result as a starting point to finish the calculation. The program's perfect. It's so much
```

<figure id="fig-06-072" data-figs="6.72">
  <img src="/figs-vi/ch06/fig-06-072.jpg" alt="Fig. 6.72" />
  <figcaption><strong>Fig. 6.72</strong> Figure from Chapter 6: Inheritance — Now you're ready to finish the job for Kathleen!<br><strong>Hình 6.72</strong> Hình từ Chương 6: Tính kế thừa — Giờ bạn đã sẵn sàng hoàn tất việc cho Kathleen!</figcaption>
</figure>

<Parallel>
<template #en>

easier to run my business now-thanks so much!

</template>
<template #vi>

dễ chạy kinh doanh hơn rồi — cảm ơn bạn nhiều!

</template>
</Parallel>

<h2><span class="hh-en">When your classes overlap as little as possible, that's an important design principle called separation of concerns.</span> <span class="hh-vi">Khi các lớp chồng chéo ít nhất có thể, đó là nguyên lý thiết kế quan trọng gọi là tách biệt trách nhiệm.</span></h2>

<Parallel>
<template #en>

When you design your classes well today, they'll be easier to modify later. It would have been a lot of work to add that $100 charge for parties over 12 to the separate DinnerParty and BirthdayParty classes. But after you redesigned your program with inheritance, it just took two lines of code. This was easy because you moved only the behavior that was shared between the Cost properties in the subclasses into a shared property in the base class.

This is an example of separation of concerns, because each class has only the code that concerns one specific part of the problem that your program solves. Code for dinner parties goes in DinnerParty, code for birthday parties goes in BirthdayParty, and code that's shared between them goes in Party.

</template>
<template #vi>

Khi thiết kế lớp tốt hôm nay, mai sửa sẽ dễ hơn. Việc thêm phí 100 đô la cho tiệc trên 12 người vào hai lớp DinnerParty và BirthdayParty riêng biệt vốn tốn nhiều công. Nhưng sau khi thiết kế lại bằng kế thừa, chỉ mất hai dòng. Dễ vì bạn chỉ chuyển hành vi chung giữa hai Cost property vào một property chung ở lớp cơ sở.

Đây là ví dụ về tách biệt trách nhiệm (separation of concerns): mỗi lớp chỉ có code liên quan đúng một phần của bài toán. Code tiệc tối nằm ở DinnerParty, tiệc sinh nhật ở BirthdayParty, code chung ở Party.

</template>
</Parallel>

<Parallel>
<template #en>

Here's something to think about. We separated the concerns about the user interface into the Form object. It doesn't do cost calculations itself-that's encapsulated behind the Cost properties of the DinnerParty and BirthdayParty classes. But we decided that converting the decimal cost to a current string is a concern of the Form, not something that the party classes need to be concerned with. Did we make the right call?

</template>
<template #vi>

Có một điều đáng suy nghĩ. Ta tách riêng trách nhiệm giao diện vào Form. Nó không tự tính chi phí — chuyện đó đóng gói sau Cost của DinnerParty và BirthdayParty. Nhưng ta quyết định việc đổi decimal thành chuỗi tiền tệ là trách nhiệm của Form, không phải của các lớp tiệc. Ta quyết định đúng chưa?

</template>
</Parallel>

<h2><span class="hh-en">Build a beehive management system</span> <span class="hh-vi">Xây hệ thống quản lý tổ ong</span></h2>

<Parallel>
<template #en>

A queen bee needs your help! Her hive is out of control, and she needs a program to help manage it. She's got a beehive full of workers, and a whole bunch of jobs that need to be done around the hive. But somehow she's lost control of which bee is doing what, and whether or not she's got the beepower to do the jobs that need to be done.

It's up to you to build a beehive management system to help her keep track of her workers. Here's how it'll work:

</template>
<template #vi>

Ong chúa cần bạn giúp! Tổ ong đang mất kiểm soát và cô cần chương trình quản lý. Có đầy ong thợ và nhiều việc cần làm trong tổ. Nhưng bằng cách nào đó cô mất dấu ai làm việc gì, và không biết có đủ "nhân lực" cho việc cần làm không.

Nhiệm vụ của bạn là xây hệ thống quản lý tổ ong giúp cô theo dõi ong thợ. Cách hoạt động:

</template>
</Parallel>

<h2><span class="hh-en">The queen assigns jobs to her workers.</span> <span class="hh-vi">Ong chúa phân công việc cho ong thợ.</span></h2>

<Parallel>
<template #en>

There are six possible jobs that the workers can do. Some know how to collect nectar and manufacture honey; others can maintain the hive and patrol for enemies. A few bees can do every job in the hive. So your program will need to give her a way to assign a job to any bee that's available to do it.

</template>
<template #vi>

Ong thợ có thể làm sáu công việc. Một số biết hái mật và làm mật, số khác bảo trì tổ và tuần tra kẻ địch. Vài con làm được mọi việc. Nên chương trình cần cho cô cách gán việc cho bất kỳ ong nào sẵn sàng.

</template>
</Parallel>

<figure id="fig-06-073" data-figs="6.73">
  <img src="/figs-vi/ch06/fig-06-073.jpg" alt="Fig. 6.73" />
  <figcaption><strong>Fig. 6.73</strong> Figure from Chapter 6: Inheritance — The queen assigns jobs to her workers.<br><strong>Hình 6.73</strong> Hình từ Chương 6: Tính kế thừa — Ong chúa phân công việc cho ong thợ.</figcaption>
</figure>

<Parallel>
<template #en>

This drop-down list shows all six jobs that the workers can do.The queen knows what jobs need to be done, and she doesn't really care which bee does each job. So she just selects which job has to be done-the program will figure out if there's a worker available to do it, and assign the job to him.

</template>
<template #vi>

Danh sách thả xuống này hiện sáu công việc ong thợ có thể làm. Ong chúa biết việc cần làm và không quan tâm con nào làm. Cô chỉ chọn việc — chương trình sẽ tìm ong sẵn sàng và gán việc cho nó.

</template>
</Parallel>

<figure id="fig-06-074" data-figs="6.74">
  <img src="/figs-vi/ch06/fig-06-074.jpg" alt="Fig. 6.74" />
  <figcaption><strong>Fig. 6.74</strong> Figure from Chapter 6: Inheritance — The queen assigns jobs to her workers.<br><strong>Hình 6.74</strong> Hình từ Chương 6: Tính kế thừa — Ong chúa phân công việc cho ong thợ.</figcaption>
</figure>

<figure id="fig-06-075" data-figs="6.75">
  <img src="/figs-vi/ch06/fig-06-075.jpg" alt="Fig. 6.75" />
  <figcaption><strong>Fig. 6.75</strong> Figure from Chapter 6: Inheritance — The queen assigns jobs to her workers.<br><strong>Hình 6.75</strong> Hình từ Chương 6: Tính kế thừa — Ong chúa phân công việc cho ong thợ.</figcaption>
</figure>

<Parallel>
<template #en>

If there's a bee available to do the job, the program assigns the job to the bee and lets the queen know it's taken care of.

</template>
<template #vi>

Nếu có ong sẵn sàng, chương trình gán việc và báo cho chúa là đã xong.

</template>
</Parallel>

<h2><span class="hh-en">When the jobs are all assigned, it's time to work.</span> <span class="hh-vi">Khi việc đã phân xong, đến lúc đi làm.</span></h2>

<Parallel>
<template #en>

Once the queen's done assigning the work, she'll tell the bees to work the next shift by clicking the "Work the next shift" button. The program then generates a shift report that tells her which bees worked that shift, what jobs they did, and how many more shifts they'll be working each job.

</template>
<template #vi>

Khi gán xong, chúa bảo ong làm ca tiếp theo bằng nút "Work the next shift". Chương trình sinh báo cáo ca: con nào làm ca đó, việc gì, và còn bao nhiêu ca nữa cho mỗi việc.

</template>
</Parallel>

<figure id="fig-06-076" data-figs="6.76">
  <img src="/figs-vi/ch06/fig-06-076.jpg" alt="Fig. 6.76" />
  <figcaption><strong>Fig. 6.76</strong> Figure from Chapter 6: Inheritance — When the jobs are all assigned, it's time to work.<br><strong>Hình 6.76</strong> Hình từ Chương 6: Tính kế thừa — Khi việc đã phân xong, đến lúc đi làm.</figcaption>
</figure>

<figure id="fig-06-077" data-figs="6.77">
  <img src="/figs-vi/ch06/fig-06-077.jpg" alt="Fig. 6.77" />
  <figcaption><strong>Fig. 6.77</strong> Figure from Chapter 6: Inheritance — When the jobs are all assigned, it's time to work.<br><strong>Hình 6.77</strong> Hình từ Chương 6: Tính kế thừa — Khi việc đã phân xong, đến lúc đi làm.</figcaption>
</figure>

<Parallel>
<template #en>

The bees work shifts, and most jobs require more than one shift. So the queen enters the number of shifts the job will take, and clicks the "Assign this job" button.

</template>
<template #vi>

Ong làm theo ca, hầu hết việc cần hơn một ca. Nên chúa nhập số ca và nhấn "Assign this job".

</template>
</Parallel>

<figure id="fig-06-078" data-figs="6.78">
  <img src="/figs-vi/ch06/fig-06-078.jpg" alt="Fig. 6.78" />
  <figcaption><strong>Fig. 6.78</strong> Figure from Chapter 6: Inheritance — When the jobs are all assigned, it's time to work.<br><strong>Hình 6.78</strong> Hình từ Chương 6: Tính kế thừa — Khi việc đã phân xong, đến lúc đi làm.</figcaption>
</figure>

<figure id="fig-06-079" data-figs="6.79">
  <img src="/figs-vi/ch06/fig-06-079.jpg" alt="Fig. 6.79" />
  <figcaption><strong>Fig. 6.79</strong> Figure from Chapter 6: Inheritance — When the jobs are all assigned, it's time to work.<br><strong>Hình 6.79</strong> Hình từ Chương 6: Tính kế thừa — Khi việc đã phân xong, đến lúc đi làm.</figcaption>
</figure>

<figure id="fig-06-080" data-figs="6.80">
  <img src="/figs-vi/ch06/fig-06-080.jpg" alt="Fig. 6.80" />
  <figcaption><strong>Fig. 6.80</strong> Figure from Chapter 6: Inheritance — When the jobs are all assigned, it's time to work.<br><strong>Hình 6.80</strong> Hình từ Chương 6: Tính kế thừa — Khi việc đã phân xong, đến lúc đi làm.</figcaption>
</figure>

<h2><span class="hh-en">How you'll build the beehive management system</span> <span class="hh-vi">Cách bạn xây hệ thống quản lý tổ ong</span></h2>

<Parallel>
<template #en>

This project is divided into two parts. The first part is a bit of a review, where you'll create the basic system to manage the hive. It's got two classes, Queen and Worker. You'll build the form for the system, and hook it up to the two classes. And you'll make sure the classes are well-encapsulated so they don't get in your way when you move on to the second part later.

</template>
<template #vi>

Dự án chia hai phần. Phần một ôn lại: xây hệ thống cơ bản quản lý tổ với hai lớp Queen và Worker. Bạn xây biểu mẫu, nối với hai lớp, và đảm bảo đóng gói tốt để không cản trở phần hai về sau.

</template>
</Parallel>

<figure id="fig-06-081" data-figs="6.81">
  <img src="/figs-vi/ch06/fig-06-081.jpg" alt="Fig. 6.81" />
  <figcaption><strong>Fig. 6.81</strong> Figure from Chapter 6: Inheritance — How you'll build the beehive management system<br><strong>Hình 6.81</strong> Hình từ Chương 6: Tính kế thừa — Cách bạn xây hệ thống quản lý tổ ong</figcaption>
</figure>

<figure id="fig-06-082" data-figs="6.82">
  <img src="/figs-vi/ch06/fig-06-082.jpg" alt="Fig. 6.82" />
  <figcaption><strong>Fig. 6.82</strong> Figure from Chapter 6: Inheritance — How you'll build the beehive management system<br><strong>Hình 6.82</strong> Hình từ Chương 6: Tính kế thừa — Cách bạn xây hệ thống quản lý tổ ong</figcaption>
</figure>

<figure id="fig-06-083" data-figs="6.83">
  <img src="/figs-vi/ch06/fig-06-083.jpg" alt="Fig. 6.83" />
  <figcaption><strong>Fig. 6.83</strong> Figure from Chapter 6: Inheritance — How you'll build the beehive management system<br><strong>Hình 6.83</strong> Hình từ Chương 6: Tính kế thừa — Cách bạn xây hệ thống quản lý tổ ong</figcaption>
</figure>

<h2><span class="hh-en">Build the form. 1</span> <span class="hh-vi">Xây biểu mẫu. 1</span></h2>

<Parallel>
<template #en>

The form is pretty simple-all of the intelligence is in the Queen and Worker classes. The form has a private Queen field, and two buttons call its AssignWork() and WorkTheNextShift() methods. You'll need to add a ComboBox control for the bee jobs (flip back to the screenshot to see its list items), a NumericUpDown control, two buttons, and a multiline text box for the shift report. You'll also need the form's constructor-it's below the screenshot. The nextShift button

</template>
<template #vi>

Biểu mẫu khá đơn giản — mọi thông minh nằm ở Queen và Worker. Biểu mẫu có trường Queen private, hai nút gọi AssignWork() và WorkTheNextShift(). Bạn thêm ComboBox cho việc của ong (lật lại ảnh để xem danh sách), NumericUpDown, hai nút, và hộp văn bản nhiều dòng cho báo cáo ca. Cũng cần hàm khởi tạo của biểu mẫu — nằm dưới ảnh. Nút nextShift

</template>
</Parallel>

<figure id="fig-06-084" data-figs="6.84">
  <img src="/figs-vi/ch06/fig-06-084.jpg" alt="Fig. 6.84" />
  <figcaption><strong>Fig. 6.84</strong> Figure from Chapter 6: Inheritance — Build the form. 1<br><strong>Hình 6.84</strong> Hình từ Chương 6: Tính kế thừa — Xây biểu mẫu. 1</figcaption>
</figure>

<h2><span class="hh-en">Build the Worker and Queen classes. 2</span> <span class="hh-vi">Xây lớp Worker và Queen. 2</span></h2>

<Parallel>
<template #en>

You've got almost everything you need to know about the Worker and Queen classes. There are just a couple more details. Queen.AssignWork() loops through the Queen object's workers array and attempts to assign the job to each Worker using its DoThisJob() method. The Worker object checks its jobsICanDo string array to see if it can do the job. If it can, it sets its private shiftsToWork field to the job duration, its CurrentJob to the job, and its shiftsWorked to zero. When it works a shift, it increases shiftsWorked by one. The read-only ShiftsLeft property returns shiftsToWork - shiftsWorked-the queen uses it to see how many shifts are left on the job.

</template>
<template #vi>

Bạn gần như đã có đủ thông tin về Worker và Queen, chỉ còn vài chi tiết. Queen.AssignWork() duyệt mảng workers và thử gán việc cho từng Worker qua DoThisJob(). Worker kiểm tra mảng chuỗi jobsICanDo xem làm được không. Nếu được, nó đặt trường private shiftsToWork bằng thời lượng việc, CurrentJob thành việc đó, shiftsWorked về 0. Mỗi ca làm xong tăng shiftsWorked lên 1. Thuộc tính chỉ đọc ShiftsLeft trả shiftsToWork - shiftsWorked — chúa dùng nó xem còn mấy ca.

</template>
</Parallel>

<figure id="fig-06-085" data-figs="6.85">
  <img src="/figs-vi/ch06/fig-06-085.jpg" alt="Fig. 6.85" />
  <figcaption><strong>Fig. 6.85</strong> Figure from Chapter 6: Inheritance — Build the Worker and Queen classes. 2<br><strong>Hình 6.85</strong> Hình từ Chương 6: Tính kế thừa — Xây lớp Worker và Queen. 2</figcaption>
</figure>

```
class Queen { public Queen(Worker[] workers) { this.workers = workers; } private Worker[] workers; private int shiftNumber = 0; public bool AssignWork(string job, int numberOfShifts) { for (int i = 0; i < workers.Length; i++) if (workers[i].DoThisJob(job, numberOfShifts)) return true; return false; } public string WorkTheNextShift() { shiftNumber++; string report = "Report for shift #" + shiftNumber + "\r\n"; for (int i = 0; i < workers.Length; i++) { if (workers[i].DidYouFinish()) report += "Worker #" + (i + 1) + " finished the job\r\n"; if (String.IsNullOrEmpty(workers[i].CurrentJob)) report += "Worker #" + (i + 1) + " is not working\r\n"; else if (workers[i].ShiftsLeft > 0) report += "Worker #" + (i + 1) + " is doing '" + workers[i].CurrentJob + "' for " + workers[i].ShiftsLeft + " more shifts\r\n"; else report += "Worker #" + (i + 1) + " will be done with '" + workers[i].CurrentJob + "' after this shift\r\n"; } return report; } } private Queen queen; private void assignJob_Click(object sender, EventArgs e) { if (queen.AssignWork(workerBeeJob.Text, (int)shifts.Value) == false) MessageBox.Show("No workers are available to do the job '" + workerBeeJob.Text + "'", "The queen bee says..."); else MessageBox.Show("The job '" + workerBeeJob.Text + "' will be done in " + shifts.Value + " shifts", "The queen bee says..."); } private void nextShift_Click(object sender, EventArgs e) { report.Text = queen.WorkTheNextShift(); } We already gave you the constructor. Here's the rest of the code for the form: The queen keeps her array of workers private because once they're assigned, no other class should be able to change them…or even see them, since she's the only one who gives them orders. The constructor sets the field's value. When she assigns work to her worker bees, she starts with the first one and tries assigning him the job. If he can't do it, she moves on to the next. When a bee who can do the job is found, the method returns (which stops the loop). The queen's WorkTheNextShift() method tells each worker to work a shift and adds a line to the report depending on the worker's status. The form uses its queen field to keep a reference to the Queen object, which in turn has an array of references to the worker objects. The assignJob button calls the queen's AssignWork() method to assign work to a worker, and displays a message box, depending on whether or not a worker's available to do the job. The nextShift button tells the queen to work the next shift. She generates a report, which it displays in the report text box.
```

<Parallel>
<template #en>

8

</template>
<template #vi>

8

</template>
</Parallel>

<h2><span class="hh-en">Across</span> <span class="hh-vi">Ngang</span></h2>

<h2><span class="hh-en">Inheritancecross</span> <span class="hh-vi">Inheritancecross</span></h2>

<Parallel>
<template #en>

Before you move on to the next part of the exercise, give your brain a break with a quick crossword.

Across 5. This method gets the value of a property.

7. This method returns true if you pass it "".

5. This method gets the value of a property. 8. The constructor in a subclass doesn't need the same 7. This method returns true if you pass it "". \_\_\_\_\_ as the constructor in its base class.

8. The constructor in a subclass doesn't need the same \_\_\_\_\_ as the constructor in its base class. 9. A control on a form that lets you create tabbed applications. 11. This type of class can't be instantiated.

9. A control on a form that lets you create tabbed applications. 11. This type of class can't be instantiated.

Down 1. A \_\_\_\_\_\_\_ can override methods from its base class.

2. If you want a subclass to override a method, mark the

</template>
<template #vi>

Trước khi sang phần tiếp theo, cho não nghỉ với ô chữ nhanh.

Ngang 5. Phương thức lấy giá trị của property.

7. Phương thức trả true nếu truyền "".

5. Phương thức lấy giá trị của property. 8. Hàm khởi tạo trong lớp con không cần giống _____ của hàm khởi tạo lớp cơ sở. 7. Phương thức trả true nếu truyền "".

8. Hàm khởi tạo trong lớp con không cần giống _____ của hàm khởi tạo lớp cơ sở. 9. Điều khiển trên biểu mẫu tạo ứng dụng có tab. 11. Loại lớp này không thể khởi tạo.

9. Điều khiển trên biểu mẫu tạo ứng dụng có tab. 11. Loại lớp này không thể khởi tạo.

Dọc 1. Một _______ có thể ghi đè phương thức từ lớp cơ sở.

2. Nếu muốn lớp con ghi đè phương thức, đánh dấu

</template>
</Parallel>

<figure id="fig-06-086" data-figs="6.86">
  <img src="/figs-vi/ch06/fig-06-086.jpg" alt="Fig. 6.86" />
  <figcaption><strong>Fig. 6.86</strong> Figure from Chapter 6: Inheritance — Inheritancecross<br><strong>Hình 6.86</strong> Hình từ Chương 6: Tính kế thừa — Inheritancecross</figcaption>
</figure>

<h2><span class="hh-en">Down</span> <span class="hh-vi">Dọc</span></h2>

<Parallel>
<template #en>

1. A \_\_\_\_\_\_\_ can override methods from its base class. method with this keyword in the base class.

2. If you want a subclass to override a method, mark the method with this keyword in the base class. 3. A method in a class that's run as soon as it's instantiated. 4. What a subclass does to replace a method in the base 3. A method in a class that's run as soon as it's instantiated. class.

4. What a subclass does to replace a method in the base class. 6. This contains base classes and subclasses. 7. What you're doing by adding a colon to a class declaration. 10. A subclass uses this keyword to call the members of the 6. This contains base classes and subclasses. class it inherited from.

7. What you're doing by adding a colon to a class declaration.

10. A subclass uses this keyword to call the members of the class it inherited from.

1

</template>
<template #vi>

1. Một _______ có thể ghi đè phương thức từ lớp cơ sở. phương thức bằng từ khóa này trong lớp cơ sở.

2. Nếu muốn lớp con ghi đè phương thức, đánh dấu phương thức bằng từ khóa này trong lớp cơ sở. 3. Phương thức chạy ngay khi lớp được khởi tạo. 4. Lớp con làm gì để thay thế phương thức trong lớp cơ sở.

3. Phương thức chạy ngay khi lớp được khởi tạo. 4. Lớp con làm gì để thay thế phương thức trong lớp cơ sở. 6. Chứa các lớp cơ sở và lớp con. 7. Bạn đang làm gì khi thêm dấu hai chấm vào khai báo lớp. 10. Lớp con dùng từ khóa này gọi thành viên của lớp nó kế thừa.

6. Chứa các lớp cơ sở và lớp con. 7. Bạn đang làm gì khi thêm dấu hai chấm vào khai báo lớp.

10. Lớp con dùng từ khóa này gọi thành viên của lớp nó kế thừa.

1

</template>
</Parallel>

<figure id="fig-06-087" data-figs="6.87">
  <img src="/figs-vi/ch06/fig-06-087.jpg" alt="Fig. 6.87" />
  <figcaption><strong>Fig. 6.87</strong> Figure from Chapter 6: Inheritance — Down<br><strong>Hình 6.87</strong> Hình từ Chương 6: Tính kế thừa — Dọc</figcaption>
</figure>

<figure id="fig-06-088" data-figs="6.88">
  <img src="/figs-vi/ch06/fig-06-088.jpg" alt="Fig. 6.88" />
  <figcaption><strong>Fig. 6.88</strong> Figure from Chapter 6: Inheritance — Down<br><strong>Hình 6.88</strong> Hình từ Chương 6: Tính kế thừa — Dọc</figcaption>
</figure>

<figure id="fig-06-089" data-figs="6.89">
  <img src="/figs-vi/ch06/fig-06-089.jpg" alt="Fig. 6.89" />
  <figcaption><strong>Fig. 6.89</strong> Figure from Chapter 6: Inheritance — Down<br><strong>Hình 6.89</strong> Hình từ Chương 6: Tính kế thừa — Dọc</figcaption>
</figure>

<Parallel>
<template #en>

We're not done yet! The queen got a call from her accountants, who told her she needs to keep track of how much honey the hive is spending on its workers. Here's a perfect chance to use your new inheritance skills! Add a new Bee superclass and use it to calculate honey consumption for each shift.

</template>
<template #vi>

Chưa xong đâu! Ong chúa nhận điện thoại từ kế toán, bảo cô cần theo dõi tổ ong tiêu tốn bao nhiêu mật cho ong thợ. Đây là cơ hội hoàn hảo dùng kỹ năng kế thừa mới! Thêm lớp Bee làm superclass và dùng nó tính lượng mật tiêu thụ mỗi ca.

</template>
</Parallel>

<h2><span class="hh-en">Create the Bee class and modify Queen and Worker to extend it. 1</span> <span class="hh-vi">Tạo lớp Bee và sửa Queen, Worker để mở rộng nó. 1</span></h2>

<Parallel>
<template #en>

The Bee class has a HoneyConsumptionRate() method that calculates how much honey the bee uses per shift. Your job will be to modify the Worker and Queen classes to extend it.

</template>
<template #vi>

Lớp Bee có phương thức HoneyConsumptionRate() tính lượng mật ong dùng mỗi ca. Nhiệm vụ của bạn là sửa Worker và Queen để mở rộng nó.

</template>
</Parallel>

```
class Bee {
```

```
public const double HoneyUnitsConsumedPerMg = .25; public double WeightMg { get; private set; } public Bee(double weightMg) { WeightMg = weightMg; } virtual public double HoneyConsumptionRate() { return WeightMg * HoneyUnitsConsumedPerMg; } } The Bee constructor takes one parameter, the weight of the bee in milligrams, which is used in the base honey consumption calculation.
```

<h2><span class="hh-en">Modify the Queen and Worker classes to extend Bee. 2</span> <span class="hh-vi">Sửa lớp Queen và Worker để mở rộng Bee. 2</span></h2>

<Parallel>
<template #en>

The Queen and Worker classes will inherit the basic honey consumption behavior from their new parent Bee superclass. You'll need to set up their constructors to call the base class constructor.

- ≥ ≥ Modify the Queen class to extend Bee. You'll need to add a double parameter called weightMg to the constructor that gets passed back to the base constructor.
- ≥ ≥ Modify the Worker class to extend Bee, too-you'll need to make the same modification to the Worker constructor that you did for the Queen.

Hint: you can use the "does not contain a constructor" error message you saw earlier in the chapter to your advantage! Have the Worker class inherit from Bee, then build your project. When the IDE displays the error, double-click on it and the IDE will jump right to the Worker constructor automatically. How convenient!

</template>
<template #vi>

Queen và Worker kế thừa hành vi tiêu thụ mật cơ bản từ superclass Bee mới. Bạn cần thiết lập hàm khởi tạo để gọi hàm khởi tạo lớp cơ sở.

- ≥ ≥ Sửa Queen để mở rộng Bee. Thêm tham số double weightMg vào hàm khởi tạo rồi truyền ngược lên hàm khởi tạo cơ sở.
- ≥ ≥ Sửa Worker để mở rộng Bee — làm tương tự cho hàm khởi tạo Worker như đã làm với Queen.

Gợi ý: tận dụng thông báo lỗi "does not contain a constructor" bạn thấy trước đó! Cho Worker kế thừa Bee rồi build. Khi IDE báo lỗi, nhấp đúp và IDE nhảy thẳng tới hàm khởi tạo Worker. Tiện quá!

</template>
</Parallel>

<h2><span class="hh-en">Modify the form to initialize the queen and workers with their weights.</span> <span class="hh-vi">Sửa biểu mẫu để khởi tạo ong chúa và ong thợ với cân nặng của chúng.</span></h2>

<Parallel>
<template #en>

Since you changed the Queen and Worker constructors, you'll also need to change the form's constructor so that when it creates its new Worker and new Queen instances, it passes the additional weights into their constructors. Worker #1 weighs 175mg, worker #2 weighs 114mg, worker #3 weighs 149mg, worker #4 weighs 155mg, and the queen weighs 275mg.

(Your code should now compile.)

</template>
<template #vi>

Vì đổi hàm khởi tạo Queen và Worker, bạn cũng đổi hàm khởi tạo biểu mẫu để khi tạo Worker và Queen mới, truyền thêm cân nặng vào. Worker #1 nặng 175mg, #2 114mg, #3 149mg, #4 155mg, còn chúa 275mg.

(Code giờ biên dịch được.)

</template>
</Parallel>

<figure id="fig-06-090" data-figs="6.90">
  <img src="/figs-vi/ch06/fig-06-090.jpg" alt="Fig. 6.90" />
  <figcaption><strong>Fig. 6.90</strong> Figure from Chapter 6: Inheritance — Modify the form to initialize the queen and workers with their weights.<br><strong>Hình 6.90</strong> Hình từ Chương 6: Tính kế thừa — Sửa biểu mẫu để khởi tạo ong chúa và ong thợ với cân nặng của chúng.</figcaption>
</figure>

<Parallel>
<template #en>

4 5

</template>
<template #vi>

4 5

</template>
</Parallel>

<h2><span class="hh-en">Override the Worker's HoneyConsumptionRate() method</span> <span class="hh-vi">Ghi đè phương thức HoneyConsumptionRate() của Worker</span></h2>

<Parallel>
<template #en>

The Queen consumes honey just like the base Bee class. And workers consume the same amount of honey...but only while they're idle! When they're working a shift, they consume .65 additional units for each shift they worked so far.

This means that the Queen can use the base HoneyConsumptionRate() method that she inherits from her Bee superclass, but the Worker will need to override the method to add the additional .65 units per shift worked. You can also add a constant called honeyUnitsPerShiftWorked to make it really clear exactly what this method is doing.

You can use the IDE to get started. Go to the Worker class and type "public override"- when you add the space, the IDE will automatically list all the methods you can override:

</template>
<template #vi>

Ong chúa tiêu thụ mật như lớp Bee cơ sở. Ong thợ cũng tiêu thụ lượng như thế… nhưng chỉ khi rảnh! Khi làm ca, mỗi ca đã làm thêm 0,65 đơn vị.

Nên Queen dùng được HoneyConsumptionRate() kế thừa từ Bee, còn Worker phải ghi đè để cộng thêm 0,65 mỗi ca. Bạn cũng thêm hằng honeyUnitsPerShiftWorked cho rõ ràng.

Dùng IDE để bắt đầu: vào Worker gõ "public override" — khi thêm dấu cách, IDE liệt kê phương thức có thể ghi đè:

</template>
</Parallel>

<figure id="fig-06-091" data-figs="6.91">
  <img src="/figs-vi/ch06/fig-06-091.jpg" alt="Fig. 6.91" />
  <figcaption><strong>Fig. 6.91</strong> Figure from Chapter 6: Inheritance — Override the Worker's HoneyConsumptionRate() method<br><strong>Hình 6.91</strong> Hình từ Chương 6: Tính kế thừa — Ghi đè phương thức HoneyConsumptionRate() của Worker</figcaption>
</figure>

<Parallel>
<template #en>

Choose the HoneyConsumptionRate() method from the IntelliSense window. When you do, the IDE will generate a method stub that just calls the base method. Modify your new method so that it starts with the output of base.HoneyConsumptionRate() and then adds the extra .65 units consumed per shift worked.

</template>
<template #vi>

Chọn HoneyConsumptionRate() từ IntelliSense. IDE sinh method stub gọi phương thức cơ sở. Sửa để bắt đầu bằng base.HoneyConsumptionRate() rồi cộng thêm 0,65 cho mỗi ca đã làm.

</template>
</Parallel>

<h2><span class="hh-en">Add honey consumption to the shift report.</span> <span class="hh-vi">Thêm lượng mật tiêu thụ vào báo cáo ca làm việc.</span></h2>

<Parallel>
<template #en>

You'll need to modify the Queen's WorkTheNextShift() method to keep track of the honey consumed by the Queen object and each of the Worker objects, calling each object's HoneyConsumptionRate() method and adding it to a total. Then it should add this line to the end of the report (replacing XXX with the number of units of honey consumed):

Total honey consumed for the shift: XXX units You should be able to do this by adding just three lines of code to the WorkTheNextShift() method.

</template>
<template #vi>

Bạn sửa WorkTheNextShift() của Queen để theo dõi mật Queen và từng Worker tiêu thụ, gọi HoneyConsumptionRate() của từng đối tượng cộng vào tổng. Rồi thêm dòng này cuối báo cáo (thay XXX bằng số đơn vị mật):

Total honey consumed for the shift: XXX units Chỉ cần thêm ba dòng vào WorkTheNextShift().

</template>
</Parallel>

<figure id="fig-06-092" data-figs="6.92">
  <img src="/figs-vi/ch06/fig-06-092.jpg" alt="Fig. 6.92" />
  <figcaption><strong>Fig. 6.92</strong> Figure from Chapter 6: Inheritance — Add honey consumption to the shift report.<br><strong>Hình 6.92</strong> Hình từ Chương 6: Tính kế thừa — Thêm lượng mật tiêu thụ vào báo cáo ca làm việc.</figcaption>
</figure>

<Parallel>
<template #en>

Since all bees have a HoneyConsumptionRate() method, and the Queen and Worker are both Bees, shouldn't there be a single, consistent way to call that method for any Bee object, no matter what kind of Bee it is?

</template>
<template #vi>

Vì mọi ong đều có HoneyConsumptionRate(), và Queen lẫn Worker đều là Bee, không lẽ phải có một cách thống nhất để gọi phương thức đó cho bất kỳ đối tượng Bee nào, bất kể loại ong?

</template>
</Parallel>

<figure id="fig-06-093" data-figs="6.93">
  <img src="/figs-vi/ch06/fig-06-093.jpg" alt="Fig. 6.93" />
  <figcaption><strong>Fig. 6.93</strong> Figure from Chapter 6: Inheritance — Add honey consumption to the shift report.<br><strong>Hình 6.93</strong> Hình từ Chương 6: Tính kế thừa — Thêm lượng mật tiêu thụ vào báo cáo ca làm việc.</figcaption>
</figure>

<figure id="fig-06-094" data-figs="6.94">
  <img src="/figs-vi/ch06/fig-06-094.jpg" alt="Fig. 6.94" />
  <figcaption><strong>Fig. 6.94</strong> Figure from Chapter 6: Inheritance — Add honey consumption to the shift report.<br><strong>Hình 6.94</strong> Hình từ Chương 6: Tính kế thừa — Thêm lượng mật tiêu thụ vào báo cáo ca làm việc.</figcaption>
</figure>

<Parallel>
<template #en>

public Form1() { InitializeComponent(); workerBeeJob.SelectedIndex = 0; Worker[] workers = new Worker[4]; workers[0] = new Worker(new string[] { "Nectar collector", "Honey manufacturing" }, 175); workers[1] = new Worker(new string[] { "Egg care", "Baby bee tutoring" }, 114); workers[2] = new Worker(new string[] { "Hive maintenance", "Sting patrol" }, 149); workers[3] = new Worker(new string[] { "Nectar collector", "Honey manufacturing", "Egg care", "Baby bee tutoring", "Hive maintenance", "Sting patrol" }, 155); queen = new Queen(workers, 275); } Inheritance made it less work for you to update your code and add the new honey consumption behavior to the Queen and Worker classes. It would have been a lot harder to make this change if you'd had a lot of duplicated code. The only change to the form is that the weights need to be added to the Worker and Queen constructors. Only the form constructor changed-the rest of the form is exactly the same. class Worker : Bee { public Worker(string[] jobsICanDo, double weightMg) : base(weightMg) { this.jobsICanDo = jobsICanDo; } const double honeyUnitsPerShiftWorked = .65; public override double HoneyConsumptionRate() { double consumption = base.HoneyConsumptionRate(); consumption += shiftsWorked * honeyUnitsPerShiftWorked; return consumption; } // The rest of the Worker class is the same // ... } The constructor gets a new parameter, which it passes back to the base constructor. This lets the form initialize the object with the bee's weight. The Worker class overrides the HoneyConsumptionRate() method to add the additional honey consumption for bees currently doing a job.

</template>
<template #vi>

public Form1() { InitializeComponent(); workerBeeJob.SelectedIndex = 0; Worker[] workers = new Worker[4]; workers[0] = new Worker(new string[] { "Nectar collector", "Honey manufacturing" }, 175); workers[1] = new Worker(new string[] { "Egg care", "Baby bee tutoring" }, 114); workers[2] = new Worker(new string[] { "Hive maintenance", "Sting patrol" }, 149); workers[3] = new Worker(new string[] { "Nectar collector", "Honey manufacturing", "Egg care", "Baby bee tutoring", "Hive maintenance", "Sting patrol" }, 155); queen = new Queen(workers, 275); } Kế thừa giúp bạn ít việc hơn khi cập nhật code và thêm hành vi tiêu thụ mật cho Queen, Worker. Sẽ khó hơn nhiều nếu có nhiều code trùng lặp. Thay đổi duy nhất ở biểu mẫu là thêm cân nặng vào hàm khởi tạo Worker và Queen. Chỉ hàm khởi tạo biểu mẫu đổi — phần còn lại y hệt. class Worker : Bee { public Worker(string[] jobsICanDo, double weightMg) : base(weightMg) { this.jobsICanDo = jobsICanDo; } const double honeyUnitsPerShiftWorked = .65; public override double HoneyConsumptionRate() { double consumption = base.HoneyConsumptionRate(); consumption += shiftsWorked * honeyUnitsPerShiftWorked; return consumption; } // Phần còn lại của Worker giữ nguyên // ... } Hàm khởi tạo nhận tham số mới truyền lên hàm khởi tạo cơ sở, giúp biểu mẫu khởi tạo đối tượng với cân nặng. Worker ghi đè HoneyConsumptionRate() để cộng mật tiêu thụ thêm cho ong đang làm việc.

</template>
</Parallel>

```
class Queen : Bee { public Queen(Worker[] workers, double weightMg) : base(weightMg) { this.workers = workers; } private Worker[] workers; private int shiftNumber = 0; public bool AssignWork(string job, int numberOfShifts) { for (int i = 0; i < workers.Length; i++) if (workers[i].DoThisJob(job, numberOfShifts)) return true; return false; } public string WorkTheNextShift() { double honeyConsumed = HoneyConsumptionRate(); shiftNumber++; string report = "Report for shift #" + shiftNumber + "\r\n"; for (int i = 0; i < workers.Length; i++) { honeyConsumed += workers[i].HoneyConsumptionRate(); if (workers[i].DidYouFinish()) report += "Worker #" + (i + 1) + " finished the job\r\n"; if (String.IsNullOrEmpty(workers[i].CurrentJob)) report += "Worker #" + (i + 1) + " is not working\r\n"; else if (workers[i].ShiftsLeft > 0) report += "Worker #" + (i + 1) + " is doing '" + workers[i].CurrentJob + "' for " + workers[i].ShiftsLeft + " more shifts\r\n"; else report += "Worker #" + (i + 1) + " will be done with '" + workers[i].CurrentJob + "' after this shift\r\n"; } report += "Total honey consumed for the shift: " + honeyConsumed + " units\r\n"; return report; } } This code is the same as before. This code also stays exactly the same. The shift honey calculation needs to start with the Queen's current honey consumption. As the method loops through each worker, it adds that worker's consumption to the total. After each worker's line is added to the report, the queen just needs to add one last line with the total honey consumed for the shift. The Queen's constructor gets the same modification as the Worker's does.
```

<figure id="fig-06-095" data-figs="6.95">
  <img src="/figs-vi/ch06/fig-06-095.jpg" alt="Fig. 6.95" />
  <figcaption><strong>Fig. 6.95</strong> Figure from Chapter 6: Inheritance — Add honey consumption to the shift report.<br><strong>Hình 6.95</strong> Hình từ Chương 6: Tính kế thừa — Thêm lượng mật tiêu thụ vào báo cáo ca làm việc.</figcaption>
</figure>

<figure id="fig-06-096" data-figs="6.96">
  <img src="/figs-vi/ch06/fig-06-096.jpg" alt="Fig. 6.96" />
  <figcaption><strong>Fig. 6.96</strong> Figure from Chapter 6: Inheritance — Add honey consumption to the shift report.<br><strong>Hình 6.96</strong> Hình từ Chương 6: Tính kế thừa — Thêm lượng mật tiêu thụ vào báo cáo ca làm việc.</figcaption>
</figure>

<Parallel>
<template #en>

Across 5. This method gets the value of a property. [ACCESSOR]

7. This method returns true if you pass it "".

[ISNULLOREMPTY]

8. The constructor in a subclass class doesn't need the same \_\_\_\_\_ as the constructor in its base class. [PARAMETERS]

9. A control on a form that lets you create tabbed applications.

[TABCONTROL]

11. This type of class can't be instantiated. [STATIC]

Down 1. A \_\_\_\_\_\_\_ can override methods from its base class.

[SUBCLASS]

2. If you want a subclass to override a method, mark the method with this keyword in the base class. [VIRTUAL]

3. A method in a class that's run as soon as it's instantiated.

[CONSTRUCTOR]

4. What a subclass does to replace a method in the base class. [OVERRIDE]

6. This contains base classes and subclasses [HIERARCHY]

7. What you're doing when add a colon to a class declaration.

[INHERIT]

10. A subclass uses this keyword to call the members of the class it inherited from. [BASE]

</template>
<template #vi>

Ngang 5. Phương thức lấy giá trị của property. [ACCESSOR]

7. Phương thức trả true nếu truyền "".

[ISNULLOREMPTY]

8. Hàm khởi tạo trong lớp con không cần giống _____ của hàm khởi tạo lớp cơ sở. [PARAMETERS]

9. Điều khiển trên biểu mẫu tạo ứng dụng có tab.

[TABCONTROL]

11. Loại lớp này không thể khởi tạo. [STATIC]

Dọc 1. Một _______ có thể ghi đè phương thức từ lớp cơ sở.

[SUBCLASS]

2. Nếu muốn lớp con ghi đè phương thức, đánh dấu phương thức bằng từ khóa này trong lớp cơ sở. [VIRTUAL]

3. Phương thức chạy ngay khi lớp được khởi tạo.

[CONSTRUCTOR]

4. Lớp con làm gì để thay thế phương thức trong lớp cơ sở. [OVERRIDE]

6. Chứa các lớp cơ sở và lớp con [HIERARCHY]

7. Bạn đang làm gì khi thêm dấu hai chấm vào khai báo lớp.

[INHERIT]

10. Lớp con dùng từ khóa này gọi thành viên của lớp nó kế thừa. [BASE]

</template>
</Parallel>

<figure id="fig-06-097" data-figs="6.97">
  <img src="/figs-vi/ch06/fig-06-097.jpg" alt="Fig. 6.97" />
  <figcaption><strong>Fig. 6.97</strong> Figure from Chapter 6: Inheritance — Add honey consumption to the shift report.<br><strong>Hình 6.97</strong> Hình từ Chương 6: Tính kế thừa — Thêm lượng mật tiêu thụ vào báo cáo ca làm việc.</figcaption>
</figure>
