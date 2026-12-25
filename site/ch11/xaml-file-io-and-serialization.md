---
title: "Chapter 11: XAML, File I/O, and Data Contract Serialization"
description: "Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu"
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 10: Thiết kế ứng dụng Windows Store với XAML</span><span class=\"nav-en\">Chapter 10: Designing Windows Store apps with XAML</span></span>"
  link: "/ch10/designing-windows-store-apps-with-xaml"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chương 12: Xử lý ngoại lệ</span><span class=\"nav-en\">Chapter 12: Exception handling</span></span>"
  link: "/ch12/exception-handling"
---

<h1><span class="hh-en">Chapter 11: XAML, File I/O, and Data Contract Serialization</span> <span class="hh-vi">Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu</span></h1>

<h2><span class="hh-en">async, await, and data contract serialization</span> <span class="hh-vi">async, await và tuần tự hóa hợp đồng dữ liệu</span></h2>

<figure id="fig-11-001" data-figs="11.1">
  <img src="/figs-vi/ch11/fig-11-001.jpg" alt="Fig. 11.1" />
  <figcaption><strong>Fig. 11.1</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — async, await, and data contract serialization<br><strong>Hình 11.1</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — async, await và tuần tự hóa hợp đồng dữ liệu</figcaption>
</figure>

<h2><span class="hh-en">Pardon the interruption</span> <span class="hh-vi">Xin lỗi vì ngắt quãng</span></h2>

<figure id="fig-11-002" data-figs="11.2">
  <img src="/figs-vi/ch11/fig-11-002.jpg" alt="Fig. 11.2" />
  <figcaption><strong>Fig. 11.2</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Pardon the interruption<br><strong>Hình 11.2</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Xin lỗi vì ngắt quãng</figcaption>
</figure>

<figure id="fig-11-003" data-figs="11.3">
  <img src="/figs-vi/ch11/fig-11-003.jpg" alt="Fig. 11.3" />
  <figcaption><strong>Fig. 11.3</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Pardon the interruption<br><strong>Hình 11.3</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Xin lỗi vì ngắt quãng</figcaption>
</figure>

<h2><span class="hh-en">Nobody likes to be kept waiting...especially not users.</span> <span class="hh-vi">Chẳng ai thích bị bắt chờ... nhất là người dùng.</span></h2>

<Parallel>
<template #en>

Computers are good at doing lots of things at once, so there's no reason your apps shouldn't be able to as well. In this chapter, you'll learn how to keep your apps responsive by building asynchronous methods. You'll also learn how to use the built-in file pickers and message dialogs and asynchronous file input and output without freezing up your apps. Combine this with data contract serialization, and you've got the makings of a thoroughly modern app.

</template>
<template #vi>

Máy tính làm nhiều việc cùng lúc tốt, nên chẳng có lý do ứng dụng của bạn không làm được. Chương này học xây phương thức bất đồng bộ để giữ ứng dụng phản hồi. Cũng học dùng bộ chọn tệp, hộp thoại thông báo dựng sẵn và I/O tệp bất đồng bộ không làm đông cứng app. Kết hợp với tuần tự hóa hợp đồng dữ liệu, bạn có một ứng dụng hiện đại thực thụ.

</template>
</Parallel>

<h2><span class="hh-en">Brian runs into file trouble</span> <span class="hh-vi">Brian gặp rắc rối với tệp</span></h2>

<Parallel>
<template #en>

Brian's got his XAML, he's got his data binding, and he's all ready to start porting his Excuse Manager to a Windows Store app. Everything's going great, until...

</template>
<template #vi>

Brian đã có XAML, đã có liên kết dữ liệu, sẵn sàng chuyển Excuse Manager sang ứng dụng Windows Store. Mọi thứ xuôi chảy... cho tới khi...

</template>
</Parallel>

<figure id="fig-11-004" data-figs="11.4">
  <img src="/figs-vi/ch11/fig-11-004.jpg" alt="Fig. 11.4" />
  <figcaption><strong>Fig. 11.4</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Brian runs into file trouble<br><strong>Hình 11.4</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Brian gặp rắc rối với tệp</figcaption>
</figure>

<figure id="fig-11-005" data-figs="11.5">
  <img src="/figs-vi/ch11/fig-11-005.jpg" alt="Fig. 11.5" />
  <figcaption><strong>Fig. 11.5</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Brian runs into file trouble<br><strong>Hình 11.5</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Brian gặp rắc rối với tệp</figcaption>
</figure>

<h2><span class="hh-en">Windows Store apps use await to be more responsive</span> <span class="hh-vi">Ứng dụng Windows Store dùng await để phản hồi tốt hơn</span></h2>

<Parallel>
<template #en>

What happens when you call MessageBox.Show() from a WinForms program? Everything stops, and your program freezes until the dialog disappears. That's literally the most unresponsive that a program can be! Windows Store apps should always be responsive, even when they're waiting for feedback from a user. But some things-like waiting for a dialog, or reading or writing all the bytes in a file-take a long time. When a method sits there and makes the rest of the program wait for it to complete, programmers call that blocking, and it's one of the biggest causes of program unresponsiveness.

Windows Store apps use the await operator and the async modifier to keep from becoming unresponsive during operations that block. You can see how it works by looking at how Windows Apps pop up dialogs without blocking the app by using the MessageDialog class:

</template>
<template #vi>

Chuyện gì xảy ra khi gọi MessageBox.Show() trong WinForms? Mọi thứ dừng lại, chương trình đông cứng tới khi hộp thoại biến mất. Đó là mức không phản hồi tệ nhất! Ứng dụng Windows Store luôn phải phản hồi, kể cả khi chờ phản hồi người dùng. Nhưng vài việc — chờ hộp thoại, đọc/ghi toàn bộ byte của tệp — tốn thời gian. Khi một phương thức ngồi đó bắt phần còn lại chờ, lập trình viên gọi là blocking (chặn), một nguyên nhân lớn nhất gây đông cứng.

Ứng dụng Windows Store dùng await và async để không bị chặn. Xem cách Windows bật hộp thoại không chặn qua MessageDialog:

</template>
</Parallel>

```
MessageDialog dialog = new MessageDialog("Message"); dialog.Commands.Add(new UICommand("Response #1")); dialog.Commands.Add(new UICommand("Response #2")); dialog.Commands.Add(new UICommand("Response #3")); dialog.DefaultCommandIndex = 1; UICommand result = await dialog.ShowAsync() as UICommand; Configure the MessageDialog by giving it a message and adding responses. Each response is a UICommand object. You create a MessageDialog object the same way that you'd instantiate any other class.
```

<Parallel>
<template #en>

The await operator causes the method that's running this code to stop and wait until the ShowAsync() method completes-and that method will block until the user chooses one of the commands. In the meantime, the rest of the program will keep responding to other events. As soon as the ShowAsync() method returns, the method that called it will pick up where it left off (although it may wait until after any other events that started up in the meantime have finished).

If your method uses the await operator, then it must be declared with the async modifier:

</template>
<template #vi>

Toán tử await làm phương thức đang chạy dừng chờ ShowAsync() hoàn tất — phương thức ấy chặn tới khi người dùng chọn lệnh. Trong lúc đó phần còn lại tiếp tục phản hồi sự kiện khác. Vừa ShowAsync() trả về, phương thức đã gọi tiếp tục đúng chỗ mình dừng (có thể đợi các sự kiện khác khởi chạy trong lúc ấy xong đã).

Nếu phương thức dùng await, phải khai báo với async:

</template>
</Parallel>

```
public async void ShowADialog() { // ... some code ... UICommand result = await dialog.ShowAsync() as UICommand; // ... some more code: }
```

<Parallel>
<template #en>

When a method is declared with async, you have some options with how you call it. You can call the method as usual. When you do, as soon as it hits the await statement it returns, which keeps the blocking call from freezing your app.

You can see exactly how this works by creating a new Blank App and adding the following XAML:

</template>
<template #vi>

Khi phương thức khai báo async, bạn có vài cách gọi. Gọi bình thường: vừa tới await là nó trả về, tránh chặn làm đông app.

Xem rõ bằng tạo Blank App thêm XAML:

</template>
</Parallel>

```
<StackPanel VerticalAlignment="Top" HorizontalAlignment="Center"> <Button Click="Button_Click_1" FontSize="36">Are you happy?</Button> <TextBlock x:Name="response" FontSize="36"/> <TextBlock x:Name="ticker" FontSize="36"/> </StackPanel>
```

<figure id="fig-11-006" data-figs="11.6">
  <img src="/figs-vi/ch11/fig-11-006.jpg" alt="Fig. 11.6" />
  <figcaption><strong>Fig. 11.6</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Windows Store apps use await to be more responsive<br><strong>Hình 11.6</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Ứng dụng Windows Store dùng await để phản hồi tốt hơn</figcaption>
</figure>

<Parallel>
<template #en>

Here's the code-behind. You'll need to add using Windows.UI.Popups; because MessageDialog and UICommand are in that namespace.

</template>
<template #vi>

Đây là code-behind. Cần using Windows.UI.Popups; vì MessageDialog, UICommand ở namespace đó.

</template>
</Parallel>

```
DispatcherTimer timer = new DispatcherTimer(); private void Button_Click_1(object sender, RoutedEventArgs e) { timer.Tick += timer_Tick; timer.Interval = TimeSpan.FromMilliseconds(50); timer.Start(); CheckHappiness(); } int i = 0; void timer_Tick(object sender, object e) { ticker.Text = "Tick #" + i++; } private async void CheckHappiness() { MessageDialog dialog = new MessageDialog("Are you happy?"); dialog.Commands.Add(new UICommand("Happy as a clam!")); dialog.Commands.Add(new UICommand("Sad as a donkey.")); dialog.DefaultCommandIndex = 1; UICommand result = await dialog.ShowAsync() as UICommand; if (result != null && result.Label == "Happy as a clam!") response.Text = "The user is happy"; else response.Text = "The user is sad"; timer.Stop(); } Try moving the timer.Stop() line here. The timer will stop ticking immediately, because the async method returns as soon as it hits the await operator.
```

<Parallel>
<template #en>

When you run the program, you can see the timer ticking while the dialog is open. Your app remains responsive! It doesn't stop ticking until after you click on one of the dialog options, at which point the method resumes.

</template>
<template #vi>

Khi chạy, bạn thấy đồng hồ Timer vẫn tích khi hộp thoại mở. App vẫn phản hồi! Nó chỉ ngừng tích sau khi bạn nhấn một lựa chọn, lúc đó phương thức tiếp tục.

</template>
</Parallel>

<figure id="fig-11-007" data-figs="11.7">
  <img src="/figs-vi/ch11/fig-11-007.jpg" alt="Fig. 11.7" />
  <figcaption><strong>Fig. 11.7</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Windows Store apps use await to be more responsive<br><strong>Hình 11.7</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Ứng dụng Windows Store dùng await để phản hồi tốt hơn</figcaption>
</figure>

<h2><span class="hh-en">Use the FileIO class to read and write files</span> <span class="hh-vi">Dùng lớp FileIO đọc ghi tệp</span></h2>

<Parallel>
<template #en>

WinForms use the System.IO.File class to read and write files, but you've already seen that class doesn't exist in the .NET Framework for Windows Store apps. And that's a good thing! If you use File.WriteAllText() to write a giant file that will fill up a big portion of your hard drive, it will block and cause your program to become unresponsive.

Windows Store apps can use Windows.Storage classes to read and write files. That namespace includes a class called FileIO, which has some familiar-looking methods that pop up in its IntelliSense window.

</template>
<template #vi>

WinForms dùng System.IO.File đọc ghi tệp, nhưng lớp này không có trong .NET for Windows Store apps. Và đó là điều tốt! Dùng File.WriteAllText() ghi tệp khổng lồ chiếm phần lớn ổ cứng sẽ chặn, làm app đông cứng.

Ứng dụng Windows Store dùng lớp Windows.Storage đọc ghi tệp. Namespace này có FileIO với mấy phương thức quen thuộc trong IntelliSense.

</template>
</Parallel>

<figure id="fig-11-008" data-figs="11.8">
  <img src="/figs-vi/ch11/fig-11-008.jpg" alt="Fig. 11.8" />
  <figcaption><strong>Fig. 11.8</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Use the FileIO class to read and write files<br><strong>Hình 11.8</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Dùng lớp FileIO đọc ghi tệp</figcaption>
</figure>

<h2><span class="hh-en">Use the file pickers to locate file paths</span> <span class="hh-vi">Dùng bộ chọn tệp tìm đường dẫn</span></h2>

<Parallel>
<template #en>

MessageBoxes aren't the only kinds of dialogs that cause your WinForms programs to become unresponsive. File dialogs do exactly the same thing. Windows Store apps have their own file pickers to access files and folders, and they're asynchronous, too (so they don't block). Here's how to create and use a FileOpenPicker to find a file to open, and ReadTextAsync() to read the text from it into a file:

</template>
<template #vi>

Không chỉ hộp thoại thông báo làm WinForms đông cứng: hộp thoại tệp cũng vậy. Windows Store có bộ chọn tệp riêng, cũng bất đồng bộ (không chặn). Cách tạo dùng FileOpenPicker tìm tệp, ReadTextAsync() đọc chữ:

</template>
</Parallel>

```
FileOpenPicker picker = new FileOpenPicker { ViewMode = PickerViewMode.List, SuggestedStartLocation = PickerLocationId.DocumentsLibrary }; picker.FileTypeFilter.Add(".txt"); IStorageFile file = await picker.PickSingleFileAsync(); if (file != null) { string fileContents = await FileIO.ReadTextAsync(file); } the picker using an object initializer. This FileOpenPicker is configured to display files as a list, and start in the user's documents library folder. This picker has a collection called FileTypeFilter that has the types of files that it can load. You can pass the IStorageFile reference straight into FileIO.ReadTextAsync() to read the contents of the file. The file picker returns an IStorageFile when you pick a single file. You'll read a lot more about it in a few pages.
```

<Parallel>
<template #en>

These methods look similar to the ones in the File class. The FileIO class has AppendLinesAsync() and ReadTextAsync(), where the File class had AppendLines() and ReadText(). The difference is that each of these methods is declared using the async modifier, and uses the await operator to do the actual file reading. That lets you write code that can read and write files without blocking.

You can configure the properties on Here's what the FileOpenPicker looks like when it's open.

</template>
<template #vi>

Mấy phương thức này giống File: FileIO có AppendLinesAsync(), ReadTextAsync(), nơi File có AppendLines(), ReadText(). Khác là mỗi cái khai báo async và dùng await đọc tệp. Nhờ vậy ghi code đọc ghi không chặn.

Bạn cấu hình thuộc tính trên Đây là FileOpenPicker khi mở.

</template>
</Parallel>

<figure id="fig-11-009" data-figs="11.9">
  <img src="/figs-vi/ch11/fig-11-009.jpg" alt="Fig. 11.9" />
  <figcaption><strong>Fig. 11.9</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Use the file pickers to locate file paths<br><strong>Hình 11.9</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Dùng bộ chọn tệp tìm đường dẫn</figcaption>
</figure>

```
FileSavePicker picker = new FileSavePicker { DefaultFileExtension = ".txt", SuggestedStartLocation = PickerLocationId.DocumentsLibrary }; picker.FileTypeChoices.Add("Text File", new List<string>() { ".txt" }); picker.FileTypeChoices.Add("Log File", new List<string>() { ".log", ".dat" }); IStorageFile saveFile = await picker.PickSaveFileAsync(); if (saveFile == null) return; await FileIO.WriteTextAsync(saveFile, textToWrite); be passed straight to WriteTextAsync().
```

<Parallel>
<template #en>

The FileSavePicker lets the user pick a file to save. Here's how it can be used in conjunction with FileIO.WriteTextAsync() to write text to a file:

The FileSavePicker returns an IStorageFile, too. It contains all of the information needed to read or write to a file, and can

</template>
<template #vi>

FileSavePicker cho người dùng chọn tệp lưu. Dùng với FileIO.WriteTextAsync() ghi chữ:

FileSavePicker cũng trả IStorageFile, chứa mọi thông tin cần đọc/ghi tệp, có thể

</template>
</Parallel>

<figure id="fig-11-010" data-figs="11.10">
  <img src="/figs-vi/ch11/fig-11-010.jpg" alt="Fig. 11.10" />
  <figcaption><strong>Fig. 11.10</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Use the file pickers to locate file paths<br><strong>Hình 11.10</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Dùng bộ chọn tệp tìm đường dẫn</figcaption>
</figure>

<h2><span class="hh-en">Build a slightly less simple text editor</span> <span class="hh-vi">Xây trình soạn văn bản bớt "đơn giản"</span></h2>

<Parallel>
<template #en>

Let's rebuild the Simple Text Editor from Chapter 9 as a Windows Store app. You'll use the FileIO class, a FileOpenPicker, and a FileSavePicker to load and save the files. But first you'll build the main page. And since this is a Windows Store app that can open and save files, it should have an app bar with Open and Save buttons, so you'll use the IDE to add one.

An AppBar control is a lot like a ScrollViewer or Border, because it can contain another control. It knows how to hide and show itself, and acts just like any other app bar. All you need to do is add it to the &lt;BottomAppBar&gt; or &lt;TopAppBar&gt; section of a page.

- Create a new Windows Store Blank App project, and replace MainPage.xaml with a new Basic Page. 1

Here's XAML for the page contents:

</template>
<template #vi>

Xây lại Simple Text Editor Chương 9 thành ứng dụng Windows Store. Dùng FileIO, FileOpenPicker, FileSavePicker tải/lưu tệp. Nhưng trước hết xây trang chính. Vì app mở/lưu tệp, cần app bar với nút Open, Save, dùng IDE thêm.

AppBar giống ScrollViewer hay Border ở chỗ chứa điều khiển khác, biết tự ẩn/hiện. Chỉ cần thêm vào &lt;BottomAppBar&gt; hay &lt;TopAppBar&gt; của trang.

- Tạo Windows Store Blank App, thay MainPage.xaml bằng Basic Page mới. 1 / Đây là XAML nội dung trang:

</template>
</Parallel>

```
<Grid Grid.Row="1" Margin="120,0,60,60"> <Grid.RowDefinitions> <RowDefinition Height="Auto"/> <RowDefinition/> <RowDefinition Height="Auto"/> </Grid.RowDefinitions> <TextBlock x:Name="filename" Margin="10" Style="{StaticResource TitleTextStyle}"> Untitled </TextBlock> <Border Margin="10" Grid.Row="1"> <TextBox x:Name="text" AcceptsReturn="True" ScrollViewer.VerticalScrollBarVisibility="Visible" ScrollViewer.HorizontalScrollBarVisibility="Visible" TextChanged="text_TextChanged" /> </Border> </Grid> The TextBox control can display horizontal and vertical scrollbars. These properties turn them on. The AcceptsReturn property makes the TextBox accept multiline input.
```

<Parallel>
<template #en>

Right-click on text\_TextChanged and choose from the menu. The IDE will create the TextChanged event handler for your TextBox.

- Use the Document Outline to select the Page (or select any control and press Escape a few times). Go to the Properties window, expand the Common section, and find the BottomAppBar property: 2

</template>
<template #vi>

Chuột phải text_TextChanged chọn IDE tạo handler TextChanged cho TextBox. / - Dùng Document Outline chọn Page (hoặc chọn điều khiển nhấn Escape vài lần). Vào Properties mở rộng Common, tìm BottomAppBar: 2

</template>
</Parallel>

<figure id="fig-11-011" data-figs="11.11">
  <img src="/figs-vi/ch11/fig-11-011.jpg" alt="Fig. 11.11" />
  <figcaption><strong>Fig. 11.11</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Build a slightly less simple text editor<br><strong>Hình 11.11</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Xây trình soạn văn bản bớt "đơn giản"</figcaption>
</figure>

```
Click the button to add a bottom app bar. The IDE will add this code to your page: <common:LayoutAwarePage.BottomAppBar> <AppBar/> </common:LayoutAwarePage.BottomAppBar>
```

<figure id="fig-11-012" data-figs="11.12">
  <img src="/figs-vi/ch11/fig-11-012.jpg" alt="Fig. 11.12" />
  <figcaption><strong>Fig. 11.12</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Build a slightly less simple text editor<br><strong>Hình 11.12</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Xây trình soạn văn bản bớt "đơn giản"</figcaption>
</figure>

```
Replace <AppBar/> in the XAML editor. Use a <StackPanel> that contains Open and Save buttons: <common:LayoutAwarePage.BottomAppBar> <AppBar x:Name="bottomAppBar" Padding="10,0,10,0"> <StackPanel Orientation="Horizontal" HorizontalAlignment="Right"> <Button x:Name="openButton" Click="openButton_Click" Style="{StaticResource OpenFileAppBarButtonStyle}"/> <Button x:Name="saveButton" IsEnabled="false" Click="saveButton_Click" Style="{StaticResource SaveAppBarButtonStyle}"/> </StackPanel> </AppBar> </common:LayoutAwarePage.BottomAppBar> 3 You'll see squiggly blue lines under these styles until you uncomment them in StandardStyles.xaml.
```

<Parallel>
<template #en>

- Uh oh-the two static resources, OpenFileAppBarButtonStyle and SaveAppBarButtonStyle, don't seem to be there! That's OK. The Blank App template comes with a file called StandardStyles.xaml-you can see it if you expand the Common section in the Solution Explorer. Most of that file is commented out, but you can uncomment any style that you want to use. 4

Choose Edit→Find and Replace→Quick Find from the menu and find OpenFileAppBarButtonStyle:

</template>
<template #vi>

- Úi, hai static resource OpenFileAppBarButtonStyle, SaveAppBarButtonStyle không có! Không sao. Mẫu Blank App có tệp StandardStyles.xaml (xem trong Common ở Solution Explorer). Phần lớn bị comment, chỉ cần bỏ comment style cần dùng. 4 / Chọn Edit→Find and Replace→Quick Find tìm OpenFileAppBarButtonStyle:

</template>
</Parallel>

<figure id="fig-11-013" data-figs="11.13">
  <img src="/figs-vi/ch11/fig-11-013.jpg" alt="Fig. 11.13" />
  <figcaption><strong>Fig. 11.13</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Build a slightly less simple text editor<br><strong>Hình 11.13</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Xây trình soạn văn bản bớt "đơn giản"</figcaption>
</figure>

```
Keep pressing the button, and eventually you'll find a <Style> tag in StandardStyles.xaml: Add --> and <!-- to uncomment the style, which are how you end and begin comments in XML:
```

<Parallel>
<template #en>

Then do the same thing for SaveAppBarButtonStyle. Search for it and uncomment it.

Finally, select the &lt;AppBar&gt; tag in the XAML window. This causes the app bar to be displayed in the designer.

</template>
<template #vi>

Làm tương tự SaveAppBarButtonStyle: tìm bỏ comment. / Cuối chọn thẻ &lt;AppBar&gt; trong XAML để designer hiện app bar.

</template>
</Parallel>

<figure id="fig-11-014" data-figs="11.14">
  <img src="/figs-vi/ch11/fig-11-014.jpg" alt="Fig. 11.14" />
  <figcaption><strong>Fig. 11.14</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Build a slightly less simple text editor<br><strong>Hình 11.14</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Xây trình soạn văn bản bớt "đơn giản"</figcaption>
</figure>

<Parallel>
<template #en>

Here's the code-behind for the entire program. It uses the TextBox.Text property to modify the text in the textbox. We're modifying a property on the object instead of using data binding in order to keep the code in this program as similar as possible to the Simple Text Editor in Chapter 9. That will give you a reference point for comparison if you want to flip back and forth to see how things change between WinForms and Windows Store apps. You'll also need these using statements at the top of the file:

</template>
<template #vi>

Đây là code-behind toàn chương trình. Dùng TextBox.Text sửa chữ. Ta sửa thuộc tính thay vì liên kết dữ liệu để code giống Simple Text Editor Chương 9 nhất, tiện đối chiếu WinForms vs Windows Store. Cần mấy using đầu tệp:

</template>
</Parallel>

```
using Windows.System; using Windows.Storage; using Windows.Storage.Pickers; using Windows.UI.Popups;
```

<Parallel>
<template #en>

Here's the rest of the code. It should all go into the MainPage class.

Rebuilding a program you've already built using a new technology is a great way to get that new material into your brain. bool textChanged = false; bool loading = false; IStorageFile saveFile = null; You'll need these three fields. The booleans are used to add the * to the end of the filename. The IStorageFile keeps track of the file being saved so it doesn't have to keep displaying the save file picker. The Save button just calls the SaveFile() method. When you have an await in your method, you must have an async in the method's declaration.

</template>
<template #vi>

Đây là phần code còn lại, nằm trong MainPage. / Xây lại chương trình đã làm bằng công nghệ mới là cách tuyệt đưa kiến thức vào đầu. bool textChanged = false; bool loading = false; IStorageFile saveFile = null; Cần ba trường này: hai bool thêm * vào tên tệp, IStorageFile giữ tệp đang lưu khỏi hiện lại picker. Nút Save chỉ gọi SaveFile(). Có await trong phương thức thì khai báo phải có async.

</template>
</Parallel>

```
private async void openButton_Click(object sender, RoutedEventArgs e) { if (textChanged) { MessageDialog overwriteDialog = new MessageDialog( "You have unsaved changes. Are you sure you want to load a new file?"); overwriteDialog.Commands.Add(new UICommand("Yes")); overwriteDialog.Commands.Add(new UICommand("No")); overwriteDialog.DefaultCommandIndex = 1; UICommand result = await overwriteDialog.ShowAsync() as UICommand; if (result != null && result.Label == "No") return; } OpenFile(); } private void saveButton_Click(object sender, RoutedEventArgs e) { SaveFile(); } private void text_TextChanged(object sender, TextChangedEventArgs e) { if (loading) { loading = false; return; } if (!textChanged) { filename.Text += "*"; saveButton.IsEnabled = true; textChanged = true; } } Once the text changes, a * should be added to the end of the filename-but it should only be added once. The textChanged field keeps track if the text has changed. The loading field keeps it from adding that * immediately after it's loaded (because the text changes, which triggers the event). See if you can figure out how it works. The Open button displays a dialog if there are unsaved changes. If the user confirms, then it calls OpenFile() to display a picker and open the file.
```

```
private async void OpenFile() { FileOpenPicker picker = new FileOpenPicker { ViewMode = PickerViewMode.List, SuggestedStartLocation = PickerLocationId.DocumentsLibrary }; picker.FileTypeFilter.Add(".txt"); picker.FileTypeFilter.Add(".xml"); picker.FileTypeFilter.Add(".xaml"); IStorageFile file = await picker.PickSingleFileAsync(); if (file != null) { string fileContents = await FileIO.ReadTextAsync(file); loading = true; text.Text = fileContents; textChanged = false; filename.Text = file.Name; saveFile = file; } } private async void SaveFile() { if (saveFile == null) { FileSavePicker picker = new FileSavePicker { DefaultFileExtension = ".txt", SuggestedStartLocation = PickerLocationId.DocumentsLibrary }; picker.FileTypeChoices.Add("Text File", new List<string>() { ".txt" }); picker.FileTypeChoices.Add("XML File", new List<string>() { ".xml", ".xaml" }); saveFile = await picker.PickSaveFileAsync(); if (saveFile == null) return; } await FileIO.WriteTextAsync(saveFile, text.Text); await new MessageDialog("Wrote " + saveFile.Name).ShowAsync(); textChanged = false; filename.Text = saveFile.Name; } The OpenFile() and SaveFile() methods are really similar to the code on the previous page. They display the picker, then use the FileIO methods to load or save the file. You can hold the Windows key and press Z to show the app bar for the current app.
```

<Parallel>
<template #en>

You're all done. Fire it up!

I can definitely see how I can use an app bar, message dialogs, and asynchronous programming to build my Excuse Manager app! But I'm still missing my BinaryFormatter. How do I serialize my Excuse objects?

</template>
<template #vi>

Xong rồi, chạy thử! / Mình thấy rõ dùng app bar, hộp thoại, lập trình bất đồng bộ xây Excuse Manager! Nhưng vẫn thiếu BinaryFormatter. Tuần tự hóa Excuse thế nào?

</template>
</Parallel>

<figure id="fig-11-015" data-figs="11.15">
  <img src="/figs-vi/ch11/fig-11-015.jpg" alt="Fig. 11.15" />
  <figcaption><strong>Fig. 11.15</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Build a slightly less simple text editor<br><strong>Hình 11.15</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Xây trình soạn văn bản bớt "đơn giản"</figcaption>
</figure>

<figure id="fig-11-016" data-figs="11.16">
  <img src="/figs-vi/ch11/fig-11-016.jpg" alt="Fig. 11.16" />
  <figcaption><strong>Fig. 11.16</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Build a slightly less simple text editor<br><strong>Hình 11.16</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Xây trình soạn văn bản bớt "đơn giản"</figcaption>
</figure>

<Parallel>
<template #en>

Wouldn't it be dreamy if there were a way to save my objects that had all of the convenience of binary serialization, but with files that humans can still read and edit?

</template>
<template #vi>

Ước gì có cách lưu đối tượng vừa tiện như tuần tự hóa nhị phân, vừa ra tệp người đọc sửa được?

</template>
</Parallel>

<h2><span class="hh-en">There is! It's called data contract serialization.</span> <span class="hh-vi">Có chứ! Gọi là tuần tự hóa hợp đồng dữ liệu.</span></h2>

<Parallel>
<template #en>

Writing text files is great, because you can just open up a file in Notepad and see what's in it. But text files are also pretty lousy, because you need to write a lot of code to parse your data.

Binary serialization with a BinaryFormatter is great because it's so convenient. But it's pretty lousy in its own way! Binary files are fragile. Make one tiny change to your class, and suddenly you can't load any of your files anymore! And you've already seen the mess that appears when you open up binary files in Notepad. Good luck getting a human to read or edit a binary file.

Data contract serialization is the best of both worlds. It's true serialization, so entire object graphs are automatically written out for you. But it generates XML files, which turn out to be really easy to read and can even be edited by hand (especially if you're used to working with XAML!).

</template>
<template #vi>

Ghi tệp văn bản tuyệt vì mở Notepad thấy ngay, nhưng tệ vì phải viết nhiều code phân tích dữ liệu.

Tuần tự hóa nhị phân với BinaryFormatter tiện, nhưng cũng tệ riêng: tệp nhị phân giòn. Đổi một chút lớp là không tải lại được tệp cũ! Và mở bằng Notepad thành rác. Chẳng ai đọc sửa được.

Tuần tự hóa hợp đồng dữ liệu lấy cái tốt của cả hai: vẫn là tuần tự hóa thật, tự ghi cả đồ thị đối tượng, nhưng ra tệp XML dễ đọc, thậm chí sửa tay được (nhất là nếu quen XAML!).

</template>
</Parallel>

<figure id="fig-11-017" data-figs="11.17">
  <img src="/figs-vi/ch11/fig-11-017.jpg" alt="Fig. 11.17" />
  <figcaption><strong>Fig. 11.17</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — There is! It's called data contract serialization.<br><strong>Hình 11.17</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Có chứ! Gọi là tuần tự hóa hợp đồng dữ liệu.</figcaption>
</figure>

<Parallel>
<template #en>

When you use binary serialization, you're writing "pure"(-ish) data: actual bytes in memory get glued together and written to a file, along with just enough information for the binary formatter to figure out which bytes go with which class members in the object graph. One little change to just one class, and suddenly none of the bytes line up anymore, and when you try to deserialize you'll get an error.

</template>
<template #vi>

Khi tuần tự hóa nhị phân, bạn ghi "dữ liệu thuần": byte trong bộ nhớ dán lại thành tệp, kèm vừa đủ thông tin để formatter biết byte nào thuộc thành viên nào. Chỉ đổi một chút một lớp là các byte không khớp nữa, giải tuần tự hóa báo lỗi.

</template>
</Parallel>

<h2><span class="hh-en">A data contract is an abstract definition of your object's data</span> <span class="hh-vi">Hợp đồng dữ liệu là định nghĩa trừu tượng về dữ liệu đối tượng</span></h2>

<Parallel>
<template #en>

A data contract is a formal agreement that's attached to your class. The contract uses the [DataContract] and [DataMember] attributes to define exactly what data gets read or written during serialization.

If you want to serialize instances of a class, you can set up a data contract for it by adding the [DataContract] attribute to the top, and [DataMember] attributes to each class member to be serialized. Here's a simple Guy class with a data contract: using System.Runtime.Serialization;

The [DataContract] and [DataMember] attributes are in the System.Runtime.Serialization namespace.

</template>
<template #vi>

Hợp đồng dữ liệu là thỏa thuận chính thức gắn với lớp, dùng [DataContract] và [DataMember] định nghĩa đúng dữ liệu đọc/ghi.

Muốn tuần tự hóa instance, thêm [DataContract] trên đầu lớp, [DataMember] trên từng thành viên cần lưu. Đây là Guy đơn giản:

using System.Runtime.Serialization;

[DataContract], [DataMember] nằm trong System.Runtime.Serialization.

</template>
</Parallel>

<figure id="fig-11-018" data-figs="11.18">
  <img src="/figs-vi/ch11/fig-11-018.jpg" alt="Fig. 11.18" />
  <figcaption><strong>Fig. 11.18</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — A data contract is an abstract definition of your object's data<br><strong>Hình 11.18</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Hợp đồng dữ liệu là định nghĩa trừu tượng về dữ liệu đối tượng</figcaption>
</figure>

```
[DataContract] class Guy { [DataMember] public string Name { get; private set; } [DataMember] public int Age { get; private set; } [DataMember] public decimal Cash { get; private set; } public Guy(string name, int age, decimal cash) { Name = name; Age = age; Cash = cash; } } The [DataContract] attribute establishes the data contract for this class. Every class member that needs to be saved or retrieved during serialization is added to the contract with a [DataMember] attribute.
```

<h2><span class="hh-en">Data contract serialization uses XML files</span> <span class="hh-vi">Tuần tự hóa hợp đồng dữ liệu dùng tệp XML</span></h2>

<Parallel>
<template #en>

In the XML snippet for &lt;Guy&gt; below, xmlns is called an attribute, not a property. In your XAML files you'll find tags with attributes like Fill, Text, and x:Name. The designer in the IDE calls them properties because they're used to define properties on objects.

Luckily, you already know a lot about XML files, because XAML is an XML-based language. All XML files use opening tags, closing tags, and attributes to define data. Each member gets a name, but the contract itself also needs a name-or, more specifically, a unique namespace-because the serializer needs to be able to distinguish the data files for a contract from other XML files. Here's the XML file that's created when the Guy class on this page is serialized. As usual, we added spaces and line breaks to make it easier to read:

</template>
<template #vi>

Trong đoạn XML &lt;Guy&gt; dưới, xmlns gọi là attribute, không phải property. Trong XAML có thẻ với Fill, Text, x:Name — designer gọi property vì dùng định nghĩa thuộc tính đối tượng.

May bạn đã biết XML vì XAML dựa trên XML. Mọi XML dùng thẻ mở, thẻ đóng, attribute. Mỗi thành viên có tên, hợp đồng cũng cần tên — cụ thể là namespace duy nhất — để serializer phân biệt tệp của hợp đồng này với XML khác. Đây là XML tạo khi tuần tự hóa Guy, thêm xuống dòng cho dễ đọc:

</template>
</Parallel>

```
<Guy xmlns="http://schemas.datacontract.org/2004/07/XamlGuySerializer" xmlns:i="http://www.w3.org/2001/XMLSchema-instance"> <Age>37</Age> <Cash>164.38</Cash> <Name>Joe</Name> </Guy> We named our project XamlGuySerializer, and that was turned into the namespace for the contract. Each of the data members gets its own tag. This is way more readable than binary files!
```

<h2><span class="hh-en">Use async methods to find and open files</span> <span class="hh-vi">Dùng phương thức async tìm và mở tệp</span></h2>

<Parallel>
<template #en>

Data contract serialization works a lot like binary serialization. You need to open a file, create a stream for reading or writing, and then call methods to read or write objects. But there are differences, too: Windows Store apps have async methods for opening files. They're based around the IStorageFile and IStorageFolder interfaces. You can use the IDE to explore these interfaces and discover their members.

Go to any line in any method and type Windows.Storage.IStorageFolder, then right-click on IStorageFolder and choose Go To Definition (F12) to see the definition in the IDE:

</template>
<template #vi>

Tuần tự hóa hợp đồng dữ liệu làm như nhị phân: mở tệp, tạo luồng đọc/ghi, gọi phương thức. Nhưng khác: Windows Store có phương thức async mở tệp, dựa trên IStorageFile, IStorageFolder. Dùng IDE khám phá giao diện:

Gõ Windows.Storage.IStorageFolder vào dòng bất kỳ, chuột phải Go To Definition (F12):

</template>
</Parallel>

<figure id="fig-11-019" data-figs="11.19">
  <img src="/figs-vi/ch11/fig-11-019.jpg" alt="Fig. 11.19" />
  <figcaption><strong>Fig. 11.19</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Use async methods to find and open files<br><strong>Hình 11.19</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Dùng phương thức async tìm và mở tệp</figcaption>
</figure>

<Parallel>
<template #en>

Each IStorageFolder object represents a folder in the filesystem, with methods to work with its files, including:

- ≥ ≥ CreateFileAsync() is an async method to create a file in the folder.
- ≥ ≥ CreateFolderAsync() is an async method to create a subfolder.
- ≥ ≥ GetFileAsync() gets a file in the folder and returns an IStorageFile object.
- ≥ ≥ GetFolderAsync() gets a subfolder and returns another IStorageFolder object.
- ≥ ≥ GetItemAsync() gets either a file or a folder, and returns an IStorageItem object.
- ≥ ≥ GetFilesAsync(), GetFoldersAsync(), and GetItemsAsync() return collections of itemsthese methods return collections of type IReadOnlyList, a very simple kind of collection that lets you get items by index but doesn't have methods to add, sort, or compare.

</template>
<template #vi>

Mỗi IStorageFolder đại diện thư mục, có phương thức:

- ≥ ≥ CreateFileAsync() tạo tệp bất đồng bộ.
- ≥ ≥ CreateFolderAsync() tạo thư mục con.
- ≥ ≥ GetFileAsync() lấy tệp trả IStorageFile.
- ≥ ≥ GetFolderAsync() lấy thư mục con trả IStorageFolder.
- ≥ ≥ GetItemAsync() lấy tệp hoặc thư mục, trả IStorageItem.
- ≥ ≥ GetFilesAsync(), GetFoldersAsync(), GetItemsAsync() trả tập hợp kiểu IReadOnlyList — truy theo chỉ số, không thêm/sắp/so sánh được.

</template>
</Parallel>

<h2><span class="hh-en">Windows Store apps protect your filesystem</span> <span class="hh-vi">Ứng dụng Windows Store bảo vệ hệ thống tệp</span></h2>

<Parallel>
<template #en>

Flip back to the first code sample in Chapter 9. We warned you that it's probably not a good idea to write to the C:\ folder, so hopefully you picked a safe folder to write to. Hopefully. It's really easy for Windows Desktop programs to damage important system files. That's one reason that every Windows Store app gets its own folder to store its files where it's safe to read and write files.

The Windows.Storage namespace has two additional interfaces to help you manage items in your filesystem.The IStorageFile interface and the objects that implement it (of course!) move, copy, and open files. And if you look closely at the declaration for IStorageFolder, you'll see that it extends the makes sense if you think about the operations that apply to both files and folders: deleting, renaming, and getting the name, creation date, path, and attributes.

</template>
<template #vi>

Lật lại ví dụ đầu Chương 9: mình cảnh báo ghi vào C:\ không hay, hy vọng bạn chọn thư mục an toàn. WinForms dễ làm hỏng tệp hệ thống. Đó là lý do mỗi ứng dụng Windows Store có thư mục riêng an toàn.

Windows.Storage có thêm IStorageFile di chuyển, chép, mở tệp. Nhìn khai báo IStorageFolder thấy nó kế thừa IStorageItem — hợp lý vì xóa, đổi tên, lấy tên, ngày tạo, đường dẫn, thuộc tính áp cho cả tệp lẫn thư mục.

</template>
</Parallel>

<Parallel>
<template #en>

IStorageFolder CreateFileAsync() CreateFolderAsync() GetFileAsync() GetFolderAsync() GetItemAsync() GetFilesAsync() GetFoldersAsync() GetItemsAsync() IStorageFile ContentType FileType CopyAndReplaceAsync() CopyAsync() MoveAndReplaceAsync() MoveAsync() OpenAsync() OpenTransactedWriteAsync() IStorageItem Attributes DateCreated Name Path DeleteAsync() GetBasicPropertiesAsync() IsOfType() RenameAsync() IStorageItem interface. IStorageFile extends the same interface, which Every Windows Store app has a local folder where it's safe to read and write files, which you can access using an IStorageFolder called ApplicationData. Current.LocalFolder. Then you can use an IStorageFile object to open files for reading and writing by calling its OpenAsync() method (which returns an IRandomAccessStream). Once you have a data contract and a stream, you just need a new DataContractSerializer, and you can read and write objects to XML files: using Windows.Storage; using Windows.Storage.Streams; using System.Runtime.Serialization; Guy joe = new Guy("Joe", 37, 164.38M); DataContractSerializer serializer = new DataContractSerializer(typeof(Guy)); IStorageFolder localFolder = ApplicationData.Current.LocalFolder; IStorageFile guyFile = await localFolder.CreateFileAsync("Joe.xml", CreationCollisionOption.ReplaceExisting); using (IRandomAccessStream stream = await guyFile.OpenAsync(FileAccessMode.ReadWrite)) using (Stream outputStream = stream.AsStreamForWrite()) { serializer.WriteObject(outputStream, joe); } Guy copyOfJoe; using (IRandomAccessStream stream = await guyFile.OpenAsync(FileAccessMode.ReadWrite)) using (Stream inputStream = stream.AsStreamForRead()) { copyOfJoe = serializer.ReadObject(inputStream) as Guy; } The data contract serializer needs to know what type it's serializing. Here's how you tell it to serialize Guy objects and their graphs. You'll need these using statements. You can pass the CreateFileAsync() a filename and a parameter to replace, open, fail, or generate a unique name if the file already exists. Now that you have input and output streams, you can serialize your objects. Here's a Guy with a data contract from the previous page.

</template>
<template #vi>

IStorageFolder CreateFileAsync() CreateFolderAsync() GetFileAsync() GetFolderAsync() GetItemAsync() GetFilesAsync() GetFoldersAsync() GetItemsAsync() IStorageFile ContentType FileType CopyAndReplaceAsync() CopyAsync() MoveAndReplaceAsync() MoveAsync() OpenAsync() OpenTransactedWriteAsync() IStorageItem Attributes DateCreated Name Path DeleteAsync() GetBasicPropertiesAsync() IsOfType() RenameAsync() IStorageItem interface. IStorageFile cũng kế thừa nó. Mỗi ứng dụng Windows Store có thư mục local an toàn qua ApplicationData.Current.LocalFolder (IStorageFolder). Dùng IStorageFile.OpenAsync() (trả IRandomAccessStream). Có hợp đồng và luồng rồi chỉ cần DataContractSerializer đọc/ghi XML:

using Windows.Storage; using Windows.Storage.Streams; using System.Runtime.Serialization; Guy joe = new Guy("Joe", 37, 164.38M); DataContractSerializer serializer = new DataContractSerializer(typeof(Guy)); IStorageFolder localFolder = ApplicationData.Current.LocalFolder; IStorageFile guyFile = await localFolder.CreateFileAsync("Joe.xml", CreationCollisionOption.ReplaceExisting); using (IRandomAccessStream stream = await guyFile.OpenAsync(FileAccessMode.ReadWrite)) using (Stream outputStream = stream.AsStreamForWrite()) { serializer.WriteObject(outputStream, joe); } Guy copyOfJoe; using (IRandomAccessStream stream = await guyFile.OpenAsync(FileAccessMode.ReadWrite)) using (Stream inputStream = stream.AsStreamForRead()) { copyOfJoe = serializer.ReadObject(inputStream) as Guy; } Serializer cần biết kiểu đang tuần tự hóa. Truyền CreateFileAsync() tên tệp và tùy chọn replace, open, fail...

</template>
</Parallel>

<h2><span class="hh-en">KnownFolders helps you access high-profile folders</span> <span class="hh-vi">KnownFolders truy cập các thư mục quan trọng</span></h2>

<Parallel>
<template #en>

The Windows.Storage namespace includes the KnownFolders class, which has properties to help you access the documents library, music library, or other standard folder for a typical Windows account. KnownFolders.DocumentsLibrary is a StorageFolder object (which implements IStorageFolder) that you can use to access the current user's documents library. It also has properties for the music, pictures, and video library, removable and media server devices, and home group.

But there's a catch. Windows Store apps are free to read and write to the local storage folder. But if you want your app to write to another folder, you'll need to give it special permission by adding capabilities to the package manifest. When you explicitly allow your app to read and write to the local folder, anyone who installs it from the Windows Store can see that it has this capability.

</template>
<template #vi>

Windows.Storage có KnownFolders truy cập thư viện Tài liệu, Nhạc hay thư mục chuẩn. KnownFolders.DocumentsLibrary là StorageFolder (triển khai IStorageFolder) vào thư viện tài liệu người dùng, còn có Nhạc, Ảnh, Video, thiết bị di động, media server, home group.

Nhưng có điều kiện: app tự do đọc ghi thư mục local. Muốn ghi thư mục khác cần cấp quyền trong package manifest. Khi cấp quyền đọc/ghi thư viện tài liệu, người cài từ Store thấy rõ năng lực này.

</template>
</Parallel>

<Parallel>
<template #en>

To add the documents library capability to your app, double-click on Package.appxmanifest in the Solution Explorer, click on the Capabilities tab, and check Documents Library.

</template>
<template #vi>

Thêm quyền thư viện tài liệu: nhấp đúp Package.appxmanifest trong Solution Explorer, tab Capabilities, tick Documents Library.

</template>
</Parallel>

<figure id="fig-11-020" data-figs="11.20">
  <img src="/figs-vi/ch11/fig-11-020.jpg" alt="Fig. 11.20" />
  <figcaption><strong>Fig. 11.20</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — KnownFolders helps you access high-profile folders<br><strong>Hình 11.20</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — KnownFolders truy cập các thư mục quan trọng</figcaption>
</figure>

<Parallel>
<template #en>

Click on the Declarations tab, choose File Type Associations from the drop-down, and click Add. This will bring up a form with two fields that have red circled X's. Set Name to xml\_file and the File type to .xml.

</template>
<template #vi>

Tab Declarations chọn File Type Associations, nhấn Add. Điền Name = xml_file, File type = .xml.

</template>
</Parallel>

<figure id="fig-11-021" data-figs="11.21">
  <img src="/figs-vi/ch11/fig-11-021.jpg" alt="Fig. 11.21" />
  <figcaption><strong>Fig. 11.21</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — KnownFolders helps you access high-profile folders<br><strong>Hình 11.21</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — KnownFolders truy cập các thư mục quan trọng</figcaption>
</figure>

<Parallel>
<template #en>

You can add more file associations if you want to read and write different kinds of files.

Save the manifest and close it. Now your app can read and write .xml files in the user's documents library folder.

</template>
<template #vi>

Thêm liên kết tệp khác nếu muốn đọc ghi nhiều loại. / Lưu đóng manifest. Giờ app đọc ghi .xml trong thư mục Tài liệu.

</template>
</Parallel>

<h2><span class="hh-en">KnownFolders</span> <span class="hh-vi">KnownFolders</span></h2>

<Parallel>
<template #en>

DocumentsLibrary HomeGroup MediaServerDevices MusicLibrary PicturesLibrary RemovableDevices VideoLibrary

</template>
<template #vi>

DocumentsLibrary HomeGroup MediaServerDevices MusicLibrary PicturesLibrary RemovableDevices VideoLibrary

</template>
</Parallel>

<h2><span class="hh-en">The whole object graph is serialized to XML</span> <span class="hh-vi">Toàn bộ đồ thị đối tượng tuần tự hóa sang XML</span></h2>

<Parallel>
<template #en>

When the data contract serializer writes an object, it goes through the entire object graph. Every instance of a class with a data contract is written to the XML output. You can customize the XML output by choosing a namespace and naming members using parameters of the DataContract and DataMember attributes.

</template>
<template #vi>

Khi data contract serializer ghi đối tượng, nó duyệt cả đồ thị. Mọi instance có data contract ghi ra XML. Tùy chỉnh bằng chọn namespace và đặt tên thành viên qua tham số DataContract, DataMember.

</template>
</Parallel>

```
[DataContract(Namespace = "http://www.headfirstlabs.com/Chapter11")] class Guy { public Guy(string name, int age, decimal cash){ Name = name; Age = age; Cash = cash; TrumpCard = Card.RandomCard(); } [DataMember] public string Name { get; private set; } [DataMember] public int Age { get; private set; } [DataMember] public decimal Cash { get; private set; } [DataMember(Name = "MyCard")] public Card TrumpCard { get; set; } public override string ToString() { return String.Format("My name is {0}, I'm {1}, I have {2} bucks, " + "and my trump card is {3}", Name, Age, Cash, TrumpCard); } } Here's the XML for the serialized Guy: <Guy xmlns="http://www.headfirstlabs.com/Chapter11" xmlns:i="http://www.w3.org/2001/XMLSchema-instance"> <Age>37</Age> <MyCard> <Suit>Hearts</Suit> <Value>Three</Value> </MyCard> <Cash>176.22</Cash> <Name>Joe</Name> </Guy> The Guy contains a reference to a Card object with a data contract, so it gets included in the XML as a <Card> tag.
```

<Parallel>
<template #en>

Data contract member names don't need to match property names. This Guy class has a property called TrumpCard, but we used the Name parameter of the DataMember attribute to give it the name MyCard. That's what shows up in

</template>
<template #vi>

Tên thành viên hợp đồng không cần trùng tên thuộc tính. Guy này có thuộc tính TrumpCard, nhưng dùng Name của DataMember đặt MyCard. Đó là cái hiện trong

</template>
</Parallel>

```
the serialized XML.
```

<Parallel>
<template #en>

Did you notice that the serialized XML does not contain the Card type? That's because you can add these data contract attributes to any class with compatible members-like the Suit and Value properties of the Card class, which the serializer knew how to set using values like Hearts and Three by matching with corresponding enum values.

</template>
<template #vi>

Bạn để ý XML không chứa kiểu Card không? Vì gắn attribute hợp đồng vào lớp có thành viên tương thích — Suit, Value của Card, serializer tự khớp Hearts, Three với enum.

</template>
</Parallel>

```
[DataContract(Namespace = "http://www.headfirstlabs.com/Chapter11")] class Card { [DataMember] public Suits Suit { get; set; } [DataMember] public Values Value { get; set; } public Card(Suits suit, Values value) { this.Suit = suit; this.Value = value; } private static Random r = new Random(); public static Card RandomCard() { return new Card((Suits)r.Next(4), (Values)r.Next(1, 14)); } public string Name { get { return Value.ToString() + " of " + Suit.ToString(); } } public override string ToString() { return Name; } } Both contracts are in the same namespace, which becomes the xmlns property of the <Guy> tag in the serialized XML.
```

<h2><span class="hh-en">Stream some Guy objects to your app's local folder</span> <span class="hh-vi">Ghi đối tượng Guy vào luồng tới thư mục local</span></h2>

<figure id="fig-11-022" data-figs="11.22">
  <img src="/figs-vi/ch11/fig-11-022.jpg" alt="Fig. 11.22" />
  <figcaption><strong>Fig. 11.22</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Stream some Guy objects to your app's local folder<br><strong>Hình 11.22</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Ghi đối tượng Guy vào luồng tới thư mục local</figcaption>
</figure>

<Parallel>
<template #en>

Here's a project to help you experiment with data contract serialization. Create a new Windows Store app and replace the MainPage.xaml with a new Basic Bage. Then open Package.appxmanifest, enable access to the documents library, and add the .xml file type. Add both classes with the data contracts from the previous page (you'll need using System.Runtime.Serialization in each of them). And add the familiar Suits and Values enums, too (for the Card class). Here's the page you'll build next:

</template>
<template #vi>

Dự án thử nghiệm tuần tự hóa hợp đồng dữ liệu. Tạo ứng dụng Windows Store thay MainPage.xaml bằng Basic Page. Mở Package.appxmanifest bật thư viện tài liệu, thêm .xml. Thêm hai lớp hợp đồng trang trước (cần using System.Runtime.Serialization) và enum Suits, Values. Đây là trang xây tiếp:

</template>
</Parallel>

<figure id="fig-11-023" data-figs="11.23">
  <img src="/figs-vi/ch11/fig-11-023.jpg" alt="Fig. 11.23" />
  <figcaption><strong>Fig. 11.23</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Stream some Guy objects to your app's local folder<br><strong>Hình 11.23</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Ghi đối tượng Guy vào luồng tới thư mục local</figcaption>
</figure>

<h2><span class="hh-en">Here's the XAML for the page.</span> <span class="hh-vi">Đây là XAML của trang.</span></h2>

<figure id="fig-11-024" data-figs="11.24">
  <img src="/figs-vi/ch11/fig-11-024.jpg" alt="Fig. 11.24" />
  <figcaption><strong>Fig. 11.24</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Here's the XAML for the page.<br><strong>Hình 11.24</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Đây là XAML của trang.</figcaption>
</figure>

```
think about separation of concerns class GuyManager : INotifyPropertyChanged { private IStorageFile latestGuyFile; public IStorageFile LatestGuyFile { get { return latestGuyFile; } } private Guy joe = new Guy("Joe", 37, 176.22M); public Guy Joe { get { return joe; } } private Guy bob = new Guy("Bob", 45, 4.68M); public Guy Bob { get { return bob; } } private Guy ed = new Guy("Ed", 43, 37.51M); public Guy Ed { get { return ed; } } public Guy NewGuy { get; private set; } public string Path { get; set; } public async void ReadGuyAsync() { if (String.IsNullOrEmpty(Path)) return; latestGuyFile = await StorageFile.GetFileFromPathAsync(Path); using (IRandomAccessStream stream = await latestGuyFile.OpenAsync(FileAccessMode.Read)) using (Stream inputStream = stream.AsStreamForRead()) { DataContractSerializer serializer = new DataContractSerializer(typeof(Guy)); NewGuy = serializer.ReadObject(inputStream) as Guy; } OnPropertyChanged("NewGuy"); OnPropertyChanged("LatestGuyFile"); } Add the GuyManager class. 3 using System.ComponentModel; using Windows.Storage; using Windows.Storage.Streams; using System.IO; using System.Runtime.Serialization; You'll need these using statements for the GuyManager class. There are three read-only Guy properties with private backing fields. The XAML has a TextBlock bound to each of them. A fourth TextBlock is bound to this Guy property, which is set by the ReadGuyAsync() method. The ReadGuyAsync() method uses the path in the TextBox to set the latestGuyFile IStorgeFile field. It uses the serializer to read the objects from the XML file, then fires off PropertyChanged events for properties that use IStorageFile attributes. The backing field of this property is set by the ReadGuyAsync() method, and TextBlocks are bound to its DateCreated and ContentType properties. You can use the static StorageFile. GetFileFromPathAsync() method to create an IStorageFile from a string path.
```

```
public async void WriteGuyAsync(Guy guyToWrite) { IStorageFolder guysFolder = await KnownFolders.DocumentsLibrary.CreateFolderAsync("Guys", CreationCollisionOption.OpenIfExists); latestGuyFile = await guysFolder.CreateFileAsync(guyToWrite.Name + ".xml", CreationCollisionOption.ReplaceExisting); using (IRandomAccessStream stream = await latestGuyFile.OpenAsync(FileAccessMode.ReadWrite)) using (Stream outputStream = stream.AsStreamForWrite()) { DataContractSerializer serializer = new DataContractSerializer(typeof(Guy)); serializer.WriteObject(outputStream, guyToWrite); } Path = latestGuyFile.Path; OnPropertyChanged("Path"); OnPropertyChanged("LatestGuyFile"); } public event PropertyChangedEventHandler PropertyChanged; private void OnPropertyChanged(string propertyName) { PropertyChangedEventHandler propertyChangedEvent = PropertyChanged; if (propertyChangedEvent != null) { propertyChangedEvent(this, new PropertyChangedEventArgs(propertyName)); } } } private void WriteJoe_Click(object sender, RoutedEventArgs e) { guyManager.WriteGuyAsync(guyManager.Joe); } private void WriteBob_Click(object sender, RoutedEventArgs e) { guyManager.WriteGuyAsync(guyManager.Bob); } private void WriteEd_Click(object sender, RoutedEventArgs e) { guyManager.WriteGuyAsync(guyManager.Ed); } private void ReadNewGuy_Click(object sender, RoutedEventArgs e) { guyManager.ReadGuyAsync(); } Here are the event handler methods for MainPage.xaml.cs: 4 The WriteGuyAsync() method writes a guy to an XML file in a Guys folder inside the documents library. It sets the latestGuyFile IStorageFile field to point to the file it wrote, then it fires off property changed events for the properties that use that field. This creates a folder called Guys in the documents library to hold the XML files. If it already exists, the existing folder is opened. This code creates the XML file, opens a stream, and writes the Guy object graph to it. Here's the same code you used earlier to implement INotifyPropertyChanged and fire off PropertyChanged events.
```

<h2><span class="hh-en">Take your Guy Serializer for a test drive</span> <span class="hh-vi">Chạy thử Guy Serializer</span></h2>

<Parallel>
<template #en>

Use the Guy Serializer to experiment with data contract serialization:

- ≥ ≥ Write each Guy object to the Document Library folder. Click the ReadGuy button to read the guy that was just written. It uses the path in the TextBox to read the file, so try updating that path to read a different guy. Try reading a file that doesn't exist. What happens?
- ≥ ≥ Open up the Simple Text Editor you built earlier in the chapter. You added XML files as options for the open and save file pickers, so you can use it to edit Guy files. Open one of the Guy files, change it, save it, and read it back into your Guy Serializer. What happens if you add invalid XML? What if you change the card suit or value so it doesn't match a valid enum value?

</template>
<template #vi>

Dùng Guy Serializer thử nghiệm:

- ≥ ≥ Ghi từng Guy ra thư mục Document Library. Nhấn ReadGuy đọc Guy vừa ghi. Nó dùng đường dẫn trong TextBox, đổi đường dẫn đọc Guy khác. Thử đọc tệp không tồn tại. Chuyện gì?
- ≥ ≥ Mở Simple Text Editor làm đầu chương. Bạn thêm XML vào picker, dùng sửa tệp Guy. Mở một tệp, sửa, lưu, đọc lại vào Guy Serializer. Thêm XML sai thì sao? Đổi chất/điểm thành giá trị không có trong enum thì sao?

</template>
</Parallel>

<Parallel>
<template #en>

- ≥ ≥ Your Simple Text Editor doesn't have a New button that resets it to untitled. Can you figure out how to add one? (You can also just restart it.) Try copying a Guy file, then pasting it into a new XML file in the Guys folder. What happens when you try to read it into the Guy Serializer?
- ≥ ≥ Try adding or removing the DataMember names ([DataMember(Name="...")]). What does that do to the XML? What happens when you update the contract and then try to load a previously saved XML file? Can you fix the XML file to make it work?
- ≥ ≥ Try changing the namespace of the Card data contract. What happens to the XML?

Q: I didn't set the app capabilities in my Simple Text Editor. Why was it able to write to my documents library?

</template>
<template #vi>

- ≥ ≥ Simple Text Editor không có nút New đặt lại. Thêm được không? (Hoặc khởi động lại.) Thử chép tệp Guy dán thành XML mới trong thư mục Guys. Đọc vào Guy Serializer thì sao?
- ≥ ≥ Thử thêm/bỏ tên DataMember ([DataMember(Name="...")]). Ảnh hưởng XML thế nào? Đổi hợp đồng rồi tải XML cũ thì sao? Sửa XML được không?
- ≥ ≥ Thử đổi namespace của hợp đồng Card. XML đổi sao?

Hỏi: Mình không set capabilities trong Simple Text Editor, sao vẫn ghi được thư mục tài liệu?

</template>
</Parallel>

<Parallel>
<template #en>

A: When your app uses the File Picker, the user can gain access to files and folders without setting app capabilities in the package manifest because the File Picker is built to keep your filesystem safe: the pickers won't let you access install folders, local folders, temporary folders, and a lot of other unsafe locations in your filesystem that your app could accidentally damage. You only need to set capabilities if you need to write code to access locations directly.

Q: Sometimes I make a change in my XAML or my code, and the IDE's designer gives me a message that I need to rebuild. What's going on?

A: The XAML designer in the IDE is really clever. It's able to show you an updated page in real time as you make changes to your XAML code. You already know that when the XAML uses static resources, that adds object references to the Page class. Well, those objects need to get instantiated in order for them to be displayed in the designer. If you make a change to the class that's being used for a static resource, the designer doesn't get updated until you rebuild that class. That makes sense-the IDE only rebuilds your project when you ask it to, and until you do that it doesn't actually have the compiled code in memory that it needs to instantiate the static resources.

</template>
<template #vi>

Đ: Khi dùng File Picker, người dùng cấp truy cập tệp/thư mục không cần capability vì picker bảo vệ filesystem: không cho vào thư mục cài đặt, local, tạm hay nơi nguy hiểm khác. Chỉ cần capability khi code truy cập trực tiếp.

Hỏi: Đổi XAML hay code, designer báo cần rebuild. Chuyện gì?

Đ: Designer XAML rất thông minh, hiện trang cập nhật theo XAML. Static resource thêm tham chiếu đối tượng vào Page; các đối tượng này phải khởi tạo mới hiện được. Đổi lớp làm static resource thì designer chưa cập nhật tới khi rebuild. IDE chỉ build khi bạn yêu cầu, trước đó chưa có code biên dịch để tạo static resource.

</template>
</Parallel>

<Parallel>
<template #en>

You can use the IDE to see exactly how this works. Open your Guy Serializer and edit the Guy.ToString() method to add some extra words to the return value. Then go back to the main page designer. It's still showing the old output. Now choose Rebuild from the Build menu. The designer will update itself as soon as the code finishes rebuilding. Try making another change, but don't rebuild yet. Instead, add another TextBlock that's bound to a Guy object. The IDE will use the old version of the object until you rebuild.

Q: I'm confused about namespaces. How is the namespace in the program different from the one in an XML file?

A: Let's take a step back and understand why namespaces are necessary. C#, XML files, the Windows filesystem, and web pages all use different (but often related) naming systems to give each class, XML document, file, or web page its own unique name. So why is this important? Well, let's say back in Chapter 9, you created a class called KnownFolders to help Brian keep track of excuse folders. Uh oh! Now you find out that the .NET Framework already has a KnownFolders class. No worries. The .NET KnownFolders class is in the Windows.Storage namespace, so it can exist happily alongside your class with the same name, and that's called disambiguation.

</template>
<template #vi>

Dùng IDE xem rõ: mở Guy Serializer sửa Guy.ToString() thêm chữ. Về designer trang chính vẫn hiện output cũ. Chọn Rebuild, designer tự cập nhật. Thử đổi nữa nhưng chưa rebuild, thêm TextBlock liên kết Guy — IDE dùng bản cũ tới khi rebuild.

Hỏi: Namespace trong chương trình khác namespace trong XML thế nào?

Đ: Lùi lại xem vì sao cần namespace. C#, XML, filesystem, web đều dùng hệ đặt tên riêng để mỗi lớp, tài liệu, tệp, trang có tên duy nhất. Giả sử Chương 9 bạn tạo lớp KnownFolders cho Brian. Úi, .NET đã có KnownFolders! Không sao: của .NET nằm trong Windows.Storage, cùng tồn tại với lớp bạn — gọi là phân biệt tên (disambiguation).

</template>
</Parallel>

<Parallel>
<template #en>

Data contracts also need to disambiguate. You've seen several different versions of a Guy class throughout this book. What if you wanted to have two different contracts to serialize different versions of Guy? You can put them in different namespaces to disambiguate them. And it makes sense that these namespaces would be separate from the ones for your classes, because you can't really confuse classes and contracts.

</template>
<template #vi>

Hợp đồng dữ liệu cũng phân biệt tên. Sách có nhiều phiên bản Guy. Muốn hai hợp đồng khác nhau cho hai phiên bản, đặt namespace khác. Hợp đồng tách khỏi namespace lớp cũng hợp lý, vì không lẫn lớp với hợp đồng.

</template>
</Parallel>

<h2><span class="hh-en">Use a Task to call one async method from another</span> <span class="hh-vi">Dùng Task gọi async từ async</span></h2>

<Parallel>
<template #en>

When you mark a method with the async modifier, that method can also be awaited by other async methods. But you'll need to make one change to an asynchronous method in order to do that. Try adding this method to your GuyManager.cs:

You'll get an error, with a squiggly underline-and a very useful error message in the Error List window:

</template>
<template #vi>

Đánh dấu phương thức async thì phương thức khác await được, nhưng cần đổi một chỗ. Thêm vào GuyManager.cs:

Bạn gặp lỗi gạch đỏ, kèm thông báo hữu ích trong Error List:

</template>
</Parallel>

<figure id="fig-11-025" data-figs="11.25">
  <img src="/figs-vi/ch11/fig-11-025.jpg" alt="Fig. 11.25" />
  <figcaption><strong>Fig. 11.25</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Use a Task to call one async method from another<br><strong>Hình 11.25</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Dùng Task gọi async từ async</figcaption>
</figure>

<Parallel>
<template #en>

In order to make one async method call another, the method being called has to have the return type be the Task class (or its subclass, Task&lt;T&gt;, if the method needs to return a value). Since ReadGuy() has a void return value, all you need to do is replace void with Task in the declaration:

</template>
<template #vi>

Để async gọi async, phương thức được gọi phải trả Task (hoặc Task&lt;T&gt; nếu cần trả giá trị). ReadGuy() trả void, nên đổi void thành Task:

</template>
</Parallel>

<figure id="fig-11-026" data-figs="11.26">
  <img src="/figs-vi/ch11/fig-11-026.jpg" alt="Fig. 11.26" />
  <figcaption><strong>Fig. 11.26</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Use a Task to call one async method from another<br><strong>Hình 11.26</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Dùng Task gọi async từ async</figcaption>
</figure>

<Parallel>
<template #en>

Now the method can be called with the await operator, and it will act just like any other asynchronous method and return control when it hits an asynchronous operation. If you wanted the method to return a value, you'd make it type Task&lt;T&gt;. For example, if you wanted ReadGuyAsync() to return the Guy object that it read, you would change its return type to Task&lt;Guy&gt;.

</template>
<template #vi>

Giờ gọi được bằng await, hành xử như async khác, trả quyền điều khiển khi gặp thao tác bất đồng bộ. Muốn trả giá trị dùng Task&lt;T&gt;:.ReadGuyAsync() trả Guy thì đổi thành Task&lt;Guy&gt;.

</template>
</Parallel>

<figure id="fig-11-027" data-figs="11.27">
  <img src="/figs-vi/ch11/fig-11-027.jpg" alt="Fig. 11.27" />
  <figcaption><strong>Fig. 11.27</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Use a Task to call one async method from another<br><strong>Hình 11.27</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Dùng Task gọi async từ async</figcaption>
</figure>

<h2><span class="hh-en">Build Brian a new Excuse Manager app</span> <span class="hh-vi">Xây ứng dụng Excuse Manager mới cho Brian</span></h2>

<Parallel>
<template #en>

You know how to build XAML pages, read and write files, and serialize objects. It's time to put all of the pieces together and rebuild Brian his Excuse Manager as a Windows Store app.

Here's the main page:

</template>
<template #vi>

Bạn biết xây trang XAML, đọc ghi tệp, tuần tự hóa đối tượng. Giờ ghép mọi mảnh xây lại Excuse Manager cho Brian thành ứng dụng Windows Store. / Đây là trang chính:

</template>
</Parallel>

<figure id="fig-11-028" data-figs="11.28">
  <img src="/figs-vi/ch11/fig-11-028.jpg" alt="Fig. 11.28" />
  <figcaption><strong>Fig. 11.28</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Build Brian a new Excuse Manager app<br><strong>Hình 11.28</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Xây ứng dụng Excuse Manager mới cho Brian</figcaption>
</figure>

<figure id="fig-11-029" data-figs="11.29">
  <img src="/figs-vi/ch11/fig-11-029.jpg" alt="Fig. 11.29" />
  <figcaption><strong>Fig. 11.29</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Build Brian a new Excuse Manager app<br><strong>Hình 11.29</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Xây ứng dụng Excuse Manager mới cho Brian</figcaption>
</figure>

<h2><span class="hh-en">Separate the page, excuse, and Excuse Manager</span> <span class="hh-vi">Tách riêng trang, Excuse và Excuse Manager</span></h2>

<Parallel>
<template #en>

Your old Excuse object knew how to read and write itself, and that's not a bad way to design your objects. But there are other design choices that you can make. Your Guy Serializer app had the information about the Guy in one class, and methods to read and write Guy objects in the GuyManager class. You'll follow the same pattern for the new Excuse Manager app.

That's another example of the separation of concerns design principle that we talked about back in Chapters 5 and 6. The Guy just needs to expose the data contract; it's up to another class like GuyManager to determine what to do with that contract. And neither of those classes has any code for updating the user interface, because it's not concerned with displaying the excuse-that's the MainPage object's job.

</template>
<template #vi>

Excuse cũ tự đọc ghi, thiết kế cũng được. Nhưng có lựa chọn khác: Guy Serializer giữ dữ liệu Guy trong một lớp, phương thức đọc ghi trong GuyManager. Excuse Manager mới theo mẫu đó.

Đây là ví dụ nguyên lý tách biệt trách nhiệm Chương 5, 6: Guy chỉ cần lộ hợp đồng dữ liệu, lớp như GuyManager quyết định xử lý. Cả hai không có code cập nhật giao diện — đó là việc MainPage.

</template>
</Parallel>

<Parallel>
<template #en>

ExcuseManager CurrentExcuse FileDate NewExcuseAsync()

SetToCurrentTime()

ChooseNewFolderAsync()

OpenExcuseAsync()

OpenRandomExcuseAsync()

SaveCurrentExcuseAsync()

UpdateFileDateAsync()

SaveCurrentExcuseAsAsync()

WriteExcuseAsync()

ReadExcuseAsync()

</template>
<template #vi>

ExcuseManager CurrentExcuse FileDate NewExcuseAsync() / SetToCurrentTime() / ChooseNewFolderAsync() / OpenExcuseAsync() / OpenRandomExcuseAsync() / SaveCurrentExcuseAsync() / UpdateFileDateAsync() / SaveCurrentExcuseAsAsync() / WriteExcuseAsync() / ReadExcuseAsync()

</template>
</Parallel>

<figure id="fig-11-030" data-figs="11.30">
  <img src="/figs-vi/ch11/fig-11-030.jpg" alt="Fig. 11.30" />
  <figcaption><strong>Fig. 11.30</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Separate the page, excuse, and Excuse Manager<br><strong>Hình 11.30</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Tách riêng trang, Excuse và Excuse Manager</figcaption>
</figure>

<figure id="fig-11-031" data-figs="11.31">
  <img src="/figs-vi/ch11/fig-11-031.jpg" alt="Fig. 11.31" />
  <figcaption><strong>Fig. 11.31</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Separate the page, excuse, and Excuse Manager<br><strong>Hình 11.31</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Tách riêng trang, Excuse và Excuse Manager</figcaption>
</figure>

<Parallel>
<template #en>

Excuse The Excuse and ExcuseManager classes don't have any code for updating the user interface. Plus you can use data contract serialization or asynchronous programming in a WinForms program. Could you use them to adapt the Windows Forms version of Brian's Excuse Manager to read and write the same excuse files as your new Windows Store Excuse Manager?

</template>
<template #vi>

Excuse Excuse và ExcuseManager không có code cập nhật giao diện. Hơn nữa dùng tuần tự hóa hợp đồng hay lập trình bất đồng bộ trong WinForms cũng được. Bạn có thể dùng adapt phiên bản WinForms đọc ghi cùng tệp lý do với bản Windows Store không?

</template>
</Parallel>

<h2><span class="hh-en">Create the main page for the Excuse Manager</span> <span class="hh-vi">Tạo trang chính cho Excuse Manager</span></h2>

<Parallel>
<template #en>

Create a new Windows Store app project and replace MainPage.xaml with a new

Basic Page. You'll need a static ExcuseManager resource. Add an empty ExcuseManager class so your code compiles, then add it as a static resource to &lt;Page.Resources&gt;:

</template>
<template #vi>

Tạo dự án Windows Store thay MainPage.xaml bằng Basic Page. Cần tài nguyên tĩnh ExcuseManager. Thêm lớp ExcuseManager rỗng để code biên dịch, rồi thêm làm static resource vào &lt;Page.Resources&gt;:

</template>
</Parallel>

<figure id="fig-11-032" data-figs="11.32">
  <img src="/figs-vi/ch11/fig-11-032.jpg" alt="Fig. 11.32" />
  <figcaption><strong>Fig. 11.32</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Create the main page for the Excuse Manager<br><strong>Hình 11.32</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Tạo trang chính cho Excuse Manager</figcaption>
</figure>

```
<Page.Resources> <local:ExcuseManager x:Name="excuseManager"/> <x:String x:Key="AppName">Excuse Manager</x:String> </Page.Resources>
```

<Parallel>
<template #en>

Here's the XAML for the page-it's a simple StackPanel-based layout. Set the data context for the StackPanel to the ExcuseManager resource.

</template>
<template #vi>

Đây là XAML trang — bố cục StackPanel đơn giản. Đặt data context của StackPanel tới ExcuseManager.

</template>
</Parallel>

<figure id="fig-11-033" data-figs="11.33">
  <img src="/figs-vi/ch11/fig-11-033.jpg" alt="Fig. 11.33" />
  <figcaption><strong>Fig. 11.33</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Create the main page for the Excuse Manager<br><strong>Hình 11.33</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Tạo trang chính cho Excuse Manager</figcaption>
</figure>

```
<StackPanel Grid.Row="1" Margin="120,0,0,0" DataContext="{StaticResource ResourceKey=excuseManager}"> <TextBlock Style="{StaticResource SubheaderTextStyle}" Text="Excuse" Margin="0,0,0,10"/> <TextBox Text="{Binding CurrentExcuse.Description, Mode=TwoWay}" Margin="0,0,20,20"/> <TextBlock Style="{StaticResource SubheaderTextStyle}" Text="Results" Margin="0,0,0,10"/> <TextBox Text="{Binding CurrentExcuse.Results, Mode=TwoWay}" Margin="0,0,20,20"/> <TextBlock Style="{StaticResource SubheaderTextStyle}" Text="Last Used" Margin="0,0,0,10"/> <StackPanel Orientation="Horizontal" Margin="0,0,0,20"> <TextBox Text="{Binding CurrentExcuse.LastUsed, Mode=TwoWay}" MinWidth="300" Margin="0,0,20,0"/> <Button Content="Set to current time" Click="SetToCurrentTimeClick" Margin="0,0,20,0"/> <TextBlock Foreground="Red" Text="{Binding CurrentExcuse.DateWarning}" Style="{StaticResource SubtitleTextStyle}"/> </StackPanel> <TextBlock Style="{StaticResource SubheaderTextStyle}" Text="File Date" Margin="0,0,0,10"/> <TextBlock Text="{Binding FileDate}" Style="{StaticResource ItemTextStyle}"/> </StackPanel> The TextBox controls have a two-way data binding to properties on the CurrentExcuse object in the ExcuseManager class. The TextBlock for the file date If the user enters an invalid date, the DateWarning field will have a warning that gets displayed in this TextBlock.
```

<figure id="fig-11-034" data-figs="11.34">
  <img src="/figs-vi/ch11/fig-11-034.jpg" alt="Fig. 11.34" />
  <figcaption><strong>Fig. 11.34</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Create the main page for the Excuse Manager<br><strong>Hình 11.34</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Tạo trang chính cho Excuse Manager</figcaption>
</figure>

<Parallel>
<template #en>

is bound to the ExcuseManager's FileDate property.

</template>
<template #vi>

liên kết tới FileDate của ExcuseManager.

</template>
</Parallel>

<h2><span class="hh-en">Add the app bar to the main page</span> <span class="hh-vi">Thêm app bar vào trang chính</span></h2>

<Parallel>
<template #en>

Add a bottom app bar to the page. You'll need to uncomment OpenFileAppBarButtonStyle, SaveAppBarButtonStyle, and FolderppBarButtonStyle for the Open, Save, and Folder buttons.

There's a typo in the StandardStyles.xaml file that initially shipped with Visual Studio 2012 where the "A" was left out of FolderAppBarButtonStyle.

</template>
<template #vi>

Thêm bottom app bar. Bỏ comment OpenFileAppBarButtonStyle, SaveAppBarButtonStyle, FolderAppBarButtonStyle cho nút Open, Save, Folder.

StandardStyles.xaml phát hành cùng VS2012 có lỗi thiếu chữ "A" trong FolderAppBarButtonStyle.

</template>
</Parallel>

<figure id="fig-11-035" data-figs="11.35">
  <img src="/figs-vi/ch11/fig-11-035.jpg" alt="Fig. 11.35" />
  <figcaption><strong>Fig. 11.35</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Add the app bar to the main page<br><strong>Hình 11.35</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Thêm app bar vào trang chính</figcaption>
</figure>

<figure id="fig-11-036" data-figs="11.36">
  <img src="/figs-vi/ch11/fig-11-036.jpg" alt="Fig. 11.36" />
  <figcaption><strong>Fig. 11.36</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Add the app bar to the main page<br><strong>Hình 11.36</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Thêm app bar vào trang chính</figcaption>
</figure>

<Parallel>
<template #en>

&lt;/common:LayoutAwarePage.BottomAppBar&gt;

So how did that XAML change the picture in the button? Have a close look at one of the styles that you uncommented in StandardStyles.xaml and you'll see hex values like &amp;#xE188; for the folder and &amp;#xE1A5; for the Save button. The button content is just text in the Segoe UI Symbol font, and the icon is a Unicode character in that font.

</template>
<template #vi>

&lt;/common:LayoutAwarePage.BottomAppBar&gt; / Vậy XAML đổi hình nút thế nào? Nhìn style bạn bỏ comment thấy &amp;#xE188; cho thư mục, &amp;#xE1A5; cho Save. Nội dung nút chỉ là chữ font Segoe UI Symbol, biểu tượng là ký tự Unicode trong font đó.

</template>
</Parallel>

<figure id="fig-11-037" data-figs="11.37">
  <img src="/figs-vi/ch11/fig-11-037.jpg" alt="Fig. 11.37" />
  <figcaption><strong>Fig. 11.37</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Add the app bar to the main page<br><strong>Hình 11.37</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Thêm app bar vào trang chính</figcaption>
</figure>

<Parallel>
<template #en>

Here's how you set the button name.

To embed a hex value inside a XAML file (or any XML file), add &amp;#X to the beginning and ; to the end of the value.

Content="&amp;#x26F1;"

We'll dive into styles to understand exactly how they work later on in the book.

AutomationProperties.Name= "Random Excuse"

</template>
<template #vi>

Cách đặt tên nút. / Để nhúng hex vào XAML (hay XML), thêm &amp;#X đầu và ; cuối. / Content="&amp;#x26F1;" / Sẽ đi sâu vào styles sau. / AutomationProperties.Name= "Random Excuse"

</template>
</Parallel>

<figure id="fig-11-038" data-figs="11.38">
  <img src="/figs-vi/ch11/fig-11-038.jpg" alt="Fig. 11.38" />
  <figcaption><strong>Fig. 11.38</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Add the app bar to the main page<br><strong>Hình 11.38</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Thêm app bar vào trang chính</figcaption>
</figure>

<h2><span class="hh-en">Build the ExcuseManager class</span> <span class="hh-vi">Xây lớp ExcuseManager</span></h2>

<Parallel>
<template #en>

Don't forget to make the ExcuseManager class implement INotifyPropertyChanged.

Here's most of the code for the ExcuseManager class-you'll finish the rest of the class and build the Excuse class as an exercise. It has two public properties for binding: CurrentExcuse is the currently loaded Excuse object, and FileDate is a string that either shows the file date or the string "(no file loaded)" (if the current excuse hasn't been saved or loaded).

The ChooseNewFolderAsync() method shows a folder picker, and returns true only if the user chose a folder. Since it's an async method that returns a bool value, its return type is Task&lt;bool&gt;.

ExcuseManager CurrentExcuse FileDate NewExcuseAsync()

</template>
<template #vi>

Đừng quên ExcuseManager triển khai INotifyPropertyChanged. / Đây là phần lớn ExcuseManager — bạn hoàn thiện và xây Excuse làm bài tập. Hai thuộc tính public để liên kết: CurrentExcuse là Excuse hiện tại, FileDate là chuỗi ngày tệp hoặc "(no file loaded)".

ChooseNewFolderAsync() mở folder picker, chỉ trả true nếu người dùng chọn. Vì async trả bool, kiểu là Task&lt;bool&gt;. / ExcuseManager CurrentExcuse FileDate NewExcuseAsync()

</template>
</Parallel>

<Parallel>
<template #en>

SetToCurrentTime()

ChooseNewFolderAsync()

OpenExcuseAsync()

OpenRandomExcuseAsync()

SaveCurrentExcuseAsync()

UpdateFileDateAsync()

SaveCurrentExcuseAsAsync()

WriteExcuseAsync()

ReadExcuseAsync()

The FolderPicker is another picker that lets you choose a folder. It works just like the other pickers you've seen. Have a look at all of the pickers in the Windows.Storage. Pickers namespace: http://msdn.microsoft.com/library/windows/apps/BR207928

</template>
<template #vi>

SetToCurrentTime() / ChooseNewFolderAsync() / OpenExcuseAsync() / OpenRandomExcuseAsync() / SaveCurrentExcuseAsync() / UpdateFileDateAsync() / SaveCurrentExcuseAsAsync() / WriteExcuseAsync() / ReadExcuseAsync() / FolderPicker là picker chọn thư mục, làm như picker khác. Xem mọi picker trong Windows.Storage.Pickers: http://msdn.microsoft.com/library/windows/apps/BR207928

</template>
</Parallel>

<figure id="fig-11-039" data-figs="11.39">
  <img src="/figs-vi/ch11/fig-11-039.jpg" alt="Fig. 11.39" />
  <figcaption><strong>Fig. 11.39</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Build the ExcuseManager class<br><strong>Hình 11.39</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Xây lớp ExcuseManager</figcaption>
</figure>

```
You'll need these using statements: using System.ComponentModel; using System.IO; using System.Runtime.Serialization; using Windows.Storage; using Windows.Storage.Streams; using Windows.Storage.FileProperties; using Windows.Storage.Pickers; using Windows.UI.Popups; public Excuse CurrentExcuse { get; set; } public string FileDate { get; private set; } private Random random = new Random(); private IStorageFolder excuseFolder = null; private IStorageFile excuseFile; public ExcuseManager() { NewExcuseAsync(); } async public void NewExcuseAsync() { CurrentExcuse = new Excuse(); excuseFile = null; OnPropertyChanged("CurrentExcuse"); await UpdateFileDateAsync(); } public void SetToCurrentTime() { CurrentExcuse.LastUsed = DateTimeOffset.Now.ToString(); OnPropertyChanged("CurrentExcuse"); } public async Task<bool> ChooseNewFolderAsync() { FolderPicker folderPicker = new FolderPicker() { SuggestedStartLocation = PickerLocationId.DocumentsLibrary }; folderPicker.FileTypeFilter.Add(".xml"); IStorageFolder folder = await folderPicker.PickSingleFolderAsync(); if (folder != null) { excuseFolder = folder; return true; } MessageDialog warningDialog = new MessageDialog("No excuse folder chosen"); await warningDialog.ShowAsync(); return false; } When the user clicks the New Excuse button, the ExcuseManager resets its current excuse, then calls UpdateFileDateAsync() to update the FileDate property. The excuseFile IStorageFile property keeps track of the current excuse file. It's reset to null if the current excuse hasn't been loaded or saved. You can call an async method like NewExcuseAsync() from a regular, non-asynchronous method. Just leave off the await keyword and the method will block. The IDE will give you a warning to make sure this is what you want to do. If the user picked a folder, the method returns true. An async method that returns a Task<bool> just returns the bool value as usual. This asynchronous method returns a bool value, so its return type is Task<bool>. This method sets the LastUsed string to the current time and fires a PropertyChanged event. Task is in the System.Threading.Tasks namespace, but the IDE already added that using statement.
```

<figure id="fig-11-040" data-figs="11.40">
  <img src="/figs-vi/ch11/fig-11-040.jpg" alt="Fig. 11.40" />
  <figcaption><strong>Fig. 11.40</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Build the ExcuseManager class<br><strong>Hình 11.40</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Xây lớp ExcuseManager</figcaption>
</figure>

```
public async void OpenExcuseAsync() { FileOpenPicker picker = new FileOpenPicker { SuggestedStartLocation = PickerLocationId.DocumentsLibrary, CommitButtonText = "Open Excuse File" }; picker.FileTypeFilter.Add(".xml"); excuseFile = await picker.PickSingleFileAsync(); if (excuseFile != null) await ReadExcuseAsync(); } public async void OpenRandomExcuseAsync() { IReadOnlyList<IStorageFile> files = await excuseFolder.GetFilesAsync(); excuseFile = files[random.Next(0, files.Count())]; await ReadExcuseAsync(); } public async Task UpdateFileDateAsync() { if (excuseFile != null) { BasicProperties basicProperties = await excuseFile.GetBasicPropertiesAsync(); FileDate = basicProperties.DateModified.ToString(); } else FileDate = "(no file loaded)"; OnPropertyChanged("FileDate"); } public async void SaveCurrentExcuseAsync() { if (CurrentExcuse == null) { await new MessageDialog("No excuse loaded").ShowAsync(); return; } if (String.IsNullOrEmpty(CurrentExcuse.Description)) { await new MessageDialog("Current excuse does not have a description").ShowAsync(); return; } if (excuseFile == null) excuseFile = await excuseFolder.CreateFileAsync(CurrentExcuse.Description + ".xml", CreationCollisionOption.ReplaceExisting); await WriteExcuseAsync(); } public async Task ReadExcuseAsync() { // You'll write this method } public async Task WriteExcuseAsync() { // You'll write this method } public async void SaveCurrentExcuseAsAsync() { // You'll write this method } Uh oh! There's a bug somewhere around here. Can you spot it? You'll fix it in the next chapter. The OpenExcuseAsync() method is just like the ReadGuyAsync() method in the Guy Serializer. The IStorageFile.GetBasicPropertiesAsync() method returns a BasicProperties object with readonly DateModified and Size properties that contain the modified date and size of the file. The SaveCurrentExcuseAsync() method first checks if the current excuse is null or if it has an empty description, and displays a warning message. If there's a valid excuse, it calls WriteExcuseAsync() to write the excuse. If there's no excuse file yet, it calls the folder's CreateFileAsync() method to create it. UpdateFileDateAsync() sets the FileDate property to the last modified date of the current excuse file. If there's no excuse loaded, it sets it to a string. It's an async method that gets called by another async method, so it returns a Task.
```

<h2><span class="hh-en">Add the code-behind for the page</span> <span class="hh-vi">Thêm code-behind cho trang</span></h2>

<Parallel>
<template #en>

This is all the code-behind you need. The event handlers for the buttons just call methods in the ExcuseManager. This is a benefit of separating the concerns about managing excuses from the concerns about displaying the user interface. Your user interface code tends to be very simple, because the other classes do most of the work.

</template>
<template #vi>

Đây là toàn bộ code-behind cần. Handler nút chỉ gọi phương thức ExcuseManager. Đó là lợi ích tách trách nhiệm quản lý lý do khỏi hiển thị giao diện: code UI rất đơn giản vì lớp khác làm phần lớn.

</template>
</Parallel>

<figure id="fig-11-041" data-figs="11.41">
  <img src="/figs-vi/ch11/fig-11-041.jpg" alt="Fig. 11.41" />
  <figcaption><strong>Fig. 11.41</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Add the code-behind for the page<br><strong>Hình 11.41</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Thêm code-behind cho trang</figcaption>
</figure>

<Parallel>
<template #en>

The Random Excuse and Save buttons only work if the user selected a folder, so the Folder button's event handler method uses the ChooseNewFolderAsync() method's return value. If it returns true, it enables the Random Excuse and Save buttons.

</template>
<template #vi>

Nút Random Excuse và Save chỉ chạy khi đã chọn thư mục, nên handler Folder dùng giá trị trả ChooseNewFolderAsync(). True thì bật hai nút.

</template>
</Parallel>

<figure id="fig-11-042" data-figs="11.42">
  <img src="/figs-vi/ch11/fig-11-042.jpg" alt="Fig. 11.42" />
  <figcaption><strong>Fig. 11.42</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Add the code-behind for the page<br><strong>Hình 11.42</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Thêm code-behind cho trang</figcaption>
</figure>

```
private void OpenButtonClick(object sender, RoutedEventArgs e) { excuseManager.OpenExcuseAsync(); } private void SaveButtonClick(object sender, RoutedEventArgs e) { excuseManager.SaveCurrentExcuseAsync(); } private void NewExcuseButtonClick(object sender, RoutedEventArgs e) { excuseManager.NewExcuseAsync(); } private void SaveAsButtonClick(object sender, RoutedEventArgs e) { excuseManager.SaveCurrentExcuseAsAsync(); } private void SetToCurrentTimeClick(object sender, RoutedEventArgs e) { excuseManager.SetToCurrentTime(); } private void RandomExcuseButtonClick(object sender, RoutedEventArgs e) { excuseManager.OpenRandomExcuseAsync(); } private async void FolderButtonClick(object sender, RoutedEventArgs e) { bool folderChosen = await excuseManager.ChooseNewFolderAsync(); if (folderChosen) { saveButton.IsEnabled = true; randomButton.IsEnabled = true; } }
```

<figure id="fig-11-043" data-figs="11.43">
  <img src="/figs-vi/ch11/fig-11-043.jpg" alt="Fig. 11.43" />
  <figcaption><strong>Fig. 11.43</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Add the code-behind for the page<br><strong>Hình 11.43</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Thêm code-behind cho trang</figcaption>
</figure>

<figure id="fig-11-044" data-figs="11.44">
  <img src="/figs-vi/ch11/fig-11-044.jpg" alt="Fig. 11.44" />
  <figcaption><strong>Fig. 11.44</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Add the code-behind for the page<br><strong>Hình 11.44</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Thêm code-behind cho trang</figcaption>
</figure>

<figure id="fig-11-045" data-figs="11.45">
  <img src="/figs-vi/ch11/fig-11-045.jpg" alt="Fig. 11.45" />
  <figcaption><strong>Fig. 11.45</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Add the code-behind for the page<br><strong>Hình 11.45</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Thêm code-behind cho trang</figcaption>
</figure>

<figure id="fig-11-046" data-figs="11.46">
  <img src="/figs-vi/ch11/fig-11-046.jpg" alt="Fig. 11.46" />
  <figcaption><strong>Fig. 11.46</strong> Figure from Chapter 11: XAML, File I/O, and Data Contract Serialization — Add the code-behind for the page<br><strong>Hình 11.46</strong> Hình từ Chương 11: XAML, File I/O và Tuần tự hóa Hợp đồng Dữ liệu — Thêm code-behind cho trang</figcaption>
</figure>

<Parallel>
<template #en>

Here are the methods that you needed to add to the ExcuseManager class. Make sure the class extends INotifyPropertyChanged.

</template>
<template #vi>

Đây là phương thức thêm vào ExcuseManager. Đảm bảo lớp mở rộng INotifyPropertyChanged.

</template>
</Parallel>

```
public async Task ReadExcuseAsync() { using (IRandomAccessStream stream = await excuseFile.OpenAsync(FileAccessMode.Read)) using (Stream inputStream = stream.AsStreamForRead()) { DataContractSerializer serializer = new DataContractSerializer(typeof(Excuse)); CurrentExcuse = serializer.ReadObject(inputStream) as Excuse; } await new MessageDialog("Excuse read from " + excuseFile.Name).ShowAsync(); OnPropertyChanged("CurrentExcuse"); await UpdateFileDateAsync(); } public async Task WriteExcuseAsync() { using (IRandomAccessStream stream = await excuseFile.OpenAsync(FileAccessMode.ReadWrite)) using (Stream outputStream = stream.AsStreamForWrite()) { DataContractSerializer serializer = new DataContractSerializer(typeof(Excuse)); serializer.WriteObject(outputStream, CurrentExcuse); } await new MessageDialog("Excuse written to " + excuseFile.Name).ShowAsync(); await UpdateFileDateAsync(); } public async void SaveCurrentExcuseAsAsync() { FileSavePicker picker = new FileSavePicker { SuggestedStartLocation = PickerLocationId.DocumentsLibrary, SuggestedFileName = CurrentExcuse.Description, CommitButtonText = "Save Excuse File" }; picker.FileTypeChoices.Add("XML File", new List<string>() { ".xml" }); IStorageFile newExcuseFile = await picker.PickSaveFileAsync(); if (newExcuseFile != null) { excuseFile = newExcuseFile; await WriteExcuseAsync(); } } public event PropertyChangedEventHandler PropertyChanged; private void OnPropertyChanged(string propertyName) { PropertyChangedEventHandler propertyChangedEvent = PropertyChanged; if (propertyChangedEvent != null) { propertyChangedEvent(this, new PropertyChangedEventArgs(propertyName)); } } The methods to read and write Excuse objects are very similar to the corresponding methods in the Guy Serializer. Here's the normal code to fire the PropertyChanged event. The SaveCurrentExcuseAsAsync() method shows a picker and then saves the excuse to the file it picked. It updates the excuseFile field to keep track of the new file that was saved (so the Save button saves to this new file).
```

```
using System.ComponentModel; using System.Runtime.Serialization; [DataContract(Namespace="http://www.headfirstlabs.com/ExcuseManager")] class Excuse : INotifyPropertyChanged { public string DateWarning { get; set; } [DataMember] public string Description { get; set; } [DataMember] public string Results { get; set; } [DataMember] private DateTime lastUsed = DateTime.MinValue; public string LastUsed { get { if (lastUsed != DateTime.MinValue) return lastUsed.ToString(); else return String.Empty; } set { DateTime d = DateTime.MinValue; bool dateIsValid = DateTime.TryParse(value, out d); lastUsed = d; if (!String.IsNullOrEmpty(value) && !dateIsValid) { DateWarning = "Invalid date: " + value; } else DateWarning = String.Empty; OnPropertyChanged("DateWarning"); } } public event PropertyChangedEventHandler PropertyChanged; private void OnPropertyChanged(string propertyName) { PropertyChangedEventHandler propertyChangedEvent = PropertyChanged; if (propertyChangedEvent != null) { propertyChangedEvent(this, new PropertyChangedEventArgs(propertyName)); } } } Applying the [DataMember] attribute to the lastUsed backing field causes that field to get written and read during serialization or deserialization. If lastUsed is set to DateTime. MinValue, the DateWarning field is set to a warning to display to the user. If the user entered a valid date value, DateTime.TryParse() will convert it to a DateTime and return true. If not, it will leave the value d set to DateTime.MinValue. Here's the new Excuse class. It's got a data contract that includes the Description and Results properties and the lastUsed backing field for the LastUsed property. chapter. But if you copied and pasted it into your Excuse or ExcuseManager
```

<Parallel>
<template #en>

This is the same code to fire a PropertyChanged event from earlier in the class and forgot to add : INotifyPropertyChanged to the class declaration, the controls on the page won't set up data binding. That means your objects will fire their PropertyChanged events, but without page controls listening for those events, the data binding will not work. That can be a frustrating bug!

</template>
<template #vi>

Đây là cùng code bắn PropertyChanged như trước; nếu quên thêm : INotifyPropertyChanged vào khai báo lớp, điều khiển không thiết lập liên kết. Đối tượng vẫn bắn sự kiện nhưng không ai lắng nghe, nên liên kết không hoạt động — lỗi khá bực!

</template>
</Parallel>
