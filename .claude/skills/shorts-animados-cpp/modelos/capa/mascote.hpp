// mascote.hpp : Seu Conferido, o conferente do canal. Viseira verde de arquivista, lapis na orelha, paleto mostarda e gravata vermelha.
#pragma once
#include "historia.hpp"
inline void viseira(Canvas& c, const Pose& p) {
  double tau = rad(9 + p.hp), yaw = p.vira * 260; Path fx = solido({{.488, .05}, {.492, -.06}}, tau); 
  c.save(); Path tira = pol(com_volta(anel(.470, .040, tau, 40, -84, 84), anel(.452, -.080, tau, 40, -84, 84))); cheio(c, tira, F(gl({-.5, 0}, {.5, 0}, {"#4A3A36", "#7A5E4E", "#3A2C2A"}, {0, .4, 1})), ESP * .8); c.restore(); (void)fx;
  Path aba = pol(com_volta(pala(.47, .44, .75, .98, .055, tau, yaw, 44), anel(.47, .035, tau, 40, -80 + yaw, 80 + yaw))); c.drawPath(aba, F(gl({-.5, 0}, {.5, .15}, {"#7CF0A0", "#25B866", "#0F7A48"}, {0, .45, 1}))); c.save(); c.clipPath(aba); c.drawPath(pol(pala(.46, .30, .75, .98, .05, tau, yaw, 44), false), S(.030, "#FFFFFF", .55)); c.restore(); c.drawPath(aba, S(ESP * .95));
  c.save(); c.translate(.40, .01); c.rotate(-30); cheio(c, ret(-.05, -.030, .30, .030, .008), F(gl({0, -.03}, {0, .03}, {"#FFD75A", "#E8962E"})), .022); cheio(c, pol({{.30, -.030}, {.39, 0}, {.30, .030}}), F("#F4DDB8"), .018); cheio(c, ret(-.10, -.030, -.05, .030, .01), F("#E8322E"), .018); c.restore();
}
inline Personagem conferido() {
  HAT()["viseira"] = {-.285, [](Canvas& c, const Pose& p) { viseira(c, p); }}; Roupa t = terno({"#FFD868", "#F2B32E", "#C98A18", "#80520C"});
  Personagem p = Personagem(personagem("juiz2")).veste([t](Canvas& c, double a, double b, double h, double g, bool k) { t(c, a, b, h, g, k); if (!k) { double x = g * .6; cheio(c, pol({{x - .035, .0}, {x + .035, .0}, {x + .055, .36 * h}, {x, .45 * h}, {x - .055, .36 * h}}), F("#E8322E"), .014); } }).usa("viseira").cabelo("#5A3A2A", "#38241A").comBigode("#4A2E20", .92, "escova");
  return p;
}
