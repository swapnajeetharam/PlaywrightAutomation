Feature: SauceDemo login

  Scenario: Log in and collect landing page links
    Given I open the SauceDemo login page
    When I read the displayed credentials and log in
    Then I should reach the inventory page
    And I should collect the landing page links
