/* Note
   Feel free to use classes from past classwork and practical activities.  You may also create new classes.  
   If you wish to use objects from Unit 1, you can use cloneNode( ) to duplicate them.  As an added bonus you 
   can also incorporate classes that have animations integrated into them. 
*/

/* Challenge 1
   Add appropriate classes to use as objects in your maze.  Choose characters to represent these objects and 
   position them in the maze.   In Challenge 3 and 4, you will generate the maze along with any other object 
   you chose to put in the maze.  Get Creative!
*/

let maze = [
    "S---#----------------",
    "-##-#-#############-",
    "#---#-----#---------#",
    "#-#######-#-#######-#",
    "#-------#-#-#-----#-#",
    "#######-#-#-#-###-#-#",
    "#-----#-#---#---#-#-#-",
    "#-###-#-#####-#-#-#-#-",
    "#-#---#-------#-#---#-",
    "#-#-###########-###-#-",
    "#---C-------T-----#-#",
    "##################-E"
];

class Wall {
  constructor(x,y,z) {
      this.x = x;
      this.y = y;
      this.z = z;

      this.obj = document.createElement("a-box");
      this.obj.setAttribute("material","src: #wallTexture");
      this.obj.setAttribute("position",{x:x,y:y,z:z});
      this.obj.setAttribute("height",2);

      scene.append(this.obj);
  }
}

class Crystal{
  constructor(x,y,z){
    this.x=x;
    this.y=y;
    this.z=z;

    this.obj=document.createElement("a-sphere");
    this.obj.setAttribute("color","cyan");
    this.obj.setAttribute("radius",0.5);
    this.obj.setAttribute("position",{x:x,y:y,z:z});

    scene.append(this.obj);
  }
}

class TreeObject {
  constructor(x,y,z) {
      this.x = x;
      this.y = y;
      this.z = z;

      this.obj = document.createElement("a-cone");
      this.obj.setAttribute("color","green");
      this.obj.setAttribute("height",2);
      this.obj.setAttribute("radius-bottom",0.5);
      this.obj.setAttribute("position",{x:x,y:y,z:z});

      scene.append(this.obj);
  }
}

class Exit {
  constructor(x,y,z) {
      this.x = x;
      this.y = y;
      this.z = z;

      this.obj = document.createElement("a-cylinder");
      this.obj.setAttribute("color","yellow");
      this.obj.setAttribute("radius",0.5);
      this.obj.setAttribute("height",0.1);
      this.obj.setAttribute("position",{x:x,y:y,z:z});

      scene.append(this.obj);
   }
}



/* Challenge 2
   Add appropriate classes to use as objects in your map.  Choose characters to represent these objects and position them on the map.   In Challenge 5 and 6, you will generate the map using the character representation of the objects you chose to place in the world. Get Creative!
*/

let scene;

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");
for(let r = 0; r < maze.length; r++) {

  let row = maze[r];
  let cols = row.split("");

  for(let c = 0; c < cols.length; c++) {
    if(cols[c] == "#") {
      new Wall(c,1,r);
  }
    else if(cols[c] == "C") {
      new Crystal(c,2,r);
}
    else if(cols[c] == "T") {
      new TreeObject(c,2,r);
}
    else if(cols[c] == "E") {
      new Exit(c,0.1,r);
      }
    }
  }

});
    /* Challenge 3
      Choose a technique to traverse the each character in the string.
    */ 
    /* Challenge 4
       Make an appropriate decision based on the characters you chose to enter 
       in the maze.  Create an instance of the corresponding object.
    */