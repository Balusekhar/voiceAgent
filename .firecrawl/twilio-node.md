[Skip to content](https://www.twilio.com/docs/messaging/quickstart#twilio-docs-content-area) [Skip to navigation](https://www.twilio.com/docs/messaging/quickstart#twilio-docs-sidebar-nav) [Skip to topbar](https://www.twilio.com/docs/messaging/quickstart#twilio-docs-topbar)

[Twilio LogoTwilio Docs](https://www.twilio.com/docs)

Search`` `K`

Search`` `K`

Search`` `K`

Page tools
[View as Markdown](https://www.twilio.com/docs/messaging/quickstart.md)
Copy as Markdown

On this page

Looking for more inspiration?Visit the [Developer Hub](https://www.twilio.com/en-us/developers)

Page Tools

[View as Markdown](https://www.twilio.com/docs/messaging/quickstart.md) Copy as Markdown

# SMS developer quickstart

Positive FeedbackNegative Feedback

* * *

In this quickstart, you'll build your first application to programmatically send and receive text messages with [Twilio Programmable Messaging](https://www.twilio.com/docs/messaging "Twilio Programmable Messaging"). This quickstart uses the Programmable Messaging REST API, the Twilio SDKs, and the Twilio Virtual Phone.

For a no-code quickstart, see [No-code programmable messaging quickstart with Twilio Studio](https://www.twilio.com/docs/messaging/quickstart/no-code-sms-studio-quickstart "No-code programmable messaging quickstart with Twilio Studio").

* * *

## Complete the prerequisites

[complete-the-prerequisites page anchor](https://www.twilio.com/docs/messaging/quickstart#complete-the-prerequisites)

Positive FeedbackNegative Feedback

Select your programming language and complete the prerequisites:

PythonNode.jsPHPC# (.NET Framework)C# (.NET Core)JavaGoRuby

- [Install Python(link takes you to an external page)](https://www.python.org/downloads/ "Install Python") (3.8–3.13). See [supported versions(link takes you to an external page)](https://github.com/twilio/twilio-python#supported-python-versions "supported versions").

- [Install and set up ngrok(link takes you to an external page)](https://ngrok.com/docs/getting-started/ "Install and set up ngrok").

- Install [Flask(link takes you to an external page)](http://flask.pocoo.org/ "Flask") and [Twilio's Python SDK(link takes you to an external page)](https://github.com/twilio/twilio-python "Twilio's Python SDK"). To install using [pip(link takes you to an external page)](https://pip.pypa.io/en/latest/ "pip"), run:









Copy code block







```
pip install flask twilio
```


- [Install Node.js(link takes you to an external page)](https://nodejs.org/ "Install Node.js").

- [Install Express(link takes you to an external page)](https://expressjs.com/ "Install Express").

- [Install and set up ngrok(link takes you to an external page)](https://ngrok.com/docs/getting-started/ "Install and set up ngrok").

- Install the [Twilio Node.js SDK(link takes you to an external page)](https://github.com/twilio/twilio-node "Twilio Node.js SDK"):









Copy code block







```
npm install twilio
```


- [Install PHP(link takes you to an external page)](http://php.net/manual/en/install.php "Install PHP").

- [Install and set up ngrok(link takes you to an external page)](https://ngrok.com/docs/getting-started/ "Install and set up ngrok").

- Install dependencies with Composer:
1. [Install Composer(link takes you to an external page)](https://getcomposer.org/doc/00-intro.md "Install Composer").

2. Install the [Twilio PHP SDK(link takes you to an external page)](https://github.com/twilio/twilio-php "Twilio PHP SDK"):









     Copy code block







     ```
     1composer require twilio/sdk



     2composer install
     ```

- [Download Visual Studio 2019 or later(link takes you to an external page)](https://visualstudio.microsoft.com/vs/ "Download Visual Studio 2019 or later").
- [Install and set up ngrok(link takes you to an external page)](https://ngrok.com/docs/getting-started/ "Install and set up ngrok").

- [Install .NET Core(link takes you to an external page)](https://www.microsoft.com/net/ "Install .NET Core").
- [Install and set up ngrok(link takes you to an external page)](https://ngrok.com/docs/getting-started/ "Install and set up ngrok").

- [Install Java Standard Edition (SE) Development Kit(link takes you to an external page)](https://www.oracle.com/java/technologies/downloads/ "Install Java Standard Edition (SE) Development Kit").
- [Install and set up ngrok(link takes you to an external page)](https://ngrok.com/docs/getting-started/ "Install and set up ngrok").
- Download the [Twilio Java SDK(link takes you to an external page)](https://github.com/twilio/twilio-java "Twilio Java SDK") fat jar file with all dependencies:

1. Navigate to the [Maven repository(link takes you to an external page)](https://mvnrepository.com/artifact/com.twilio.sdk/twilio "Maven repository").
2. Click the most recent version number.
3. In the **Files** row, click **View All**.
4. Click the file ending in `jar-with-dependencies.jar`.
- [Install IntelliJ IDEA Community Edition(link takes you to an external page)](https://www.jetbrains.com/idea/download/?section=mac# "Install IntelliJ IDEA Community Edition").

- [Install Go(link takes you to an external page)](https://go.dev/doc/install "Install Go").
- [Install and set up ngrok(link takes you to an external page)](https://ngrok.com/docs/getting-started/ "Install and set up ngrok").

- [Install Ruby(link takes you to an external page)](https://www.ruby-lang.org/en/documentation/installation/ "Install Ruby").
- [Install and set up ngrok(link takes you to an external page)](https://ngrok.com/docs/getting-started/ "Install and set up ngrok").

* * *

## Sign up for Twilio and get a phone number

[sign-up-for-twilio-and-get-a-phone-number page anchor](https://www.twilio.com/docs/messaging/quickstart#sign-up-for-twilio-and-get-a-phone-number)

Positive FeedbackNegative Feedback

1. [Sign up for Twilio(link takes you to an external page)](https://www.twilio.com/try-twilio "Sign up for Twilio"). When prompted to select a plan, click **Continue with trial**.
2. To get a phone that has SMS capabilities, do either of the following:
   - In the **Account Dashboard**, click **Get a phone number**.
   - In the navigation menu, go to **Phone Numbers > Manage > Buy a number**.
3. In the **Account Dashboard**, copy your **Account SID** and **Auth Token** and paste them in a temporary local file for use later in this quickstart.

* * *

## Open the Twilio Virtual Phone

[open-the-twilio-virtual-phone page anchor](https://www.twilio.com/docs/messaging/quickstart#open-the-twilio-virtual-phone)

Positive FeedbackNegative Feedback

The [Twilio Virtual Phone](https://www.twilio.com/docs/messaging/guides/guide-to-using-the-twilio-virtual-phone "Twilio Virtual Phone") lets you try Twilio quickly regardless of your country's regulations for messaging mobile handsets. To message a mobile handset, see [Send SMS and MMS messages](https://www.twilio.com/docs/messaging/tutorials/how-to-send-sms-messages "Send SMS and MMS messages").

1. Open the [Send an SMS page in the Twilio Console(link takes you to an external page)](https://console.twilio.com/us1/develop/sms/try-it-out/send-an-sms "Send an SMS page in the Twilio Console").
2. On the **Send to Virtual Phone** tab, select the number that Twilio gave you from the **Phone number** list.
3. Click **Virtual Phone**. Messages you send with your application display on the Virtual Phone.

* * *

## Send an outbound SMS message

[send-an-outbound-sms-message page anchor](https://www.twilio.com/docs/messaging/quickstart#send-an-outbound-sms-message)

Positive FeedbackNegative Feedback

Follow these steps to send an SMS message from your Twilio phone number.

PythonNode.jsPHPC# (.NET Framework)C# (.NET Core)JavaGoRuby

1. Create and open a new file called `send_sms.py` anywhere on your machine and paste in the following code:









Send an SMS Using Twilio with Python [Link to code sample: Send an SMS Using Twilio with Python](https://www.twilio.com/docs/messaging/quickstart#code-send-an-sms-using-twilio-with-python)











Python













Report code block





Copy code block











```
1# Download the helper library from https://www.twilio.com/docs/python/install



2import os



3from twilio.rest import Client



4



5# Find your Account SID and Auth Token at twilio.com/console



6# and set the environment variables. See http://twil.io/secure



7account_sid = os.environ["TWILIO_ACCOUNT_SID"]



8auth_token = os.environ["TWILIO_AUTH_TOKEN"]



9client = Client(account_sid, auth_token)



10



11message = client.messages.create(



12    body="Join Earth's mightiest heroes. Like Kevin Bacon.",



13    from_="+15017122661",



14    to="+15558675310",



15)



16



17print(message.body)
```

2. In the `send_sms.py` file, replace the values for `account_sid` and `auth_token` with your Account SID and Auth Token surrounded by quotation marks.





(error)





## Don't include credentials in production apps





This quickstart hardcodes your credentials for faster setup. To keep credentials secret and control access when you deploy to production, use environment variables and [API keys](https://www.twilio.com/docs/iam/api-keys "API keys").

















Copy code block







```
1// Using environment variables (recommended for production)



2public static final String ACCOUNT_SID = System.getenv("TWILIO_ACCOUNT_SID");



3public static final String AUTH_TOKEN = System.getenv("TWILIO_AUTH_TOKEN");



4



5// Initialize Twilio with environment variables



6Twilio.init(ACCOUNT_SID, AUTH_TOKEN);
```









**To set environment variables:**

**On macOS/Linux:**









Copy code block







```
1export TWILIO_ACCOUNT_SID=your_account_sid_here



2export TWILIO_AUTH_TOKEN=your_auth_token_here
```









**On Windows (Command Prompt):**









Copy code block







```
1set TWILIO_ACCOUNT_SID=your_account_sid_here



2set TWILIO_AUTH_TOKEN=your_auth_token_here
```









**On Windows (PowerShell):**









Copy code block







```
1$env:TWILIO_ACCOUNT_SID="your_account_sid_here"



2$env:TWILIO_AUTH_TOKEN="your_auth_token_here"
```

3. Replace the value for `from` with the phone number that Twilio gave you in [E.164 format](https://www.twilio.com/docs/glossary/what-e164 "E.164 format").

4. Replace the value for `to` with the Twilio Virtual Phone number (`+18777804236`).

5. Save your changes and run this command from your terminal in the directory that contains `send_sms.py`:









Copy code block







```
python send_sms.py
```









After a few moments, you receive an SMS from your Twilio number on the Twilio Virtual Phone.


1. Create and open a new file called `send_sms.js` anywhere on your machine and paste in the following code:









Send an SMS Using Twilio with Node.js [Link to code sample: Send an SMS Using Twilio with Node.js](https://www.twilio.com/docs/messaging/quickstart#code-send-an-sms-using-twilio-with-nodejs)











Node.js













Report code block





Copy code block











```
1// Download the helper library from https://www.twilio.com/docs/node/install



2const twilio = require("twilio"); // Or, for ESM: import twilio from "twilio";



3



4// Find your Account SID and Auth Token at twilio.com/console



5// and set the environment variables. See http://twil.io/secure



6const accountSid = process.env.TWILIO_ACCOUNT_SID;



7const authToken = process.env.TWILIO_AUTH_TOKEN;



8const client = twilio(accountSid, authToken);



9



10async function createMessage() {



11  const message = await client.messages.create({



12    body: "This is the ship that made the Kessel Run in fourteen parsecs?",



13    from: "+15017122661",



14    to: "+15558675310",



15  });



16



17  console.log(message.body);



18}



19



20createMessage();
```

2. In the `send_sms.js` file, replace the values for `accountSid` and `authToken` with your Account SID and Auth Token surrounded by quotation marks.





(error)





## Don't include credentials in production apps





This quickstart hardcodes your credentials for faster setup. To keep credentials secret and control access when you deploy to production, use environment variables and [API keys](https://www.twilio.com/docs/iam/api-keys "API keys").

















Copy code block







```
1// Using environment variables (recommended for production)



2public static final String ACCOUNT_SID = System.getenv("TWILIO_ACCOUNT_SID");



3public static final String AUTH_TOKEN = System.getenv("TWILIO_AUTH_TOKEN");



4



5// Initialize Twilio with environment variables



6Twilio.init(ACCOUNT_SID, AUTH_TOKEN);
```









**To set environment variables:**

**On macOS/Linux:**









Copy code block







```
1export TWILIO_ACCOUNT_SID=your_account_sid_here



2export TWILIO_AUTH_TOKEN=your_auth_token_here
```









**On Windows (Command Prompt):**









Copy code block







```
1set TWILIO_ACCOUNT_SID=your_account_sid_here



2set TWILIO_AUTH_TOKEN=your_auth_token_here
```









**On Windows (PowerShell):**









Copy code block







```
1$env:TWILIO_ACCOUNT_SID="your_account_sid_here"



2$env:TWILIO_AUTH_TOKEN="your_auth_token_here"
```

3. Replace the value for `from` with the phone number that Twilio gave you in [E.164 format](https://www.twilio.com/docs/glossary/what-e164 "E.164 format").

4. Replace the value for `to` with the Twilio Virtual Phone number (`+18777804236`).

5. Save your changes and run this command from your terminal in the directory that contains `send_sms.js`:









Copy code block







```
node send_sms.js
```









After a few moments, you receive an SMS from your Twilio number on the Twilio Virtual Phone.


1. Create and open a new file called `send_sms.php` in the project directory and paste in the following code:









Send an SMS Using Twilio with PHP [Link to code sample: Send an SMS Using Twilio with PHP](https://www.twilio.com/docs/messaging/quickstart#code-send-an-sms-using-twilio-with-php)











PHP













Report code block





Copy code block











```
1<?php



2



3// Update the path below to your autoload.php,



4// see https://getcomposer.org/doc/01-basic-usage.md



5require_once "/path/to/vendor/autoload.php";



6



7use Twilio\Rest\Client;



8



9// Find your Account SID and Auth Token at twilio.com/console



10// and set the environment variables. See http://twil.io/secure



11$sid = getenv("TWILIO_ACCOUNT_SID");



12$token = getenv("TWILIO_AUTH_TOKEN");



13$twilio = new Client($sid, $token);



14



15$message = $twilio->messages->create(



16    "+15558675310", // To



17    [\
\
\
\
18        "body" =>\
\
\
\
19            "This is the ship that made the Kessel Run in fourteen parsecs?",\
\
\
\
20        "from" => "+15017122661",\
\
\
\
21    ]



22);



23



24print $message->body;
```

2. In the `send_sms.php` file, replace the values for `$sid` and `$token` with your Account SID and Auth Token surrounded by quotation marks.





(error)





## Don't include credentials in production apps





This quickstart hardcodes your credentials for faster setup. To keep credentials secret and control access when you deploy to production, use environment variables and [API keys](https://www.twilio.com/docs/iam/api-keys "API keys").

















Copy code block







```
1// Using environment variables (recommended for production)



2public static final String ACCOUNT_SID = System.getenv("TWILIO_ACCOUNT_SID");



3public static final String AUTH_TOKEN = System.getenv("TWILIO_AUTH_TOKEN");



4



5// Initialize Twilio with environment variables



6Twilio.init(ACCOUNT_SID, AUTH_TOKEN);
```









**To set environment variables:**

**On macOS/Linux:**









Copy code block







```
1export TWILIO_ACCOUNT_SID=your_account_sid_here



2export TWILIO_AUTH_TOKEN=your_auth_token_here
```









**On Windows (Command Prompt):**









Copy code block







```
1set TWILIO_ACCOUNT_SID=your_account_sid_here



2set TWILIO_AUTH_TOKEN=your_auth_token_here
```









**On Windows (PowerShell):**









Copy code block







```
1$env:TWILIO_ACCOUNT_SID="your_account_sid_here"



2$env:TWILIO_AUTH_TOKEN="your_auth_token_here"
```

3. Replace the value for `from` with the phone number that Twilio gave you in [E.164 format](https://www.twilio.com/docs/glossary/what-e164 "E.164 format").

4. Replace the value for `To` with the Twilio Virtual Phone number (`+18777804236`).

5. Update line 5 of `send_sms.php` to `require __DIR__ . '/vendor/autoload.php';`

6. Save your changes and run this command from your terminal in the directory that contains `send_sms.php`:









Copy code block







```
php send_sms.php
```









After a few moments, you receive an SMS from your Twilio number on the Twilio Virtual Phone.


1. Create and set up a new project in Visual Studio:
1. Open Visual Studio and click **Create a new project**.
2. Click **Console App (.NET Framework)**.
3. Use the [NuGet Package Manager(link takes you to an external page)](https://learn.microsoft.com/en-us/nuget/consume-packages/install-use-packages-visual-studio "NuGet Package Manager") to install the Twilio REST API SDK.
2. Open the file in your new Visual Studio project called `Program.cs` and paste in the following code, replacing the existing template code:









Send an SMS Using Twilio with C# (.NET Framework) [Link to code sample: Send an SMS Using Twilio with C# (.NET Framework)](https://www.twilio.com/docs/messaging/quickstart#code-send-an-sms-using-twilio-with-c-net-framework)











C#













Report code block





Copy code block











```
1// Install the C# / .NET helper library from twilio.com/docs/csharp/install



2



3using System;



4using Twilio;



5using Twilio.Rest.Api.V2010.Account;



6using System.Threading.Tasks;



7



8class Program {



9    public static async Task Main(string[] args) {



10        // Find your Account SID and Auth Token at twilio.com/console



11        // and set the environment variables. See http://twil.io/secure



12        string accountSid = Environment.GetEnvironmentVariable("TWILIO_ACCOUNT_SID");



13        string authToken = Environment.GetEnvironmentVariable("TWILIO_AUTH_TOKEN");



14



15        TwilioClient.Init(accountSid, authToken);



16



17        var message = await MessageResource.CreateAsync(



18            body: "Join Earth's mightiest heroes. Like Kevin Bacon.",



19            from: new Twilio.Types.PhoneNumber("+15017122661"),



20            to: new Twilio.Types.PhoneNumber("+15558675310"));



21



22        Console.WriteLine(message.Body);



23    }



24}
```

3. In the `Program.cs` file, replace the values for `accountSid` and `authToken` with your Account SID and Auth Token surrounded by quotation marks.





(error)





## Don't include credentials in production apps





This quickstart hardcodes your credentials for faster setup. To keep credentials secret and control access when you deploy to production, use environment variables and [API keys](https://www.twilio.com/docs/iam/api-keys "API keys").

















Copy code block







```
1// Using environment variables (recommended for production)



2public static final String ACCOUNT_SID = System.getenv("TWILIO_ACCOUNT_SID");



3public static final String AUTH_TOKEN = System.getenv("TWILIO_AUTH_TOKEN");



4



5// Initialize Twilio with environment variables



6Twilio.init(ACCOUNT_SID, AUTH_TOKEN);
```









**To set environment variables:**

**On macOS/Linux:**









Copy code block







```
1export TWILIO_ACCOUNT_SID=your_account_sid_here



2export TWILIO_AUTH_TOKEN=your_auth_token_here
```









**On Windows (Command Prompt):**









Copy code block







```
1set TWILIO_ACCOUNT_SID=your_account_sid_here



2set TWILIO_AUTH_TOKEN=your_auth_token_here
```









**On Windows (PowerShell):**









Copy code block







```
1$env:TWILIO_ACCOUNT_SID="your_account_sid_here"



2$env:TWILIO_AUTH_TOKEN="your_auth_token_here"
```

4. Replace the value for `from: new Twilio.Types.PhoneNumber` with the phone number that Twilio gave you in [E.164 format](https://www.twilio.com/docs/glossary/what-e164 "E.164 format").

5. Replace the value for `to: new Twilio.Types.PhoneNumber` with the Twilio Virtual Phone number (`+18777804236`).

6. Save your changes and run your project in Visual Studio.

After a few moments, you receive an SMS from your Twilio number on the Twilio Virtual Phone.


1. Run the following commands to create a new .NET project and install the Twilio NuGet package:









Copy code block







```
1mkdir TwilioSend



2cd TwilioSend



3dotnet new console



4dotnet add package Twilio
```

2. Open the file in your new project called `Program.cs` and paste in the following code, replacing the existing template code:









Send an SMS Using Twilio with C# (.NET Core) [Link to code sample: Send an SMS Using Twilio with C# (.NET Core)](https://www.twilio.com/docs/messaging/quickstart#code-send-an-sms-using-twilio-with-c-net-core)











C#













Report code block





Copy code block











```
1// Install the C# / .NET helper library from twilio.com/docs/csharp/install



2



3using System;



4using Twilio;



5using Twilio.Rest.Api.V2010.Account;



6using System.Threading.Tasks;



7



8class Program {



9    public static async Task Main(string[] args) {



10        // Find your Account SID and Auth Token at twilio.com/console



11        // and set the environment variables. See http://twil.io/secure



12        string accountSid = Environment.GetEnvironmentVariable("TWILIO_ACCOUNT_SID");



13        string authToken = Environment.GetEnvironmentVariable("TWILIO_AUTH_TOKEN");



14



15        TwilioClient.Init(accountSid, authToken);



16



17        var message = await MessageResource.CreateAsync(



18            body: "Join Earth's mightiest heroes. Like Kevin Bacon.",



19            from: new Twilio.Types.PhoneNumber("+15017122661"),



20            to: new Twilio.Types.PhoneNumber("+15558675310"));



21



22        Console.WriteLine(message.Body);



23    }



24}
```

3. In the `Program.cs` file, replace the values for `accountSid` and `authToken` with your Account SID and Auth Token surrounded by quotation marks.





(error)





## Don't include credentials in production apps





This quickstart hardcodes your credentials for faster setup. To keep credentials secret and control access when you deploy to production, use environment variables and [API keys](https://www.twilio.com/docs/iam/api-keys "API keys").

















Copy code block







```
1// Using environment variables (recommended for production)



2public static final String ACCOUNT_SID = System.getenv("TWILIO_ACCOUNT_SID");



3public static final String AUTH_TOKEN = System.getenv("TWILIO_AUTH_TOKEN");



4



5// Initialize Twilio with environment variables



6Twilio.init(ACCOUNT_SID, AUTH_TOKEN);
```









**To set environment variables:**

**On macOS/Linux:**









Copy code block







```
1export TWILIO_ACCOUNT_SID=your_account_sid_here



2export TWILIO_AUTH_TOKEN=your_auth_token_here
```









**On Windows (Command Prompt):**









Copy code block







```
1set TWILIO_ACCOUNT_SID=your_account_sid_here



2set TWILIO_AUTH_TOKEN=your_auth_token_here
```









**On Windows (PowerShell):**









Copy code block







```
1$env:TWILIO_ACCOUNT_SID="your_account_sid_here"



2$env:TWILIO_AUTH_TOKEN="your_auth_token_here"
```

4. Replace the value for `from: new Twilio.Types.PhoneNumber` with the phone number that Twilio gave you in [E.164 format](https://www.twilio.com/docs/glossary/what-e164 "E.164 format").

5. Replace the value for `to: new Twilio.Types.PhoneNumber` with the Twilio Virtual Phone number (`+18777804236`).

6. Save your changes and run this command in the directory that contains `Program.cs`:









Copy code block







```
dotnet run
```









After a few moments, you receive an SMS from your Twilio number on the Twilio Virtual Phone.


1. Create and open a new file called `Example.java` in the same directory as the fat jar file and paste in the following code:









Send an SMS Using Twilio with Java [Link to code sample: Send an SMS Using Twilio with Java](https://www.twilio.com/docs/messaging/quickstart#code-send-an-sms-using-twilio-with-java)











Java













Report code block





Copy code block











```
1// Install the Java helper library from twilio.com/docs/java/install



2



3import com.twilio.type.PhoneNumber;



4import com.twilio.Twilio;



5import com.twilio.rest.api.v2010.account.Message;



6



7public class Example {



8    // Find your Account SID and Auth Token at twilio.com/console



9    // and set the environment variables. See http://twil.io/secure



10    public static final String ACCOUNT_SID = System.getenv("TWILIO_ACCOUNT_SID");



11    public static final String AUTH_TOKEN = System.getenv("TWILIO_AUTH_TOKEN");



12



13    public static void main(String[] args) {



14        Twilio.init(ACCOUNT_SID, AUTH_TOKEN);



15        Message message = Message



16                              .creator(new com.twilio.type.PhoneNumber("+15558675310"),



17                                  new com.twilio.type.PhoneNumber("+15017122661"),



18                                  "This is the ship that made the Kessel Run in fourteen parsecs?")



19                              .create();



20



21        System.out.println(message.getBody());



22    }



23}
```

2. In the `Example.java` file, replace the values for `ACCOUNT_SID` and `AUTH_TOKEN` with your Account SID and Auth Token surrounded by quotation marks.





(error)





## Don't include credentials in production apps





This quickstart hardcodes your credentials for faster setup. To keep credentials secret and control access when you deploy to production, use environment variables and [API keys](https://www.twilio.com/docs/iam/api-keys "API keys").

















Copy code block







```
1// Using environment variables (recommended for production)



2public static final String ACCOUNT_SID = System.getenv("TWILIO_ACCOUNT_SID");



3public static final String AUTH_TOKEN = System.getenv("TWILIO_AUTH_TOKEN");



4



5// Initialize Twilio with environment variables



6Twilio.init(ACCOUNT_SID, AUTH_TOKEN);
```









**To set environment variables:**

**On macOS/Linux:**









Copy code block







```
1export TWILIO_ACCOUNT_SID=your_account_sid_here



2export TWILIO_AUTH_TOKEN=your_auth_token_here
```









**On Windows (Command Prompt):**









Copy code block







```
1set TWILIO_ACCOUNT_SID=your_account_sid_here



2set TWILIO_AUTH_TOKEN=your_auth_token_here
```









**On Windows (PowerShell):**









Copy code block







```
1$env:TWILIO_ACCOUNT_SID="your_account_sid_here"



2$env:TWILIO_AUTH_TOKEN="your_auth_token_here"
```

3. Replace the value for the first phone number with the Twilio Virtual Phone number (`+18777804236`).

4. Replace the value for the second phone number with the phone number that Twilio gave you in [E.164 format](https://www.twilio.com/docs/glossary/what-e164 "E.164 format").

5. Save your changes and compile the Java from your terminal in the directory that contains `Example.java`. Replace `10.9.0` with the version of your fat jar file.









Copy code block







```
javac -cp twilio-10.9.0-jar-with-dependencies.jar Example.java
```

6. Run the Java. Replace `10.9.0` with the version of your fat jar file.

On Linux or macOS, run:









Copy code block







```
java -cp .:twilio-10.9.0-jar-with-dependencies.jar Example
```









On Windows, run:









Copy code block







```
java -cp ".;twilio-10.9.0-jar-with-dependencies.jar" Example
```









After a few moments, you receive an SMS from your Twilio number on the Twilio Virtual Phone.


1. Create and set up your Go project.
1. Create a new Go project by running the following command:









      Copy code block







      ```
      go mod init twilio-example
      ```

2. Install the [Gin Framework(link takes you to an external page)](https://gin-gonic.com/ "Gin Framework"):









      Copy code block







      ```
      go get -u github.com/gin-gonic/gin
      ```

3. Install the [Twilio Go SDK(link takes you to an external page)](https://github.com/twilio/twilio-go "Twilio Go SDK"):









      Copy code block







      ```
      go get github.com/twilio/twilio-go
      ```

4. Install the TwiML dependency:









      Copy code block







      ```
      go get github.com/twilio/twilio-go/twiml@latest
      ```
2. Create and open a new file called `send_sms.go` in your Go project directory and paste in the following code:









Send an SMS Using Twilio with Go [Link to code sample: Send an SMS Using Twilio with Go](https://www.twilio.com/docs/messaging/quickstart#code-send-an-sms-using-twilio-with-go)











Go













Report code block





Copy code block











```
1// Download the helper library from https://www.twilio.com/docs/go/install



2package main



3



4import (



5	"fmt"



6	"github.com/twilio/twilio-go"



7	api "github.com/twilio/twilio-go/rest/api/v2010"



8	"os"



9)



10



11func main() {



12	// Find your Account SID and Auth Token at twilio.com/console



13	// and set the environment variables. See http://twil.io/secure



14	// Make sure TWILIO_ACCOUNT_SID and TWILIO_AUTH_TOKEN exists in your environment



15	client := twilio.NewRestClient()



16



17	params := &api.CreateMessageParams{}



18	params.SetBody("Join Earth's mightiest heroes. Like Kevin Bacon.")



19	params.SetFrom("+15017122661")



20	params.SetTo("+15558675310")



21



22	resp, err := client.Api.CreateMessage(params)



23	if err != nil {



24		fmt.Println(err.Error())



25		os.Exit(1)



26	} else {



27		if resp.Body != nil {



28			fmt.Println(*resp.Body)



29		} else {



30			fmt.Println(resp.Body)



31		}



32	}



33}
```

3. Run the following command in the terminal to set your environment variables. Replace `<your-account-sid>` and `<your-auth-token>` with your Account SID and Auth Token:









Copy code block







```
1export TWILIO_ACCOUNT_SID=<your-account-sid>



2export TWILIO_AUTH_TOKEN=<your-auth-token>
```









To learn more, see [Store your Twilio credentials securely](https://www.twilio.com/docs/usage/secure-credentials "Store your Twilio credentials securely").

4. Replace the value for `params.SetFrom` with the phone number that Twilio gave you in [E.164 format](https://www.twilio.com/docs/glossary/what-e164 "E.164 format").

5. Replace the value for `params.SetTo` with the Twilio Virtual Phone number (`+18777804236`).

6. Save your changes and run this command in the directory that contains `send_sms.go`:









Copy code block







```
go run send_sms.go
```









After a few moments, you receive an SMS from your Twilio number on the Twilio Virtual Phone.


1. Create and open a new file called `send_sms.rb` anywhere on your machine and paste in the following code:









Send an SMS Using Twilio with Ruby [Link to code sample: Send an SMS Using Twilio with Ruby](https://www.twilio.com/docs/messaging/quickstart#code-send-an-sms-using-twilio-with-ruby)











Ruby













Report code block





Copy code block











```
1# Download the helper library from https://www.twilio.com/docs/ruby/install



2require 'twilio-ruby'



3



4# Find your Account SID and Auth Token at twilio.com/console



5# and set the environment variables. See http://twil.io/secure



6account_sid = ENV['TWILIO_ACCOUNT_SID']



7auth_token = ENV['TWILIO_AUTH_TOKEN']



8@client = Twilio::REST::Client.new(account_sid, auth_token)



9



10message = @client



11          .api



12          .v2010



13          .messages



14          .create(



15            body: 'Join Earth\'s mightiest heroes. Like Kevin Bacon.',



16            from: '+15017122661',



17            to: '+15558675310'



18          )



19



20puts message.body
```

2. In the `send_sms.rb` file, replace the values for `account_sid` and `auth_token` with your Account SID and Auth Token surrounded by single quotation marks.





(error)





## Don't include credentials in production apps





This quickstart hardcodes your credentials for faster setup. To keep credentials secret and control access when you deploy to production, use environment variables and [API keys](https://www.twilio.com/docs/iam/api-keys "API keys").

















Copy code block







```
1// Using environment variables (recommended for production)



2public static final String ACCOUNT_SID = System.getenv("TWILIO_ACCOUNT_SID");



3public static final String AUTH_TOKEN = System.getenv("TWILIO_AUTH_TOKEN");



4



5// Initialize Twilio with environment variables



6Twilio.init(ACCOUNT_SID, AUTH_TOKEN);
```









**To set environment variables:**

**On macOS/Linux:**









Copy code block







```
1export TWILIO_ACCOUNT_SID=your_account_sid_here



2export TWILIO_AUTH_TOKEN=your_auth_token_here
```









**On Windows (Command Prompt):**









Copy code block







```
1set TWILIO_ACCOUNT_SID=your_account_sid_here



2set TWILIO_AUTH_TOKEN=your_auth_token_here
```









**On Windows (PowerShell):**









Copy code block







```
1$env:TWILIO_ACCOUNT_SID="your_account_sid_here"



2$env:TWILIO_AUTH_TOKEN="your_auth_token_here"
```

3. Replace the value for `from` with the phone number that Twilio gave you in [E.164 format](https://www.twilio.com/docs/glossary/what-e164 "E.164 format").

4. Replace the value for `to` with the Twilio Virtual Phone number (`+18777804236`).

5. Save your changes and run this command from your terminal in the directory that contains `send_sms.rb`:









Copy code block







```
ruby send_sms.rb
```









After a few moments, you receive an SMS from your Twilio number on the Twilio Virtual Phone.


* * *

## Receive and reply to an inbound SMS message

[receive-and-reply-to-an-inbound-sms-message page anchor](https://www.twilio.com/docs/messaging/quickstart#receive-and-reply-to-an-inbound-sms-message)

Positive FeedbackNegative Feedback

Follow these steps to reply to an SMS message sent to your Twilio phone number.

PythonNode.jsPHPC# (.NET Framework)C# (.NET Core)JavaGoRuby

1. Create and open a new file called `reply_sms.py` anywhere on your machine and paste in the following code:









Copy code block







```
1from flask import Flask, request, Response



2from twilio.twiml.messaging_response import MessagingResponse



3



4app = Flask(__name__)



5



6@app.route("/reply_sms", methods=['POST'])



7def reply_sms():



8    # Create a new Twilio MessagingResponse



9    resp = MessagingResponse()



10    resp.message("The Robots are coming! Head for the hills!")



11



12    # Return the TwiML (as XML) response



13    return Response(str(resp), mimetype='text/xml')



14



15if __name__ == "__main__":



16    app.run(port=3000)
```









Save the file.

2. In a new terminal window, run the following command to start the Python development server on port 3000:









Copy code block







```
python reply_sms.py
```

3. In a new terminal window, run the following command to start [ngrok(link takes you to an external page)](https://ngrok.com/docs/what-is-ngrok/ "ngrok") and create a tunnel to your localhost:









Copy code block







```
ngrok http 3000
```













(warning)





## Warning





Use ngrok only for testing because it creates a temporary URL that exposes your local development machine to the internet. Host your application with a cloud provider or your public server when you deploy to production.

4. Set up a webhook that triggers when your Twilio phone number receives an SMS message:
1. Open the [Active Numbers page in the Twilio Console(link takes you to an external page)](https://console.twilio.com/us1/develop/phone-numbers/manage/incoming "Active Numbers page in the Twilio Console").

2. Click your Twilio phone number.

3. In the **Messaging Configuration** section, in the **URL** field for **A message comes in**, enter the temporary forwarding URL from your ngrok console with `/reply_sms` appended to the end.

      For example, if your ngrok console shows `Forwarding https://1aaa-123-45-678-910.ngrok-free.app`, enter `https://1aaa-123-45-678-910.ngrok-free.app/reply_sms`.

4. Click **Save configuration**.
5. With the Python development server and ngrok running, send an SMS to your Twilio phone number:


1. Enter a message in the **Click here to reply** field at the bottom of the Twilio Virtual Phone.
2. Click the send icon.

An HTTP request shows in your ngrok console, and you get the response back as an SMS on the Twilio Virtual Phone.

1. Create and open a new file called `server.js` anywhere on your machine and paste in the following code:









Respond to an Incoming Text Message with Node.js [Link to code sample: Respond to an Incoming Text Message with Node.js](https://www.twilio.com/docs/messaging/quickstart#code-respond-to-an-incoming-text-message-with-nodejs)











Node.js













Report code block





Copy code block











```
1const express = require('express');



2const { MessagingResponse } = require('twilio').twiml;



3



4const app = express();



5



6app.post('/sms', (req, res) => {



7  const twiml = new MessagingResponse();



8



9  twiml.message('The Robots are coming! Head for the hills!');



10



11  res.type('text/xml').send(twiml.toString());



12});



13



14app.listen(3000, () => {



15  console.log('Express server listening on port 3000');



16});
```

2. In a new terminal window, start the Node.js development server on port 3000 by running this command in the directory that contains `server.js`:









Copy code block







```
node server.js
```

3. In a new terminal window, run the following command to start [ngrok(link takes you to an external page)](https://ngrok.com/docs/what-is-ngrok/ "ngrok") and create a tunnel to your localhost:









Copy code block







```
ngrok http 3000
```













(warning)





## Warning





Use ngrok only for testing because it creates a temporary URL that exposes your local development machine to the internet. Host your application with a cloud provider or your public server when you deploy to production.

4. Set up a webhook that triggers when your Twilio phone number receives an SMS message:
1. Open the [Active Numbers page in the Twilio Console(link takes you to an external page)](https://console.twilio.com/us1/develop/phone-numbers/manage/incoming "Active Numbers page in the Twilio Console").

2. Click the phone number that Twilio gave you.

3. In the **Messaging Configuration** section, in the **URL** field for **A message comes in**, enter the temporary forwarding URL from your ngrok console with `/sms` appended to the end.

      For example, if your ngrok console shows `Forwarding https://1aaa-123-45-678-910.ngrok-free.app`, enter `https://1aaa-123-45-678-910.ngrok-free.app/sms`.
5. Click **Save configuration**.

6. With the Node.js development server and ngrok running, send an SMS to your Twilio phone number:


1. Enter a message in the **Click here to reply** field at the bottom of the Twilio Virtual Phone.
2. Click the send icon.

An HTTP request shows in your ngrok console, and you get the response back as an SMS on the Twilio Virtual Phone.

1. Create and open a new file called `reply_sms.php` in the same directory as `send_sms.php` and paste in the following code:









Copy code block







```
1<?php



2require_once "vendor/autoload.php";



3use Twilio\TwiML\MessagingResponse;



4



5// Set the content-type to XML to send back TwiML from the PHP SDK



6header("content-type: text/xml");



7



8$response = new MessagingResponse();



9$response->message(



10    "The Robots are coming! Head for the hills!"



11);



12



13echo $response;
```









Save the file.

2. In a new terminal window, start the PHP development server on port 3000 by running this command:









Copy code block







```
php -S localhost:3000
```

3. In a new terminal window, run the following command to start [ngrok(link takes you to an external page)](https://ngrok.com/docs/what-is-ngrok/ "ngrok") and create a tunnel to your localhost:









Copy code block







```
ngrok http 3000
```













(warning)





## Warning





Use ngrok only for testing because it creates a temporary URL that exposes your local development machine to the internet. Host your application with a cloud provider or your public server when you deploy to production.

4. Set up a webhook that triggers when your Twilio phone number receives an SMS message:
1. Open the [Active Numbers page in the Twilio Console(link takes you to an external page)](https://console.twilio.com/us1/develop/phone-numbers/manage/incoming "Active Numbers page in the Twilio Console").

2. Click your Twilio phone number.

3. In the **Messaging Configuration** section, in the **URL** field for **A message comes in**, enter the temporary forwarding URL from your ngrok console with `/reply_sms.php` appended to the end.

      For example, if your ngrok console shows `Forwarding https://1aaa-123-45-678-910.ngrok-free.app`, enter `https://1aaa-123-45-678-910.ngrok-free.app/reply_sms.php`.

4. Click **Save configuration**.
5. With the PHP development server and ngrok running, send an SMS to your Twilio phone number:


1. Enter a message in the **Click here to reply** field at the bottom of the Twilio Virtual Phone.
2. Click the send icon.

An HTTP request shows in your ngrok console, and you get the response back as an SMS on the Twilio Virtual Phone.

1. Create a new ASP.NET MVC Project in Visual Studio:
1. Open Visual Studio and click **Create a new project**.
2. Click **ASP.NET Web Application (.NET Framework)**.
3. Click **MVC** to select the project type.
4. Use the [NuGet Package Manager(link takes you to an external page)](https://learn.microsoft.com/en-us/nuget/consume-packages/install-use-packages-visual-studio "NuGet Package Manager") to install the Twilio.AspNet.Mvc package.
2. Create a new controller:
1. Open the project directory.
2. Right-click on the `Controllers` folder
3. Select `Add` \> `Controller...` \> `MVC 5 Controller - Empty`.
4. Name the file `SmsController.cs`.
3. Paste the following code into `SmsController.cs`:









Copy code block







```
1// Code sample for ASP.NET MVC on .NET Framework 4.6.1+



2// In Package Manager, run:



3// Install-Package Twilio.AspNet.Mvc -DependencyVersion HighestMinor



4



5using Twilio.AspNet.Common;



6using Twilio.AspNet.Mvc;



7using Twilio.TwiML;



8



9namespace WebApplication1.Controllers



10{



11    public class SmsController : TwilioController



12    {



13        public TwiMLResult Index(SmsRequest incomingMessage)



14        {



15            var messagingResponse = new MessagingResponse();



16            messagingResponse.Message("The copy cat says: " +



17                                      incomingMessage.Body);



18



19            return TwiML(messagingResponse);



20        }



21    }



22}
```









Save the file.

4. In Visual Studio, run the application by clicking the play arrow. Your web browser opens on a localhost URL. Note the port number; for example, if the URL opens on `https://localhost:44360`, your port number is `44360`.

5. In a new terminal window, run the following command to start [ngrok(link takes you to an external page)](https://ngrok.com/docs/what-is-ngrok/ "ngrok") and create a tunnel to your localhost. Replace `<port>` with the port number from your application.









Copy code block







```
ngrok http <port>
```













(warning)





## Warning





Use ngrok only for testing because it creates a temporary URL that exposes your local development machine to the internet. Host your application with a cloud provider or your public server when you deploy to production.

6. Set up a webhook that triggers when your Twilio phone number receives an SMS message:
1. Open the [Active Numbers page in the Twilio Console(link takes you to an external page)](https://console.twilio.com/us1/develop/phone-numbers/manage/incoming "Active Numbers page in the Twilio Console").

2. Click your Twilio phone number.

3. In the **Messaging Configuration** section, in the **URL** field for **A message comes in**, enter the temporary forwarding URL from your ngrok console with `/sms` appended to the end.

      For example, if your ngrok console shows `Forwarding https://1aaa-123-45-678-910.ngrok-free.app`, enter `https://1aaa-123-45-678-910.ngrok-free.app/sms`.

4. Click **Save configuration**.
7. With the application and ngrok running, send an SMS to your Twilio phone number:


1. Enter a message in the **Click here to reply** field at the bottom of the Twilio Virtual Phone.
2. Click the send icon.

An HTTP request shows in your ngrok console, and you get the response back as an SMS on the Twilio Virtual Phone.

1. Run the following commands to create a new ASP.NET Core project and install the Twilio NuGet package:









Copy code block







```
1mkdir TwilioReceive



2cd TwilioReceive



3dotnet new mvc



4dotnet add package Twilio.AspNet.Core
```

2. In the `Controllers` directory, create a file named `SmsController.cs` and paste in the following code:









Copy code block







```
1// Code sample for ASP.NET Core on .NET Core



2// From command prompt, run:



3// dotnet add package Twilio.AspNet.Core



4



5using Twilio.AspNet.Common;



6using Twilio.AspNet.Core;



7using Twilio.TwiML;



8



9namespace TwilioReceive.Controllers



10{



11    public class SmsController : TwilioController



12    {



13        public TwiMLResult Index(SmsRequest incomingMessage)



14        {



15            var messagingResponse = new MessagingResponse();



16            messagingResponse.Message("The copy cat says: " +



17                                      incomingMessage.Body);



18



19            return TwiML(messagingResponse);



20        }



21    }



22}
```









Save the file.

3. From the root of the project directory, run following command to start the application:









Copy code block







```
dotnet run
```

4. Check the command output for the localhost URL. Note the port number; for example, if the URL opens on `https://localhost:5242`, your port number is `5242`.

5. In a new terminal window, run the following command to start [ngrok(link takes you to an external page)](https://ngrok.com/docs/what-is-ngrok/ "ngrok") and create a tunnel to your localhost. Replace `<port>` with the port number from your command output.









Copy code block







```
ngrok http <port>
```













(warning)





## Warning





Use ngrok only for testing because it creates a temporary URL that exposes your local development machine to the internet. Host your application with a cloud provider or your public server when you deploy to production.

6. Set up a webhook that triggers when your Twilio phone number receives an SMS message:
1. Open the [Active Numbers page in the Twilio Console(link takes you to an external page)](https://console.twilio.com/us1/develop/phone-numbers/manage/incoming "Active Numbers page in the Twilio Console").

2. Click your Twilio phone number.

3. In the **Messaging Configuration** section, in the **URL** field for **A message comes in**, enter the temporary forwarding URL from your ngrok console with `/sms` appended to the end.

      For example, if your ngrok console shows `Forwarding https://1aaa-123-45-678-910.ngrok-free.app`, enter `https://1aaa-123-45-678-910.ngrok-free.app/sms`.

4. Click **Save configuration**.
7. With the application and ngrok running, send an SMS to your Twilio phone number:


1. Enter a message in the **Click here to reply** field at the bottom of the Twilio Virtual Phone.
2. Click the send icon.

An HTTP request shows in your ngrok console, and you get the response back as an SMS on the Twilio Virtual Phone.

1. Create and set up the IntelliJ project.
1. Open IntelliJ IDEA Community Edition.
2. Create a new project with either **Maven** or **Gradle** as the build system.
3. Install the following dependencies [with Maven(link takes you to an external page)](https://www.jetbrains.com/help/idea/work-with-maven-dependencies.html# "with Maven") or [with Gradle(link takes you to an external page)](https://www.jetbrains.com/help/idea/work-with-gradle-dependency-diagram.html# "with Gradle"):

      - `com.twilio.sdk:twilio`
      - `com.sparkjava:sparkcore`
      - `org.slf4j`
        To learn more about the dependencies, see [SparkJava(link takes you to an external page)](https://github.com/perwendel/spark "SparkJava") and [Simple Logging Facade 4 Java (SLF4J)(link takes you to an external page)](https://www.slf4j.org/ "Simple Logging Facade 4 Java (SLF4J)").
4. Select the `java` folder under `src` \> `main`.
5. Click **File** \> **New** \> **Java Class** to create a new Java class. Name the class `SmsApp`.
2. In the new `SmsApp.java` file that IntelliJ creates, paste in the following code:









Respond to an Incoming Text Message with Java [Link to code sample: Respond to an Incoming Text Message with Java](https://www.twilio.com/docs/messaging/quickstart#code-respond-to-an-incoming-text-message-with-java)











Java













Report code block





Copy code block











```
1import com.twilio.twiml.MessagingResponse;



2import com.twilio.twiml.messaging.Body;



3import com.twilio.twiml.messaging.Message;



4



5import static spark.Spark.*;



6



7public class SmsApp {



8    public static void main(String[] args) {



9        get("/", (req, res) -> "Hello Web");



10



11        post("/sms", (req, res) -> {



12            res.type("application/xml");



13            Body body = new Body



14                    .Builder("The Robots are coming! Head for the hills!")



15                    .build();



16            Message sms = new Message



17                    .Builder()



18                    .body(body)



19                    .build();



20            MessagingResponse twiml = new MessagingResponse



21                    .Builder()



22                    .message(sms)



23                    .build();



24            return twiml.toXml();



25        });



26    }



27}
```

3. Right-click on the **SmsApp** class in the project outline and choose **Run 'SmsApp.main()'**.

The Java spark web application server starts listening on port 4567.

4. In a new terminal window, run the following command to start [ngrok(link takes you to an external page)](https://ngrok.com/docs/what-is-ngrok/ "ngrok") and create a tunnel to your localhost:









Copy code block







```
ngrok http 4567
```













(warning)





## Warning





Use ngrok only for testing because it creates a temporary URL that exposes your local development machine to the internet. Host your application with a cloud provider or your public server when you deploy to production.

5. Set up a webhook that triggers when your Twilio phone number receives an SMS message:
1. Open the [Active Numbers page in the Twilio Console(link takes you to an external page)](https://console.twilio.com/us1/develop/phone-numbers/manage/incoming "Active Numbers page in the Twilio Console").

2. Click the phone number that Twilio gave you.

3. In the **Messaging Configuration** section, in the **URL** field for **A message comes in**, enter the temporary forwarding URL from your ngrok console with `/sms` appended to the end.

      For example, if your ngrok console shows `Forwarding https://1aaa-123-45-678-910.ngrok-free.app`, enter `https://1aaa-123-45-678-910.ngrok-free.app/sms`.

4. Click **Save configuration**.
6. With the Java development server and ngrok running, send an SMS to your Twilio phone number:


1. Enter a message in the **Click here to reply** field at the bottom of the Twilio Virtual Phone.
2. Click the send icon.

An HTTP request shows in your ngrok console, and you get the response back as an SMS on the Twilio Virtual Phone.

1. Create and open a new file called `server.go` in your Go project directory and paste in the following code:









Respond to an Incoming Text Message with Go [Link to code sample: Respond to an Incoming Text Message with Go](https://www.twilio.com/docs/messaging/quickstart#code-respond-to-an-incoming-text-message-with-go)











Go













Report code block





Copy code block











```
1package main



2



3import (



4	"net/http"



5



6	"github.com/gin-gonic/gin"



7	"github.com/twilio/twilio-go/twiml"



8)



9



10func main() {



11	router := gin.Default()



12



13	router.POST("/sms", func(context *gin.Context) {



14		message := &twiml.MessagingMessage{



15			Body: "The Robots are coming! Head for the hills!",



16		}



17



18		twimlResult, err := twiml.Messages([]twiml.Element{message})



19		if err != nil {



20			context.String(http.StatusInternalServerError, err.Error())



21		} else {



22			context.Header("Content-Type", "text/xml")



23			context.String(http.StatusOK, twimlResult)



24		}



25	})



26



27	router.Run(":3000")



28}
```

2. In a new terminal window, start the Go development server on port 3000 by running this command in the directory that contains `server.go`:









Copy code block







```
go run server.go
```

3. In a new terminal window, run the following command to start [ngrok(link takes you to an external page)](https://ngrok.com/docs/what-is-ngrok/ "ngrok") and create a tunnel to your localhost:









Copy code block







```
ngrok http 3000
```













(warning)





## Warning





Use ngrok only for testing because it creates a temporary URL that exposes your local development machine to the internet. Host your application with a cloud provider or your public server when you deploy to production.

4. Set up a webhook that triggers when your Twilio phone number receives an SMS message:
1. Open the [Active Numbers page in the Twilio Console(link takes you to an external page)](https://console.twilio.com/us1/develop/phone-numbers/manage/incoming "Active Numbers page in the Twilio Console").

2. Click the phone number that Twilio gave you.

3. In the **Messaging Configuration** section, in the **URL** field for **A message comes in**, enter the temporary forwarding URL from your ngrok console with `/sms` appended to the end.

      For example, if your ngrok console shows `Forwarding https://1aaa-123-45-678-910.ngrok-free.app`, enter `https://1aaa-123-45-678-910.ngrok-free.app/sms`.

4. Click **Save configuration**.
5. With the Go development server and ngrok running, send an SMS to your Twilio phone number:


1. Enter a message in the **Click here to reply** field at the bottom of the Twilio Virtual Phone.
2. Click the send icon.

An HTTP request shows in your ngrok console, and you get the response back as an SMS on the Twilio Virtual Phone.

1. To install [Sinatra(link takes you to an external page)](https://sinatrarb.com/ "Sinatra") and the [Twilio Ruby SDK(link takes you to an external page)](https://github.com/twilio/twilio-ruby "Twilio Ruby SDK"), create and open a new file called `Gemfile` anywhere on your machine and paste in the following code.

If you prefer to use the Rails framework, see the [How to Receive and Reply to an SMS in Rails with Twilio(link takes you to an external page)](https://www.twilio.com/en-us/blog/receive-and-reply-to-sms-in-rails-html "How to Receive and Reply to an SMS in Rails with Twilio").









Copy code block







```
1# Gemfile



2source 'https://rubygems.org'



3



4gem 'sinatra'



5gem 'twilio-ruby'
```

2. In the same directory as `Gemfile`, run the following command from the terminal:









Copy code block







```
bundle install
```

3. Create and open a new file called `reply_sms.rb` in the same directory as `Gemfile` and paste in the following code:









Copy code block







```
1require 'twilio-ruby'



2require 'sinatra'



3



4# disable HostAuthorization for development only



5configure :development do



6    set :host_authorization, { permitted_hosts: [] }



7  end



8



9post '/sms-quickstart' do



10  twiml = Twilio::TwiML::MessagingResponse.new do |r|



11    r.message(body: 'Ahoy! Thanks so much for your message.')



12  end



13



14  twiml.to_s



15end
```









Save the file.

4. In a new terminal window, start the Ruby development server on port 4567 by running this command:









Copy code block







```
ruby reply_sms.rb
```

5. In a new terminal window, run the following command to start [ngrok(link takes you to an external page)](https://ngrok.com/docs/what-is-ngrok/ "ngrok") and create a tunnel to your localhost:









Copy code block







```
ngrok http 4567
```













(warning)





## Warning





Use ngrok only for testing because it creates a temporary URL that exposes your local development machine to the internet. Host your application with a cloud provider or your public server when you deploy to production.

6. Set up a webhook that triggers when your Twilio phone number receives an SMS message:
1. Open the [Active Numbers page in the Twilio Console(link takes you to an external page)](https://console.twilio.com/us1/develop/phone-numbers/manage/incoming "Active Numbers page in the Twilio Console").

2. Click your Twilio phone number.

3. In the **Messaging Configuration** section, in the **URL** field for **A message comes in**, enter the temporary forwarding URL from your ngrok console with `/sms-quickstart` appended to the end.

      For example, if your ngrok console shows `Forwarding https://1aaa-123-45-678-910.ngrok-free.app`, enter `https://1aaa-123-45-678-910.ngrok-free.app/sms-quickstart`.

4. Click **Save configuration**.
7. With the Ruby development server and ngrok running, send an SMS to your Twilio phone number:


1. Enter a message in the **Click here to reply** field at the bottom of the Twilio Virtual Phone.
2. Click the send icon.

An HTTP request shows in your ngrok console, and you get the response back as an SMS on the Twilio Virtual Phone.

* * *

## Next steps

[next-steps page anchor](https://www.twilio.com/docs/messaging/quickstart#next-steps)

Positive FeedbackNegative Feedback

- [Upgrade your account in the Twilio Console(link takes you to an external page)](https://console.twilio.com/account/upgrade "Upgrade your account in the Twilio Console").
- Learn about [toll-free verification](https://www.twilio.com/docs/messaging/compliance/toll-free/console-onboarding "toll-free verification") and [A2P 10DLC registration](https://www.twilio.com/docs/messaging/compliance/a2p-10dlc "A2P 10DLC registration"). Regulations require:

  - Toll-free verification to send SMS messages from toll-free numbers to mobile phones in the US and Canada.
  - A2P 10DLC registration to send SMS messages from local numbers to mobile phones in the US.
- Browse the following developer resources:
  - [Messaging API Reference](https://www.twilio.com/docs/messaging/api "Messaging API Reference")
  - [TwiML documentation](https://www.twilio.com/docs/messaging/twiml "TwiML documentation")

Copy code block

Copy code block

Copy code block

Select sample

Report code block

Copy code block

Copy code block

Copy code block

Copy code block

Copy code block

Copy code block

Select sample

Report code block

Copy code block

Copy code block

Copy code block

Copy code block

Copy code block

Copy code block

Select sample

Report code block

Copy code block

Copy code block

Copy code block

Copy code block

Copy code block

Copy code block

Select sample

Report code block

Copy code block

Copy code block

Copy code block

Copy code block

Copy code block

Copy code block

Select sample

Report code block

Copy code block

Copy code block

Copy code block

Copy code block

Copy code block

Copy code block

Select sample

Report code block

Copy code block

Copy code block

Copy code block

Copy code block

Copy code block

Copy code block

Copy code block

Copy code block

Copy code block

Copy code block

Copy code block

Copy code block

Select sample

Report code block

Copy code block

Copy code block

Copy code block

Select sample

Report code block

Copy code block

Copy code block

Copy code block

Copy code block

Copy code block

Copy code block

Copy code block

Copy code block

Copy code block

Select sample

Report code block

Copy code block

Copy code block

Copy code block

Copy code block

Copy code block

Copy code block

Copy code block

Copy code block

Copy code block

Copy code block

Copy code block

Copy code block

Select sample

Report code block

Copy code block

Copy code block

Select sample

Report code block

Copy code block

Copy code block

Copy code block

Copy code block

Copy code block

Copy code block

Copy code block

Copy code block

reCAPTCHA

Recaptcha requires verification.

protected by **reCAPTCHA**