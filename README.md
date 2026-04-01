Brian Ribeiro


- [x]In main.jsx, import BrowserRouter, Route, and Routes from react-router.
- [x]We'll use BrowserRouter, Routes, and Route to set up our first route. Replace the existing JSX with:
- [x]We'll use BrowserRouter, Routes, and Route to set up our first route. Replace the existing JSX with:
- [x]In that folder create a file called Layout.jsx.
- [x]Create a component called Layout that contains a Home button that we will use on every page. It will have also its own route that we will add shortly.
- [x]To do this, let's go back to main.jsx and import the Layout component.
- [x]Update the Routes to add the Layout component.
- [x]Lastly, add some CSS rules to App.css so that the Home button has some nice styling and is static to the upper right corner of the page.
- [x]In your routes folder, create a new file called DetailView.jsx.
- [x]In the Components folder, create a new file called CoinDetail.jsx.
- [x]Add basic component starter code for each component. Here's an example for the DetailView component:
- [x]Import the DetailView component at the top of main.jsx:
- [x]In our nested routes, add a route for /coinDetails/:symbol
- [x]Use useParams() to get the information that we need from the URL (the :symbol).
- [x]Create a state variable for holding the details we want to display on the page.
- [ ]With this information in hand, add a title to your page, image, a small summary for the coin being viewed.
- [ ]Lastly, add some CSS rules to App.css so that your detail view pages are nicely formatted. As CSS is not the learning objective for this lab, you may use AI to help speed up the process!
- [ ]First, import Link from react-router.
- [ ]Next, we need to add the Link component around where we return the name and price of each coin.
- [ ]Create a file in your routes folder to handle the "not found" case by displaying a small message and a link back to the home page.
- [ ]Import it into your main.jsx like we did the previous files.
- [ ]dd this new page as an element to an additional Route in your main.jsx. It will look something like this:

Stretch Features:

- [ ]Make a new CoinChart.jsx component file in your Components folder.
- [ ]- [ ]reate another useEffect() hook to make these fetch calls.
  Inside of that useEffect() hook, create a function called getCoinHist() to get the 30 day historical price data in USD and in the relevant market for each coin.
- [ ]Create a separate function to clean up the data and do the Date math.
- [ ]Lastly, we need to plot our actual data, using Recharts. Look at the documentation here and try to find the best ways to display this data.
- [ ]At the top of CoinDetail.jsx, import CoinChart.
- [ ]In the useEffect() hook in CoinInfo.jsx, create a new AbortController before the getCoinPrice() function.
- [ ]We also need to add a function statement so if our component unmounts, the rest of the API calls abort. At the end of the useEffect() hook, below the call to getCoinPrice(), call the abort() function on the AbortController:
- [ ]Modify the getCoinPrice() function to put the current code inside of a try block.
- [ ]After the try block, place a catch(error) block. Here is what our catch block will look like:
