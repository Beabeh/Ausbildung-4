

#include <iostream>
#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int main()
{

    int gussed_number = -8;
    int number_of_tries = 0;
    int random_number = -1;

    number_of_tries = number_of_tries + 1;

    srand(time(NULL));
    random_number = rand() % 100 + 1;

    std::cout << "Please guess a number between 1 and 100. " << std::endl;
    std::cin >> guess;

    if (guess < number)
        std::cout << "Your guess is not correct, your number is smaller. Please try more." << std::endl;
    else if (guess > number)
        std::cout << "Your guess is not correct, your number is bigger. Please try more." << std::endl;
    else
        std::cout
            << "Your guess is right, yaaaay! you won!" << std::endl;

    return 0;
}
