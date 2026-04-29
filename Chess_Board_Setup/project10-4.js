'use strict'
/*  JavaScript 7th Edition
    Chapter 10
    Project 10-04

    Chess Board Drag and Drop
    
    Author: Kombe Molinga Prince-charles
    Date:   2026-04-07 

    Filename: project10-04.js
*/

// Page Objects
let pieces = document.getElementsByTagName('span')
let boardSquares = document.querySelectorAll('table#chessboard td')
let whiteBox = document.getElementById('whiteBox')
let blackBox = document.getElementById('blackBox')

// Loop through all pieces
for (let i = 0; i < pieces.length; i++) {
  // Make each piece draggable
  pieces[i].draggable = true

  // Store piece id in dataTransfer on dragstart
  pieces[i].addEventListener('dragstart', function (e) {
    e.dataTransfer.setData('text', e.target.id)
  })
}

// Loop through all board squares
for (let i = 0; i < boardSquares.length; i++) {
  // Allow dropping by preventing default dragover behavior
  boardSquares[i].addEventListener('dragover', function (e) {
    e.preventDefault()
  })

  // Handle drop event
  boardSquares[i].addEventListener('drop', function (e) {
    // Prevent default behavior
    e.preventDefault()

    // Get piece ID from dataTransfer
    let pieceID = e.dataTransfer.getData('text')

    // Get the actual piece element
    let movingPiece = document.getElementById(pieceID)

    // If dropping on empty square (TD)
    if (e.target.tagName === 'TD') {
      e.target.appendChild(movingPiece)
    }

    // If dropping on another piece (SPAN)
    else if (e.target.tagName === 'SPAN') {
      let occupyingPiece = e.target // a
      let square = occupyingPiece.parentElement // b

      // Move new piece into square
      square.appendChild(movingPiece)

      // Send occupying piece back to correct box
      if (occupyingPiece.className === 'white') {
        whiteBox.appendChild(occupyingPiece)
      } else {
        blackBox.appendChild(occupyingPiece)
      }
    }
  })
}
