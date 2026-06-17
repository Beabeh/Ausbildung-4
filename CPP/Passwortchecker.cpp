#include <iostream> //the Input/Output Stream library
#include <cctype> //the Character Handling library, to classify and transform individual characters,uppercase lowercase
#include <string>


int main() {

    char character = 0;
    std::string password;
    std::cout << "please enter the password: ";
    std::cin >> password;

    bool hasUpperCase = false;
    bool hasLowerCase = false;
    bool hasOneNumber = false;
    bool hasSpecialCharacter = false;
    bool hasEightCharacter = false;


for ( char ch : password) {
    if (std::isupper(ch)) hasUpperCase = true;
    if (std::islower(ch)) hasLowerCase = true;
    if (std::isdigit(ch)) hasOneNumber = true;
    if (std::ispunct(ch)) hasSpecialCharacter = true;
}

if (password.size()>= 8) hasEightCharacter = true;

if (hasUpperCase && hasLowerCase && hasOneNumber && hasSpecialCharacter && hasEightCharacter) {
    std::cout << "The password complies with the requirements.";
} else {
    std::cout << "The password is invalid.";std::cout<<std::endl;
    if (hasUpperCase == false) std::cout << "your Password has no uppercase letter";
    if (hasLowerCase == false) std::cout << "your Password has no lowercase letter";
    if (hasOneNumber == false) std::cout << "your password has no number";
    if (hasSpecialCharacter == false) std::cout << "your password has no special character";
    if (hasEightCharacter == false) std::cout << "your password has not enough characters";
}
return 0;
}

