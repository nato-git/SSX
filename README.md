# SSX
![SSX](image/SSX.jpeg)
### version-1.0.0
SSXはCSSへのコンパイラです。リストのような書き方で、プロパティの分類ごとに分けて書くことができます。分類ごとに分けられるのでCSSをよりわかりやすく書くことができます。

## インストール方法

ターミナルで以下のコマンドを実行する。
```cmd
npm install -D typescript
```
```cmd
npx tsc --init
```
```cmd
npm install github:nato-git/SSX
```
package.jsonに以下を書き加える。
```json
{
  "scripts": {
    "convert": "ssx"
  }
}
```

## 更新方法

ターミナルで以下のコマンドを実行する。
```cmd
npm update ssx
```
```cmd
npm rebuild ssx
```

## 使用方法

ここでは、headerなどをクラス、bgなどを属性、colorなどをプロパティ、#fffなどを値という。また、記入するファイルは **src/index.ssx** 、出力されるファイルは **dist/css/index.css** とする。  
クラスからは```[]```で属性を囲う。属性からは```{}```でプロパティを囲い、その後属性などが続く場合```{}```の終わりには **必ず** ```,```をつける。htmlのクラスにあたるものにははじめに```CLASS```、IDにあたるものには```ID```と書く。  

### 注意
 **bg.color = #000; と書くことはできない。**  

例：
```
header = [
    bg = {
        color = #ffffff;
    },
    border = {
        color = #000000;
    }
]

CLASS thisclass = [
    border = {
        color = #ff0000;
        width = 3px;
    },
    bg = {
        color = #111111;
    },
    font = {
        color = #eeeeee;
        size = 10px;
    },
    padding = {
        body = 4px;
    }
]

ID thisid = [
    margin = {
        left = 10px;
        right = 3px;
    },
    padding = {
        top = 5px;
    },
    ui = {
        cursor = pointer;
    }
]
```

ssxからcssへ変換するためには
```cmd
npm run convert
```
を実行する。

ssxとcssの対応表は **[Jsonファイル](src/ssx.json)** を確認する。

## 使用言語等

TypeScript、Jsonで制作しました。npmで実行できるようにしています。

## 制作背景

私自身CSSが苦手で、もっとわかりやすくCSSを書くことができないかと思い、このコンパイラを制作しました。また、CSSを書いている際に色々な要素を混ぜて書いてしまうため、プロパティの分類ごとに分けて書きたいと思い、このようなコンパイラになりました。

## 工夫点

クラスやIDの書き方を大文字にすることで、どこについて書いているかわかりやすくしました。SSXからCSSに変換した際に大きく空白が生まれてしまっていたので、余分な空白は消すようにしました。