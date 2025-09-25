export default function Footer() {
  return (
    <footer className="bg-danger">
      <div className="container text-center bg-secondary">
        <div className="row">
          <div className="col">
            <div>
              <p>logo</p>
            </div>
          </div>
          <div className="col order-2">
            <div className="container text-center">
              <div className="row">
                <div className="col-6 col-sm-4 text-danger fw-bold">
                  <a href="#">Incio</a>
                </div>
                <div className="w-100 d-none d-md-block">
                  <div className="col-6 col-sm-4">
                    <a href="#">Categorías</a>
                  </div>
                  <div className="col-6 col-sm-4">
                    <a href="#">Medios de pago</a>
                  </div>
                  <div className="col-6 col-sm-4">
                    <a href="#">Galería</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col order-3">
            <div className="row">
              <div className="col-6 text-danger fw-bold">Contáctanos</div>
              <div className="w-100 d-none d-md-block">
                <div className="col-6">
                  <a href="#">+54 9 381 325-45621</a>
                </div>
                <div className="col-6">
                  <a href="#">usuario123@gmail.com</a>
                </div>
              </div>
            </div>
          </div>
          <div className="col order-4">
            <div className="redes-sociales">
              <div className="container text-center">
                <div className="row row-cols-2">
                  <div className="col">
                    <p>img</p>
                  </div>
                  <div className="col">
                    <a href="#" onClick={() => hundleRedes("Instagram")}>
                      <p>img</p>
                    </a>
                  </div>
                  <div className="col">
                    <a href="#" onClick={() => hundleRedes("X")}>
                      <p>img</p>
                    </a>
                  </div>
                  <div className="col">
                    <a href="#" onClick={() => hundleRedes("Youtube")}>
                      <p>img</p>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
