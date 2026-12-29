# 分分 FenFen

拍收据，点谁吃了什么，按真正花掉的马币算好每个人要还多少。
这是一个主画面网页 app：免费、不用 App Store、不用续约，装好之后没网也能用。

## 一、放上 GitHub Pages（只做一次，约 5 分钟）

1. 登入 github.com，开一个新的 repository，名字写 `fenfen`，选 **Public**，按 Create repository。
2. 在 repository 里按 **uploading an existing file**（或 Add file，Upload files）。
3. 把这个文件夹里的**所有文件**一次选起来上传。要选里面的文件，不是整个 zip。
4. 等全部传完，按 **Commit changes**。
5. 到 **Settings**，左边 **Pages**。Source 选 **Deploy from a branch**，Branch 选 **main** 和 **/ (root)**，按 **Save**。
6. 等一两分钟。网址是 `https://你的用户名.github.io/fenfen/`

在 iPhone 上做也可以：先在「文件」里点一下 zip 解压，上传时点「选取文件」，进到文件夹，右上角「…」选「选择」，再「全选」。

## 二、装到 iPhone

1. 用 **Safari** 打开上面的网址。
2. 点分享按钮，选 **添加到主屏幕**，「作为网页 App 打开」要开着，点 **添加**。
3. 从主画面的「分分」图标打开。以后都从图标开，资料才会一直留着。
4. 到 **设置，出发前检查**，下载识别包（20 MB）。在马来西亚先弄好，到中国没网也能读收据。

朋友要用的话，把网址发给他们，照第二部分做就可以。每个人的资料只在自己的手机里。

## 三、更新

把新文件用同样的方法上传，盖掉旧的。打开 app 时会出现「有新版本」。

## 资料

所有旅程、账单和照片只存在手机里，不会上传。删掉主画面的图标，资料也会一起删掉，所以记得在 **设置，备份和还原** 做备份。

## 用到的开源项目

PP-OCRv6 文字识别模型（Apache-2.0）、ONNX Runtime Web（MIT）、React（MIT）、Phosphor Icons（MIT）。参考汇率来自 Frankfurter。
