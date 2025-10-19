@Regression
Feature: Ecommerce Application Login
    @Login
    Scenario Outline: Swag Labs Application Login
        Given User is on the Swag Labs Application login page
        When User enters the username as "<username>" and password as "<password>"
        And User clicks on the login button
        Then User verify the successful login into the Swag Labs Application

        Examples:
            | username      | password     |
            # | standard_user | secret_sauce |
            | Admin | admin123 |

    Scenario Outline: Search the product to buy from Swag Labs
        And User searches and clicks on the "<product name>" product to buy
        Then User verify the "<product name>" item is displayed in the product info page

        Examples:
            | product name             |
            | Sauce Labs Fleece Jacket |

    Scenario: Adding to cart and navigate to Cart page
        When User clicks on add to cart button
        And User navigate to cart page
        Then User verify the cart page is opened
        Then User verify the item price is displayed in the cart page


    Scenario Outline: Proceed to product checkout for the item added in the cart
        When User clicks on checkout button
        Then User verify the checkout page is opened
        And User enters the first name as "<first name>"
        And User enters the last name as "<last name>"
        And User enters the postal code as "<postal code>"
        And User clicks on continue button

        Examples:
            | first name | last name | postal code |
            | Deb Karan  | Singhania | 123890      |

    Scenario: Product overview and the details of the purchased item
        Then User verify the product overview page is opened
        And User clicks on finish button
        Then User verify the checkout complete page is opened
        And User clicks on back to home button