
import React from 'react';
import { TopicData } from '../types';

export const HTML_NOTES: TopicData = {
  id: 'html',
  name: 'HTML',
  fullTitle: 'Complete HTML Comprehensive Study Guide',
  icon: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="w-12 h-12">
      <path fill="#E44D26" d="M71 460L30 0h451l-41 460-185 52" />
      <path fill="#F16529" d="M256 472l149-41 35-394H256" />
      <path fill="#EBEBEB" d="M256 208H181l-5-58h80V94H109l2 19 18 204h127zm0 147l-1 0-63-17-4-45h-56l7 89 116 32 1 0z" />
      <path fill="#FFF" d="M255 208v56h68l-7 78-61 17v58l113-31 2-23 14-156 2-19h-19zm0-114v56h137l2-19 3-37H255z" />
    </svg>
  ),
  sections: [

    {
      title: "1) WHAT IS WORLD WIDE WEB (WWW)?",
      content: [
        "world wide web commonly refered as www/w3/web. It is a system interconnected public web pages accessable through internet.",
        "-->If we want to create a web we need atleast 2 components i.e, client computer and a web server.",
        "-->with the help of internet only we are able to connect to the server, without it won't possible."
      ]
    },
    {
      title: "INTERNET:(Interconnected Network)",
      content: [
        "TCP: Transmission control protocol",
        "IP: Internet protocol",
        "The internet is a global network of interconnected computer networks that use a standardized set of protocols(such as TCP/IP) to facilitate the exchange of data and information.It is a vast infrastructure that connects millions of devices including computers, servers,routers and other network-enable devies across the world.",
        "(or)",
        "The internet enables communication information sharing and access to various online sevices and resources. It provides a platform for individuals,organizations and governments to connect,collabraye and exchange information regardless of geographical boundaries."
      ]
    },
    {
      title: "What is Web Browser?",
      content: [
        "A web browser is a software application that alllows users to access, view and intract with others on the world wide web.It serves as a user interface for navigating and display web page, websites and web based applications and also it helps to render the HTML,CSS,Javascript etc."
      ]
    },
    {
      title: "what is web server?",
      content: [
        "A web server is a software and hardware that uses http and other protocols to respond to client request made over the www.",
        "http: hyper text transfer protocol",
        "url: uniform resource locator"
      ]
    },
    {
      title: "What is website?",
      content: [
        "How to access websites?",
        "website is the collection of web pages different multimedia content such as text images and viedos which can be accessed by the url,which you can see in the address bar of the browser.",
        "for example: https://www.google.com",
        "when we type a certain url in a browser search bar, the browser request the page from the webserver and the web server returns the requried web page and it content to the browser.Now it differs how the server returns the requried information in the case of static and dynamic websites."
      ]
    },
    {
      title: "TYPES OF WEBSITES.............",
      content: [
        "1)static website",
        "2)dynamic website",
        "1)Static Website",
        "web pages are returned by the server which are prebuilt source code files built using simple languages such as html,css,js.\"There is no processing of the content on the server (according to the user) in static website.web pages are returned by the server with no change.\"therfore,static websites are fast,also they are less costly.",
        "Note: Static does not mean that it will not respond to user actions,these websites are called static because these cannot be manipulated on the server.",
        "2)Dynamic Website",
        "web pages are returned by the server which are processed during runtime means they are not prebuilt web pages but they are build during runtime according to the user's demand with the help of server-side scripting languages such as php,nodejs,asp.net and many more supported by the server. so they are slower than static websites but updates and intaction with database are possible.",
        "Dynamic websites are used over static websites are updates can be done very easily as compared to static website(Where altring in every page is requried) but in dynamic websites it is possible to do common changes once and it will reflect in all the web pages."
      ]
    },
    {
      title: "Difference betweeen Static website and Dynamic website?",
      content: [
        "Static website:",
        "1)content of web pages can't be change at runtime.",
        "2)It is faster to load as compared to dynamic website",
        "3)cheaper development costs",
        "4)html,css,js is used for developing the websites",
        "5)same content is delevered everytime the page is loaded.",
        "examples: any educations websites",
        "Dynamic website:",
        "1)content of web pages can be changed.",
        "2)It is slower than static website.",
        "3)More development costs.",
        "4)server side languages such as PHP,Nodejs etc are used.",
        "5)content may changes everytime the page is loaded."
      ]
    },
    {
      title: "installation process for vscode:",
      content: [
        "step 1:",
        "open google chrome and search \"visual studio code for windows\" download and install.",
        "step 2:",
        "open vs code and open extensions section and search live server and install.",
        "step 3:",
        "create a folder on desktop and name it as WEB Technology.",
        "step 4:",
        "open that folder and right click and select the open with vs code",
        "or",
        "open that folder in address bar type \"cmd\" press enter. then it will open command prompt . in command prompt type \"code .\" press enter."
      ]
    },
    {
      title: "How to create a html file in vs code",
      content: [
        "step 1:",
        "in vs code top left side corner we can see one file icon click on it , give your file name with .html file extension. press enter",
        "step 2:",
        "press shit+1 you will get ! and press enter or type html:5 press enter."
      ]
    },
    {
      title: "what is html tag?",
      content: [
        "HTML tags are the predefined keywords on a web page that define how your web browser must formate and display your web page.",
        "Almost all tags contains two parts",
        "1.opening tag",
        "2.closing tag",
        "ex: <html></html>"
      ]
    },
    {
      title: "what is an html elements?",
      content: [
        "The HTML element is everything from the start tag to the end tag",
        "ex: <tagname> content goes here .....</tagname>"
      ]
    },
    {
      title: "what is head tag?",
      content: [
        "the head element is a container for metadata.(metadat is data about the html document).the head element contains machine readable information about the document like style sheet ,title, script other metadata.",
        "Note:Head tag primarily holds information for machine processing, not for the human readability."
      ]
    },
    {
      title: "what is body tag?",
      content: [
        "the body tag defines the document's body. the body element contains all the content of an html document, such as headings,tables,lists etc.",
        "Note: only one body tag should be in a single html document."
      ]
    },
    {
      title: "HTML Headings",
      content: [
        "HTML headings are defined with the <h1> to <h6> tags.",
        "<h1> defines the most important heading. <h6> defines the least important heading."
      ],
      language: 'html',
      code: `<h1>This is a heading 1</h1>
<h2>This is a heading 2</h2>
<h6>This is a heading 6</h6>`
    },
    {
      title: "horizontal line:",
      content: [
        "The <hr> tag in HTML stands for \"horizontal rule.\" It is a self-closing tag that is used to create a thematic break or horizontal line in a webpage.",
        "The <hr> tag is primarily used to separate content or sections within a document, providing visual clarity and structure to the page.",
        "The <hr> element is used to separate content (or define a change) in an HTML page",
        "Thematic Break: It is often used to denote a thematic break between different sections of content within a webpage. For example, you might use <hr> to separate different topics in an article, distinguish sections of a form, or divide content within a blog post.",
        "The <hr> tag is an empty tag, which means that it has no end tag."
      ],
      language: 'html',
      code: `<p>Paragraph 1</p>
<hr>
<p>Paragraph 2</p>`
    },
    {
      title: "HTML Line Breaks",
      content: [
        "The HTML <br> element defines a line break.",
        "Use <br> if you want a line break (a new line) without starting a new paragraph.",
        "The <br> tag is an empty tag, which means that it has no end tag."
      ],
      language: 'html',
      code: `<p>This is a<br>paragraph with a line break.</p>`
    },
    {
      title: "HTML Entities & Formatting tags in html:",
      content: [
        "<p> Defines a paragraph",
        "<hr> Defines a horizontal rule in the content",
        "<br> Inserts a single line break",
        "<pre> Defines pre-formatted text",
        "HTML Entities",
        "Reserved characters in HTML must be replaced with entities:",
        "< (less than) = &lt;",
        "> (greather than) = &gt;",
        "Formatting tags:",
        "<b> - Bold text",
        "<strong> - Important text",
        "<i> - Italic text",
        "<em> - Emphasized text",
        "<mark> - Marked text",
        "<del> - Deleted text",
        "<sub> - Subscript text",
        "<sup> - Superscript text",
        "<abbr> - abbreviation text",
        "<u> - underline the text"
      ]
    },
    {
      title: "LIST IN HTML:",
      content: [
        "HTML lists allow web developers to group a set of related items in lists.",
        "Types of list in html",
        "1) Ordered HTML list",
        "The HTML <ol> tag defines an ordered list. An ordered list can be numerical or alphabetical.",
        "An ordered list starts with the <ol> tag. Each list item starts with the <li> tag.",
        "The list items will be marked with numbers by default.",
        "The type attribute of the <ol> tag, defines the type of the list item marker",
        "type=\"1\" - The list items will be numbered with numbers (default)",
        "type=\"A\" - The list items will be numbered with uppercase letters",
        "type=\"a\" - The list items will be numbered with lowercase letters",
        "type=\"I\" - The list items will be numbered with uppercase roman number",
        "type=\"i\" - The list items will be numbered with lowercase roman number",
        "By default, an ordered list will start counting from 1. If you want to start counting from a specified number, you can use the start attribute."
      ],
      language: 'html',
      code: `<ol start="10">
  <li>Coffee</li>
  <li>Tea</li>
  <li>Milk</li>
</ol>`
    },
    {
      title: "2) Unordered list",
      content: [
        "The HTML <ul> tag defines an unordered (bulleted) list.",
        "An unordered list starts with the <ul> tag. Each list item starts with the <li> tag.",
        "The list items will be marked with bullets (small black circles) by default.",
        "The CSS list-style-type property is used to define the style of the list item marker. It can have one of the following values.",
        "disc Sets the list item marker to a bullet (default)",
        "circle Sets the list item marker to a circle",
        "square Sets the list item marker to a square",
        "none The list items will not be marked"
      ],
      language: 'html',
      code: `<ul style="list-style-type:disc;">
  <li>Coffee</li>
  <li>Tea</li>
  <li>Milk</li>
</ul>`
    },
    {
      title: "3) Description List:",
      content: [
        "A description list is a list of terms, with a description of each term.",
        "The <dl> tag defines the description list, the <dt> tag defines the term (name), and the <dd> tag describes each term."
      ],
      language: 'html',
      code: `<dl>
  <dt>Coffee</dt>
  <dd>- black hot drink</dd>
  <dt>Milk</dt>
  <dd>- white cold drink</dd>
</dl>`
    },
    {
      title: "4) Nested List",
      content: [
        "Lists can be nested (list inside list):"
      ]
    },
    {
      title: "HTML Tables:",
      content: [
        "HTML tables allow web developers to arrange data into rows and columns.",
        "<table></table> tag is used to defines a table in html.",
        "Each table row starts with a <tr> and ends with a </tr> tag.",
        "The <th> tag defines a header cell in an HTML table.",
        "The <td> tag defines a standard data cell in an HTML table.",
        "In HTML tables are created in row by row.",
        "The <thead> tag is used to group header content in an HTML table.",
        "The <tbody> tag is used to group the body content in an HTML table.",
        "The <tfoot> tag is used to group footer content in an HTML table.",
        "The <caption> tag defines a table caption. The <caption> tag must be inserted immediately after the <table> tag.",
        "To make a cell span over multiple columns, use the colspan attribute.",
        "To make a cell span over multiple rows, use the rowspan attribute.",
        "The <colgroup> tag specifies a group of one or more columns in a table for formatting.",
        "The <col> tag specifies column properties for each column with <colgroup> element."
      ],
      language: 'html',
      code: `<table>
  <caption>Monthly Savings</caption>
  <tr>
    <th>Month</th>
    <th>Savings</th>
  </tr>
  <tr>
    <td>January</td>
    <td>$100</td>
  </tr>
</table>`
    },
    {
      title: "HTML <a></a> (anchor) tag:",
      content: [
        "The <a> tag defines a hyperlink, which is used to link from one page to another.",
        "The most important attribute of the <a> element is the href attribute, which indicates the link's destination.",
        "By default, links will appear as follows in all browsers:",
        "• An unvisited link is underlined and blue",
        "• A visited link is underlined and purple",
        "• An active link is underlined and red",
        "NOTE: If the <a> tag has no href attribute, it is only a placeholder for a hyperlink.",
        "Attributes for a tag:",
        "1) href: Specifies the URL of the page the link goes to. Example: <a href=\"https://www.google.com\">Visit Google</a>",
        "2) target: Specifies where to open the linked document. (_blank, _self, _parent, _top)",
        "3) download: Specifies that the target will be downloaded when a user clicks on the hyperlink. If the value is omitted, the original filename is used. Example: <a href=\"/images/schoolimage.jpg\" download>click</a>"
      ]
    },
    {
      title: "HTML <img> Tag:",
      content: [
        "The <img> tag is used to embed an image in an HTML page.",
        "The <img> tag has two required attributes:",
        "• src - Specifies the path to the image",
        "• alt - Specifies an alternate text for the image, if the image for some reason cannot be displayed",
        "Images are not technically inserted into a web page; images are linked to web pages. The <img> tag creates a holding space for the referenced image.",
        "Note: Also, always specify the width and height of an image. If width and height are not specified, the page might flicker while the image loads."
      ],
      language: 'html',
      code: `<img src="img_girl.jpg" alt="Girl in a jacket" width="500" height="600">`
    },
    {
      title: "HTML <audio> Tag:",
      content: [
        "The <audio> tag is used to embed sound content in a document, such as music or other audio streams.",
        "The text between the <audio> and </audio> tags will only be displayed in browsers that do not support the <audio> element.",
        "There are three supported audio formats in HTML: MP3, WAV, and OGG.",
        "Attributes: autoplay, controls, loop, muted."
      ],
      language: 'html',
      code: `<audio controls>
  <source src="horse.ogg" type="audio/ogg">
  <source src="horse.mp3" type="audio/mpeg">
Your browser does not support the audio element.
</audio>`
    },
    {
      title: "HTML <video> Tag:",
      content: [
        "Same as audio tag"
      ]
    },
    {
      title: "The <figure> and <figcaption> tags:",
      content: [
        "The <figure> tag specifies self-contained content, like illustrations, diagrams, photos, code listings, etc.",
        "The <figcaption> tag defines a caption for a <figure> element.",
        "The <figcaption> element can be placed as the first or last child of the <figure> element."
      ]
    },
    {
      title: "The <details> and <summary> tags:",
      content: [
        "The <details> tag specifies additional details that the user can open and close on demand.",
        "The <details> tag is often used to create an interactive widget that the user can open and close. By default, the widget is closed. When open, it expands, and displays the content within.",
        "The <summary> tag defines a visible heading for the <details> element. The heading can be clicked to view/hide the details.",
        "Note: The <summary> element should be the first child element of the <details> element."
      ]
    },
    {
      title: "The <form> tag :",
      content: [
        "The <form> tag is used to create an HTML form for user input.",
        "The <input> tag specifies an input field where the user can enter data.",
        "The <input> element is the most important form element.",
        "The <input> element can be displayed in several ways, depending on the type attribute.",
        "The different input types are as follows:",
        "<input type=\"text\"> (default value)",
        "<input type=\"email\">",
        "<input type=\"number\">",
        "<input type=\"password\">",
        "<input type=\"tel\">",
        "<input type=\"date\">",
        "<input type=\"checkbox\">",
        "<input type=\"radio\">",
        "<input type=\"range\">",
        "<input type=\"submit\">",
        "<input type=\"search\">",
        "<input type=\"reset\">",
        "<input type=\"url\">",
        "<input type=\"button\">"
      ]
    },
    {
      title: "Semantic vs Non-Semantic Elements",
      content: [
        "HTML tags are classified into two types.",
        "• Semantic",
        "• Non-Semantic",
        "Semantic Elements:",
        "Semantic elements have meaningful names that tell about the type of content. For example header, footer, table, … etc. HTML5 introduces many semantic elements as mentioned below which make the code easier to write and understand for the developer as well as instruct the browser on how to treat them.",
        "• <article> It contains independent content which doesn’t require any other context blog Post, Newspaper Article, etc.",
        "• <aside> It is used to place content in a sidebar i.e. aside from the existing content. It is related to surrounding content.",
        "• <details> “details” defines additional details that the user can hide or view. “summary” defines a visible heading for a “details” element.",
        "• <figcaption> These are used to add an image to a web page with a small description.",
        "• <figure> These are used to add an image to a web page with a small description.",
        "• <footer> Footer located at the bottom of any article or document, they can contain contact details, copyright information etc. There can be multiple footers on a page.",
        "• <header> As the name suggests, it is for the header of a section introductory of a page. There can be multiple headers on a page.",
        "• <main> It defines the main content of the document. The content inside the main tag should be unique.",
        "• <nav> It is used to define a set of navigation links in the form of a navigation bar or nav menu.",
        "• <section> A page can be split into sections like Introduction, Contact Information, Details, etc and each of these sections can be in a different section tag.",
        "Non-Semantic Elements:",
        "Tags like div, and span fall under the Non-Semantic categories as their names don’t tell anything about what kind of content is present inside them."
      ]
    }
  ]
};

export const CSS_NOTES: TopicData = {
  id: 'css',
  name: 'CSS',
  fullTitle: 'Complete CSS Styling Guide',
  icon: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="w-12 h-12">
      <path fill="#264DE4" d="M71 460L30 0h451l-41 460-185 52" />
      <path fill="#2965F1" d="M256 472l149-41 35-394H256" />
      <path fill="#EBEBEB" d="M256 208H181l-5-58h80V94H109l2 19 18 204h127zm0 147l-1 0-63-17-4-45h-56l7 89 116 32 1 0z" />
      <path fill="#FFF" d="M255 208v56h68l-7 78-61 17v58l113-31 2-23 14-156 2-19h-19zm0-114v56h137l2-19 3-37H255z" />
    </svg>
  ),
  sections: [
    {
      title: "What is CSS?",
      content: [
        "CSS stands for Cascading Style Sheet.",
        "Used to give styling to the web pages which is structured by the HTML language.",
        "There are three ways in CSS to Style the Web pages:",
        "1. Inline CSS",
        "2. Internal CSS",
        "3. External CSS",
        "4. Import."
      ]
    },
    {
      title: "1. Inline CSS",
      content: [
        "Inline CSS code is written in the opening tag of the HTML element by using style attribute.",
        "Syntax: <p style=\" \"> </p>"
      ],
      language: 'html',
      code: `<p style="color: blue;">This is inline CSS</p>`
    },
    {
      title: "2. Internal CSS",
      content: [
        "Internal CSS code is written in the head section of an HTML element using <style> tag.",
        "Syntax:"
      ],
      language: 'html',
      code: `<head>
  <style>
    tag_name {
      property: value;
    }
  </style>
</head>`
    },
    {
      title: "3. External CSS",
      content: [
        "External CSS styling can be done by creating a external CSS file with file_name.css extention and providing the link between that CSS file to HTML file by <link> tag in the head section of HTML element.",
        "Syntax:"
      ],
      language: 'html',
      code: `<head>
  <link rel="stylesheet" href="file_name.css">
</head>`
    },
    {
      title: "4. @import",
      content: [
        "This Styling can be done by linking one CSS file to another CSS file.",
        "Syntax: @import url(file_name.css)",
        "NOTE: The first priority is inline CSS.",
        "Import should be written in very first line of the CSS file which has to be linked.",
        "But the priorities of the Internal and External CSS varies accordingly depending on the declared position.",
        "if:",
        "<link rel=\"stylesheet href=\"index.css\">",
        "<style> </style>",
        "Here, the first priority is for Internal CSS.",
        "if:",
        "<style> </style>",
        "<link rel=\"stylesheet href=\"index.css\">",
        "Here, the first priority is for External CSS."
      ]
    },
    {
      title: "SELECTOR",
      content: [
        "Selectors are used to select the particular HTML element and to style them.",
        "There are five types of Selectors:",
        "1. Simple Selectors",
        "2. Combinator Selectors",
        "3. Attribute Selectors",
        "4. Pseudo Element Selectors.",
        "5. Pseudo Classes Selectors."
      ]
    },
    {
      title: "Simple Selectors",
      content: [
        "Simple selectors style the HTML element in five ways:",
        "1. Id Selector.",
        "2. Class Selector.",
        "3. Tagname.",
        "4. Groupname.",
        "5. Universe."
      ]
    },
    {
      title: "Id Selector",
      content: [
        "Id selector targets only individual element in the HTML document.",
        "Prefix symbol used for id selector is # (hash)"
      ],
      language: 'css',
      code: `#demo {
  color: red;
  background: yellow;
}`
    },
    {
      title: "Class Selector",
      content: [
        "Class selector targets multiple elements in the HTML document.",
        "Prefix symbol used for id selector is . (dot)"
      ],
      language: 'css',
      code: `.test {
  color: red;
  background: yellow;
}`
    },
    {
      title: "Tagname Selector",
      content: [
        "Tagname selector targets the HTML elements by tag name.",
        "There is no symbol used in tagname selectors."
      ],
      language: 'css',
      code: `h1 {
  color: magenta;
  background: green;
}
h2 {
  color: red;
  background: black;
}
h3 {
  color: yellow;
  background: orange;
}`
    },
    {
      title: "Grouping Selector",
      content: [
        "Groupname selector targets a group of HTML elements by tagname separated by commas."
      ],
      language: 'css',
      code: `p, div, h4 {
  color: magenta;
  background: green;
}`
    },
    {
      title: "Universal Selector",
      content: [
        "Universal Selectors targets every HMTL element.",
        "The symbol of Universal Selector is *",
        "There is no selector is declared in css."
      ],
      language: 'css',
      code: `* {
  color: yellow;
  background: magenta;
}`
    },
    {
      title: "Color Property",
      content: [
        "Colors are specified using predefined color names, or RGB, HEX, HSL, RGBA, HSLA values.",
        "• An RGB color value represents RED, GREEN, and BLUE light sources.",
        "• RGBA color values are an extension of RGB color values with an alpha channel - which specifies the opacity for a color. rgba(red, green, blue, alpha). The alpha parameter is a number between 0.0 (fully transparent) and 1.0 (not transparent at all)",
        "• HEX, A hexadecimal color is specified with: #RRGGBB, where the RR (red), GG (green) and BB (blue) hexadecimal integers specify the components of the color. Where rr (red), gg (green) and bb (blue) are hexadecimal values between 00 and ff (same as decimal 0-255). Sometimes you will see a 3-digit hex code in the CSS source.The 3-digit hex code is a shorthand for some 6-digit hex codes.",
        "• HSL stands for hue, saturation, and lightness.hsl(hue, saturation, lightness). Hue is a degree on the color wheel from 0 to 360. 0 is red, 120 is green, and 240 is blue.",
        "• HSLA color values are an extension of HSL color values with an alpha channel - which specifies the opacity for a color. The alpha parameter is a number between 0.0 (fully transparent) and 1.0 (not transparent at all). hsla(hue, saturation, lightness, alpha)",
        "Note: CSS/HTML support 140 standard color names.",
        "Example: color: color-name | rgb() | hex | hsl () | rgba() | hsla();"
      ]
    },
    {
      title: "CSS background properties",
      content: [
        "The CSS background properties are used to add background effects for elements.",
        "• background-color: The background-color property specifies the background color of an element. Example: background-color: lightblue;",
        "• background-image: The background-image property specifies an image to use as the background of an element. By default, the image is repeated so it covers the entire element",
        "• background-repeat: repeat-x | repeat-y | no-repeat;",
        "• background-position : right top | center | right bottom",
        "• background-attachment: specifies whether the background image should scroll or be fixed. fixed | scroll;",
        "• background-size: cover | contain;",
        "7. background: Use the shorthand property to set the background properties in one declaration.",
        "Example: background: #ffffff url(\"img_tree.png\") no-repeat right top;"
      ]
    },
    {
      title: "BOX Model",
      content: [
        "Box Model is essentially a box that wraps around every HTML element. Box Model is used to design and layout.",
        "The CSS Box Model consists of Margin, Border, Padding and the actual Content.",
        "Content: It is the content of the HTML element.",
        "Padding: It is the space after the content.",
        "Border: It is the Border of the HTML element.",
        "Margin: It is the space after the Border of an HTML element.",
        "Padding and Margin allow up to four values."
      ]
    },
    {
      title: "Combinator Selector",
      content: [
        "Combinator Selectors are used to style the combination of HTML elements.",
        "There are four Combinator Selectors:",
        "1. Descendent Selectors",
        "2. Child Selectors",
        "3. Adjacent Sibling Selectors",
        "4. General Sibling Selectors"
      ]
    },
    {
      title: "1. Descendent Selectors",
      content: [
        "This Selector targets both direct and indirect children of a parent tag. The symbol is (space)",
        "Syntax: parent_tag child_tag{property: value;}"
      ]
    },
    {
      title: "2. Child Selectors",
      content: [
        "This Selector targets the only the direct children of the parent tag. The symbol is > (greater than)",
        "Syntax: parent_tag > child_tag{property: value;}"
      ]
    },
    {
      title: "3. Adjacent Selectors",
      content: [
        "This Selector targets the element which is the first sibling of the targeted HTML tag or element.",
        "(or)",
        "This Selector targets the element which is exactly adjacent to the targeted HTML tag or element.",
        "The symbol is + (plus)",
        "Syntax: parent_tag + target_tag{property: value;}"
      ]
    },
    {
      title: "4. General Sibling Selectors",
      content: [
        "This Selector targets all the siblings of the target HTML tag or element.",
        "(or)",
        "This Selector targets all the adjacent tags of the target HTML tag or element. The symbol is ~ (tilde)",
        "Syntax: parent_tag ~ target_tag{property: value;}"
      ]
    },
    {
      title: "CSS Pseudo Classes Selectors",
      content: [
        "A Pseudo class in CSS is used to define the special state of an element. It can be combined with a CSS selector to add an effect to existing elements based on their states. For Example, changing the style of an element when the user hovers over it, or when a link is visited. All of these can be done using Pseudo Classes in CSS.",
        "Note that pseudo-class names are not case-sensitive.",
        "Syntax:",
        "selector: pseudo-class { property: value; }",
        "There are many Pseudo-classes in CSS but the ones that are most commonly used are as follows:",
        "1):hover",
        "2):active",
        "3):focus",
        "4):visited",
        "5):first-child",
        "6):nth-child(n)"
      ]
    },
    {
      title: "1) :hover",
      content: [
        "This pseudo-class is used to add a special effect to an element when our mouse pointer is over it."
      ],
      language: 'css',
      code: `.box {
  background-color: yellow;
  width: 300px;
  height: 200px;
  margin: auto;
  font-size: 40px;
  text-align: center;
}
.box:hover {
  background-color: orange;
}`
    },
    {
      title: "2) :active",
      content: [
        "This pseudo-class is used to select an element that is activated when the user clicks on it."
      ],
      language: 'css',
      code: `.box {
  background-color: yellow;
  width: 300px;
  height: 200px;
  margin: auto;
  font-size: 40px;
  text-align: center;
}
.box:active {
  background-color: orange;
}`
    },
    {
      title: "3) :focus",
      content: [
        "This pseudo-class is used to select an element that is currently focused by the user. It works on user input elements used in forms and is triggered as soon as the user clicks on it."
      ],
      language: 'css',
      code: `input:focus {
  background-color: grey;
}`
    },
    {
      title: "4) :visited",
      content: [
        "This pseudo-class is used to select the links which have been already visited by the user."
      ],
      language: 'css',
      code: `a:visited {
  color: red;
}`
    },
    {
      title: "5) :first-child",
      content: [
        "pseudo-class matches a specified element that is the first child of another element."
      ],
      language: 'css',
      code: `p:first-child {
  color: blue;
}`
    },
    {
      title: "6) :nth-child(n)",
      content: [
        "selector matches every element that is the nth child of its parent.",
        "n can be a number, a keyword (odd or even), or a formula (like an + b)."
      ],
      language: 'css',
      code: `tr:nth-child(odd) {
  background: red;
}
tr:nth-child(even) {
  background: lightgreen;
}`
    },
    {
      title: "CSS Pseudo Element Selectors",
      content: [
        "A CSS pseudo-element is a keyword added to a selector that lets you style a specific part of the selected elements. For Example, Styling the first letter or line of an element, and Inserting content before or after the content of an element. All of these can be done using Pseudo Elements in CSS.",
        "Note that in contrast to pseudo-elements, pseudo-classes can be used to style an element based on its state.",
        "Syntax:",
        "selector::pseudo-element { property: value; }",
        "There are many Pseudo Elements in CSS but the ones which are most commonly used are as follows:",
        "1)::first-line",
        "2)::first-letter",
        "3)::before",
        "4)::after",
        "5)::selection"
      ]
    },
    {
      title: "1) ::first-line",
      content: [
        "Pseudo-element applies styles to the first line of a block-level element. Note that the length of the first line depends on many factors, including the width of the element, the width of the document, and the font size of the text.",
        "Note that only a few properties are applied for first-line pseudo-element like font properties, color properties, background properties, word-spacing, letter-spacing, text-decoration, vertical-align, text-transform, line-height, clear, etc."
      ],
      language: 'css',
      code: `p::first-line {
  color: Red;
  font-weight: bold;
}`
    },
    {
      title: "2) ::first-letter",
      content: [
        "Pseudo-element applies styles to the first letter of the first line of a block-level element, but only when not preceded by other content (such as images or inline tables).",
        "Note that only a few properties are applied for first-line pseudo-element like font properties, color properties, background properties, word-spacing, letter-spacing, text-decoration, vertical-align, text-transform, line-height, clear, etc."
      ],
      language: 'css',
      code: `p::first-letter {
  color: Red;
  font-size: 30px;
  font-weight: bold;
}`
    },
    {
      title: "3) ::before",
      content: [
        "Pseudo-element creates a pseudo-element that is the first child of the selected element. It is often used to add cosmetic content to an element with the content property. It is inline by default."
      ],
      language: 'css',
      code: `p::before {
  content: '"';
  color: red;
  font-size: 30px;
}`
    },
    {
      title: "4) ::after",
      content: [
        "Pseudo-element creates a pseudo-element that is the last child of the selected element. It is often used to add cosmetic content to an element with the content property. It is inline by default."
      ],
      language: 'css',
      code: `p::after {
  content: '"';
  color: red;
  font-size: 30px;
}`
    },
    {
      title: "5) ::selection",
      content: [
        "Pseudo-element applies styles to the part of a document that has been highlighted by the user such as clicking and dragging the mouse across the text."
      ],
      language: 'css',
      code: `p::selection {
  color: red;
  background-color: green;
  font-size: 30px;
}
::selection {
  color: green;
  background-color: red;
  font-size: 30px;
}`
    },
    {
      title: "CSS [attribute] Selector",
      content: [
        "The [attribute] selector is used to select elements with a specified attribute.",
        "Example:",
        "a[target] { background-color: yellow; }"
      ]
    },
    {
      title: "CSS [attribute=\"value\"] Selector",
      content: [
        "The [attribute=\"value\"] selector is used to select elements with a specified attribute and value.",
        "Example:",
        "a[target=\"_blank\"] { background-color: yellow; }"
      ]
    },
    {
      title: "CSS [attribute~=\"value\"] Selector",
      content: [
        "The [attribute~=\"value\"] selector is used to select elements with an attribute value containing a specified word.",
        "Example:",
        "[title~=\"flower\"] { border: 5px solid yellow; }"
      ]
    },
    {
      title: "CSS [attribute|=\"value\"] Selector",
      content: [
        "The [attribute|=\"value\"] selector is used to select elements with the specified attribute, whose value can be exactly the specified value, or the specified value followed by a hyphen (-).",
        "Note: The value has to be a whole word, either alone, like class=\"top\", or followed by a hyphen( - ), like class=\"top-text\".",
        "Example:",
        "[class|=\"top\"] { background: yellow; }"
      ]
    },
    {
      title: "CSS [attribute^=\"value\"] Selector",
      content: [
        "The [attribute^=\"value\"] selector is used to select elements with the specified attribute, whose value starts with the specified value.",
        "Note: The value does not have to be a whole word!",
        "Example:",
        "[class^=\"top\"] { background: yellow; }"
      ]
    },
    {
      title: "CSS [attribute$=\"value\"] Selector",
      content: [
        "The [attribute$=\"value\"] selector is used to select elements whose attribute value ends with a specified value.",
        "Note: The value does not have to be a whole word!",
        "Example:",
        "[class$=\"test\"] { background: yellow; }"
      ]
    },
    {
      title: "CSS [attribute*=\"value\"] Selector",
      content: [
        "The [attribute*=\"value\"] selector is used to select elements whose attribute value contains a specified value.",
        "Note: The value does not have to be a whole word!",
        "Example:",
        "[class*=\"te\"] { background: yellow; }",
        "Note: The attribute selectors can be useful for styling forms without class or ID.",
        "Example:",
        "input[type=\"text\"] { width: 150px; background-color: yellow; }",
        "input[type=\"button\"] { width: 120px; background-color: lightblue; }"
      ]
    },
    {
      title: "The display Property",
      content: [
        "The display property is used to specify how an element is shown on a web page.",
        "Every HTML element has a default display value, depending on what type of element it is. The default display value for most elements is block or inline."
      ]
    },
    {
      title: "Block-level Elements",
      content: [
        "The display property is used to change the default display behavior of HTML elements.",
        "A block-level element ALWAYS starts on a new line and takes up the full width available.",
        "Examples of block-level elements: <div>, <h1> to <h6>, <p>, <form>, <header>, <footer>, <section>, <li>, <figure>, <pre>, <nav>, <hr>, <ul>, <ol>, <table>"
      ]
    },
    {
      title: "Inline Elements",
      content: [
        "An inline element DOES NOT start on a new line and only takes up as much width as necessary.",
        "Examples of inline elements: <span>, <a>, <button>, <select>, <textarea>, All formatting tags"
      ]
    },
    {
      title: "The display Property Values",
      content: [
        "• Inline: Displays an element as an inline element",
        "• Block: Displays an element as a block element",
        "• inline-block: Displays an element as an inline-level block container. The element itself is formatted as an inline element, but you can apply height and width values",
        "• none: The element is completely removed.",
        "• flex: Displays an element as a block-level flex container",
        "• grid: Displays an element as a block-level grid container"
      ]
    },
    {
      title: "Inline Block vs Visibility",
      content: [
        "Inline Block Elements: The display value of inline-block works similarly to inline with one exception: the height and width of that element become modifiable.",
        "visibility:hidden; also hides an element. However, the element will still take up the same space as before.",
        "Difference between display:none and visiblity: hidden",
        "visibility:hidden hides the element, but it still takes up space in the layout.",
        "display:none removes the element from the document. It does not take up any space."
      ]
    },
    {
      title: "display:flex",
      content: [
        "The flexbox or flexible box model in CSS is a one-dimensional layout model that has flexible and efficient layouts with distributed spaces among items to control their alignment structure ie., it is a layout model that provides an easy and clean way to arrange items within a container. Flexbox can be useful for creating small scale layouts & is responsive and mobile-friendly",
        "Features of flexbox: A lot of flexibility is given. Arrangement & alignment of items. Proper spacing. Order & Sequencing of items. Bootstrap 4 is built on top of the flex layout.",
        "There are 2 main components of the Flexbox:",
        "• Flex Container: The parent “div” which contains various divisions is called a flex container.",
        "• Flex Items: The items inside the container “div” are flex items.",
        "Flexbox Axes: While working with Flexbox, we deal with 2 axes: Main Axis and Cross Axis"
      ]
    },
    {
      title: "Properties of flexbox",
      content: [
        "Parent properties:",
        "• display defines a flex container – flex formatting context.",
        "• flex-direction defines the main axis inside the container.",
        "• flex-wrap allows flex items to wrap onto more than one line.",
        "• justify-content allows items to align along main axis.",
        "• align-items aligns multiple lines of items on the cross axis.",
        "Children/Flex-items properties:",
        "• flex-grow allows an item to fill up the available free space.",
        "• flex-shrink allows an item to shrink if there is no enough free space available.",
        "• flex-basis defines the size of an item before space is distributed."
      ]
    },
    {
      title: "CSS Positions",
      content: [
        "The position property in CSS tells about the method of positioning for an element or an HTML entity and the positioning of an element can be done using the top, right, bottom, and left properties.",
        "There are five different position values: static, relative, fixed, absolute, sticky.",
        "Note: Elements are then positioned using the top, bottom, left, and right properties. However, these properties will not work unless the position property is set first. They also work differently depending on the position value."
      ]
    },
    {
      title: "Position Values",
      content: [
        "position: static; - HTML elements are positioned static by default. Static positioned elements are not affected by the top, bottom, left, and right properties.",
        "position: fixed; - An element with position: fixed; is positioned relative to the viewport, which means it always stays in the same place even if the page is scrolled.",
        "position: sticky; - An element with position: sticky; is positioned based on the user's scroll position. Toggles between relative and fixed.",
        "position: relative; - An element with position: relative; is positioned relative to its normal position.",
        "position: absolute; - An element with position: absolute; is positioned relative to the nearest positioned ancestor (instead of positioned relative to the viewport, like fixed)."
      ]
    },
    {
      title: "CSS z-index Property",
      content: [
        "The z-index property specifies the stack order of an element.",
        "An element with greater stack order is always in front of an element with a lower stack order.",
        "Note: z-index only works on positioned elements (position: absolute, position: relative, position: fixed, or position: sticky) and flex items.",
        "Note: If two positioned elements overlap without a z-index specified, the element positioned last in the HTML code will be shown on top."
      ]
    },
    {
      title: "CSS Overflow",
      content: [
        "The overflow property specifies whether to clip the content or to add scrollbars when the content of an element is too big to fit in the specified area.",
        "Values:",
        "• visible - Default. The overflow is not clipped.",
        "• hidden - The overflow is clipped, and the rest of the content will be invisible",
        "• scroll - The overflow is clipped, and a scrollbar is added",
        "• auto - Similar to scroll, but it adds scrollbars only when necessary",
        "Note: The overflow property only works for block elements with a specified height."
      ]
    },
    {
      title: "overflow-x and overflow-y",
      content: [
        "The overflow-x and overflow-y properties specifies whether to change the overflow of content just horizontally or vertically (or both):",
        "overflow-x specifies what to do with the left/right edges of the content.",
        "overflow-y specifies what to do with the top/bottom edges of the content."
      ]
    }
  ]
};

export const JS_NOTES: TopicData = {
  id: 'js',
  name: 'JavaScript',
  fullTitle: 'Complete JavaScript Programming Guide',
  icon: (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 630 630" className="w-12 h-12">
      <rect width="630" height="630" fill="#F7DF1E" />
      <path d="M423.2 492.19c12.69 20.72 29.2 35.95 58.4 35.95 24.53 0 40.2-12.26 40.2-29.2 0-20.3-16.1-27.49-43.1-39.3l-14.8-6.35c-42.72-18.2-71.1-41-71.1-89.2 0-44.4 33.83-78.2 86.7-78.2 37.64 0 64.7 13.1 84.2 47.4l-46.1 29.6c-10.15-18.2-21.1-25.37-38.1-25.37-17.34 0-28.33 11-28.33 25.37 0 17.76 11 24.95 36.4 35.95l14.8 6.34c50.3 21.57 78.7 43.56 78.7 93 0 53.3-41.87 82.5-98.1 82.5-54.98 0-90.5-26.2-107.88-60.54zm-209.13 5.13c9.3 16.5 17.76 30.45 38.1 30.45 19.45 0 31.72-7.61 31.72-37.2v-201.3h59.2v202.1c0 61.3-35.94 89.2-88.4 89.2-47.4 0-74.85-24.53-88.81-54.075z" />
    </svg>
  ),
  sections: [
    {
      title: "What is JavaScript?",
      content: [
        "Javascript is a high-level , object based ,programming language. Javascript is a interpreted, user friendly ,client-side scripting language."
      ]
    },
    {
      title: "History of javascript",
      content: [
        "javascript developed by Brenden Eich-1995",
        "First name of javascript --> MOCHA",
        "next --> LIVESCRIPT",
        "next--> JAVASCRIPT"
      ]
    },
    {
      title: "FEATURES OF JAVASCRIPT",
      content: [
        "1)Light Weight",
        "2)intrepreted language",
        "3)open source",
        "4)cross platform",
        "5)Dynamically typed language",
        "6)Weakley typed language",
        "7)client-side scripting language",
        "8)Synchronous language"
      ]
    },
    {
      title: "Javascript characteristics",
      content: [
        "• Client-side-Scripting language - no compiler and without help of server logic we can update the data",
        "• High-level language - user-friendly",
        "• Interpreted language – line by line execution",
        "• Single threaded – one call stack and one heap area",
        "• Loosely typed – no strong syntax",
        "• Dynamic language – can change the datatype during the runtime",
        "• Object-based language – In JavaScript everything was object"
      ]
    },
    {
      title: "Difference between Java and JavaScript",
      content: [
        "Java:",
        "1) Java is a strongly typed language and variables must be declared first to use in the program. In Java, the type of a variable is checked at compile-time.",
        "2) Java is an object-oriented programming language primarily used for developing complex logic applications.",
        "3) Java applications can run in any virtual machine(JVM) or browser.",
        "4) Objects of Java are class-based even we can’t make any program in java without creating a class.",
        "5) Java program has the file extension “.Java” and translates source code into bytecodes which are executed by JVM(Java Virtual Machine).",
        "6) Java supports multithreading, which allows multiple threads of execution to run concurrently within a single program.",
        "7) Java has a rich set of libraries and frameworks for building enterprise applications, such as Spring, Hibernate",
        "8) Java is mainly used for backend.",
        "9) Java is statically typed, which means that data types are determined at compile time.",
        "10) Java uses more memory",
        "JavaScript:",
        "1) JavaScript is a loosely typed language and has a more relaxed syntax and rules.",
        "2) JavaScript is a scripting language used for creating interactive and dynamic web pages.",
        "3) JavaScript code used to run only in the browser, but now it can run on the server via Node.js.",
        "4) JavaScript Objects are prototype-based.",
        "5) JavaScript file has the file extension “.js” and it is interpreted but not compiled, every browser has the Javascript interpreter to execute JS code.",
        "6) JavaScript does not support multithreading, although it can simulate it through the use of web workers.",
        "7) JavaScript has a wide variety of libraries and frameworks for building web applications, such as React, Angular, and Vue.",
        "8) Javascript is used for the frontend and backend both.",
        "9) JavaScript is dynamically typed, which means that data types are determined at runtime.",
        "10) Javascript uses less memory."
      ]
    },
    {
      title: "Attaching the javascript file to html file",
      content: [
        "Note: The file extension for the javascript is .js",
        "We can attach the js file with html file in 2 ways.",
        "1.Internal Way",
        "2.External Way"
      ]
    },
    {
      title: "1. Internal Way",
      content: [
        "By writing the code of javascript inside <script></script> tag",
        "Syntax:"
      ],
      language: 'html',
      code: `<body>
  <h1>hello world</h1>
  <script>
   // javascript code……….
  </script>
</body>`
    },
    {
      title: "2. External Way",
      content: [
        "• To write javascript externally to html file, we need to create an external javascript file with extension as .js (ex: index.js)",
        "• After that link that javascript file to the html by using script tag.",
        "Example:"
      ],
      language: 'html',
      code: `<body>
  <script src = “./index.js “></script>
</body>`
    },
    {
      title: "Printing Statements in javascript",
      content: [
        "In javascript we have 2 types of printing statements",
        "1.document.write();",
        "2.console.log();"
      ]
    },
    {
      title: "1. document.write()",
      content: [
        "document.write() is a printing statement which is used to see the output in the web browser (client purpose)"
      ]
    },
    {
      title: "2. console.log()",
      content: [
        "Console.log() is a printing statement which is used to see the output in the console window (developer view)",
        "Here, console. is an object , dot is a period (or) access operator and log is a function and member of console. that accepts argument as data to print in console."
      ]
    },
    {
      title: "TOKENS",
      content: [
        "In JavaScript, a token is the smallest unit of a program that is meaningful to the interpreter.",
        "JavaScript code is made up of various types of tokens, including:",
        "1. Keywords",
        "2. Identifiers",
        "3. Literals",
        "4. Operators"
      ]
    },
    {
      title: "1. Keywords",
      content: [
        "Reserved words that have special meanings in the language. Examples include var, if, else, for, while, etc.",
        "NOTE: Every keyword must be in the lower case and it is not used as Identifiers."
      ]
    },
    {
      title: "2. Identifiers",
      content: [
        "These are names that are used to identify variables, functions, and other objects. For example, the identifier myVariable could be used to identify a variable that stores the value 5.",
        "Rulers:",
        "-an identifiers can't start with number.",
        "-We can’t use keywords as identifiers.",
        "Except $, _ no other Special Characteristics are allowed."
      ]
    },
    {
      title: "3. Literals",
      content: [
        "Data which is used in the js programming is called as literals. For example, the literal 5 is a numeric literal, and the literal \"Hello, world!\" is a string literal."
      ]
    },
    {
      title: "4. Operators",
      content: [
        "These are symbols that are used to perform operations on operands. For example, the operator + is used to add two numbers together."
      ]
    },
    {
      title: "JavaScript Variable",
      content: [
        "A JavaScript variable is simply a name of storage location. There are two types of variables in JavaScript : local variable and global variable.",
        "There are some rules while declaring a JavaScript variable (also known as identifiers).",
        "• Name must start with a letter (a to z or A to Z), underscore( _ ), or dollar( $ ) sign.",
        "• After first letter we can use digits (0 to 9), for example value1.",
        "Correct JavaScript variables:",
        "• var x = 10;",
        "• var _value=\"sonoo\";",
        "Incorrect JavaScript variables:",
        "• var 123=30;",
        "• var *aa=320;",
        "• JavaScript variables are case sensitive, for example x and X are different variables."
      ]
    },
    {
      title: "Javascript Data Types",
      content: [
        "JavaScript provides different data types to hold different types of values. There are two types of data types in JavaScript.",
        "• Primitive data type",
        "• Non-primitive (reference) data type"
      ]
    },
    {
      title: "JavaScript primitive data types",
      content: [
        "There are five types of primitive data types in JavaScript. They are as follows:",
        "String represents sequence of characters e.g. \"hello\"",
        "Number represents numeric values e.g. 100",
        "Boolean represents boolean value either false or true",
        "Undefined represents undefined value",
        "Null represents null i.e. no value at all"
      ]
    },
    {
      title: "JavaScript non-primitive data types",
      content: [
        "The non-primitive data types are as follows:",
        "Object represents instance through which we can access members",
        "Array represents group of similar values",
        "RegExp represents regular expression"
      ]
    },
    {
      title: "JavaScript Operators",
      content: [
        "Operators are special symbols in JavaScript that are used to perform operations on values. There are many different types of operators, including arithmetic operators, comparison operators, logical operators, and assignment operators."
      ]
    },
    {
      title: "JavaScript Arithmetic Operators",
      content: [
        "Arithmetic Operators are used to perform arithmetic on numbers:",
        "+ Addition",
        "- Subtraction",
        "* Multiplication",
        "** Exponentiation (ES2016)",
        "/ Division",
        "% Modulus (Division Remainder)",
        "++ Increment",
        "-- Decrement"
      ]
    },
    {
      title: "JavaScript Assignment",
      content: [
        "The Assignment Operator (=) assigns a value to a variable:",
        "Operator | Example | Same As",
        "= | x = y | x = y",
        "+= | x += y | x = x + y",
        "-= | x -= y | x = x - y",
        "*= | x *= y | x = x * y",
        "/= | x /= y | x = x / y",
        "%= | x %= y | x = x % y",
        "**= | x **= y | x = x ** y"
      ]
    },
    {
      title: "JavaScript Comparison Operators",
      content: [
        "The JavaScript comparison operator compares the two operands. The comparison operators are as follows:",
        "Operator | Description | Example",
        "== | Is equal to | 10==20 = false",
        "=== | Identical (equal and of same type) | 10===20 = false",
        "!= | Not equal to | 10!=20 = true",
        "!== | Not Identical | 20!==”20” = false",
        "> | Greater than | 20>10 = true",
        ">= | Greater than or equal to | 20>=10 = true",
        "< | Less than | 20<10 = false",
        "<= | Less than or equal to | 20<=10 = false"
      ]
    },
    {
      title: "JavaScript Logical Operators",
      content: [
        "The following operators are known as JavaScript logical operators.",
        "Operator | Description | Example",
        "&& | Logical AND | (10==20 && 20==33) = false",
        "|| | Logical OR | (10==20 || 20==33) = false",
        "! | Logical Not | !(10==20) = true"
      ]
    }
  ]
};
