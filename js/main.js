  $(document).ready(function () {
    
    $('a.blog-button').click(function (e) {
      if ($('.panel-cover').hasClass('panel-cover--collapsed')) return
      currentWidth = $('.panel-cover').width()
      if (currentWidth < 960) {
        $('.panel-cover').addClass('panel-cover--collapsed')
        $('.content-wrapper').addClass('animated slideInRight')
      } else {
        $('.panel-cover').css('max-width', currentWidth)
        $('.panel-cover').animate({ 'max-width': '530px', 'width': '40%' }, 400, swing = 'swing', function () { })
      }
    })

    if (window.location.hash && window.location.hash == '#blog') {
      $('.panel-cover').addClass('panel-cover--collapsed')
    }

    if (window.location.pathname !== '/jekyll-uno/' && window.location.pathname !== '/jekyll-uno/index.html') {
      $('.panel-cover').addClass('panel-cover--collapsed')
    }
    

    $('.btn-mobile-menu').click(function () {
      $('.navigation-wrapper').toggleClass('visible animated bounceInDown')
      $('.btn-mobile-menu__icon').toggleClass('icon-list icon-x-circle animated fadeIn')
    })

    $('.navigation-wrapper .blog-button').click(function () {
      $('.navigation-wrapper').toggleClass('visible')
      $('.btn-mobile-menu__icon').toggleClass('icon-list icon-x-circle animated fadeIn')
    })

  })
  // Bloques "codigo": lenguaje a la izquierda y boton para copiar a la derecha
  $(function () {
    var iconoCopiar = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="5.5" y="5.5" width="8.5" height="8.5" rx="1.5"/><path d="M10.5 3.5V3a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v6.5a1 1 0 0 0 1 1h.5"/></svg>'
    var iconoListo = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 8.5l3.2 3.2L13 5"/></svg>'

    function copiar(texto) {
      if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(texto)
      var t = document.createElement('textarea')
      t.value = texto
      t.style.position = 'fixed'
      t.style.opacity = '0'
      document.body.appendChild(t)
      t.select()
      document.execCommand('copy')
      document.body.removeChild(t)
      return Promise.resolve()
    }

    $('.contenedor.codigo').each(function () {
      var bloque = this
      var barra = document.createElement('div')
      barra.className = 'barra-codigo'
      var lenguaje = document.createElement('span')
      lenguaje.textContent = bloque.getAttribute('data-lang') || ''
      var boton = document.createElement('button')
      boton.type = 'button'
      boton.title = 'Copiar'
      boton.setAttribute('aria-label', 'Copiar')
      boton.innerHTML = iconoCopiar
      barra.appendChild(lenguaje)
      barra.appendChild(boton)
      bloque.insertBefore(barra, bloque.firstChild)

      var espera
      boton.addEventListener('click', function () {
        var texto = bloque.querySelector('code').textContent.replace(/\s+$/, '')
        copiar(texto).then(function () {
          boton.innerHTML = iconoListo
          boton.classList.add('copiado')
          clearTimeout(espera)
          espera = setTimeout(function () {
            boton.innerHTML = iconoCopiar
            boton.classList.remove('copiado')
          }, 2000)
        })
      })
    })
  })
