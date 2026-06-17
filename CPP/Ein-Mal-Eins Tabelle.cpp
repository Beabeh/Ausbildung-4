#include <iostream>

int main() {

    int height; //these variables store dimentions of the * table that user gives
    int width;


    std::cout << "Enter the height of the table";
    std::cin >> height;

    std::cout << "Enter the width of the table";
    std::cin >> width;

    // the header row of the table
    std::cout << "x\t"; //stats with x followed by a tab space to start the header row
    for (int i = 1; i <= width; ++i) { //loop starts from 1
        std::cout << i << "\t";// t is for tab, prints each number from 1 to width
    }
    std::cout << std::endl;//ends the header row and moves to the next line

    // the table rows
    for (int i = 1; i <= height; ++i) {//nested loop gives each row of the table/first loop goes through each row/from 1 to the value of the height
        std::cout << i << "\t";//the row number
        for (int j = 1; j <= width; ++j) {// second loop calcualtes and gives the results for each column in that row/from 1 to the value of the width
            std::cout << i * j << "\t"; //gives the multiplication result
        }
        std::cout << std::endl;// ends the row and moves to the next one
    }

    return 0;
}

