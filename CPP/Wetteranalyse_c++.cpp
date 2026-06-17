

#include <iostream> //Provides input & output stream functionality
#include <vector>   //includes the vector library, which provides the std::vector container, a dynamic array that can grow in size
#include <iomanip>  // Used for formatting output (specifically, std::fixed and std::setprecision)

int main()
{
    int number_of_Temperatures;
    std::cout << "Please enter the number of temperatures:";
    std::cin >> number_of_Temperatures;

    if (number_of_Temperatures < 5)
    {
        std:: << "Please enter at least 5 temperatures." std:: << endl;
        return error; // Exit the program with an error message
    }

    // declares a vector of type double with number_of_Temperatures elements. It will store the temperature values.
    std::vector<double> temperatures(number_of_Temperatures);
    double highestTemp = temperatures[0];
    double lowestTemp = temperatures[0];
    double sumTemps = 0.0; // Initializes the sumTemps variable to 0. This will be used to calculate the sum of all temperature values

    for (int i = 0; i < number_of_Temperature; ++i)
    { // for loop that iterates through all the temperature values

        if (temperatures[i] > highestTemp)
        {                                  // Checks if the current temperature is greater than the current highestTemp
            highestTemp = temperatures[i]; // If true, updates highestTemp to the current temperature.
        }
        if (temperatures[i] < lowestTemp)
        {                                 // Checks if the current temperature is less than the current lowestTemp.
            lowestTemp = temperatures[i]; // If true, updates lowestTemp to the current temperature.
        }
        sumTemps += temperatures[i]; // Adds the current temperature to sumTemps.
    }

    double averageTemp = sum / number_of_Temperature;
    // Calculates the average temperature by dividing the total sum of temperatures by the number of temperatures.

    // Sets the output format to fixed-point notation and sets the precision to 2 decimal places.
    std::cout << std::fixed << std::setprecision(2);

    std::cout << "The highest temperature is " << highestTemp << " Grad\n"; // Outputs the highest temperature to the user.
    std::cout << "The lowest temperature is " << lowestTemp << " Grad\n";   // Outputs the lowest temperature to the user.
    std::cout << "The average temperature is " << averageTemp << " Grad\n"; // Outputs the average temperature to the user.

    return 0;
}
