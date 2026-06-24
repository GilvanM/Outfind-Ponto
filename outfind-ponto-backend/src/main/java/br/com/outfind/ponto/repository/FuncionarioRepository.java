package br.com.outfind.ponto.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import br.com.outfind.ponto.entity.Funcionario;

public interface FuncionarioRepository extends JpaRepository<Funcionario, Long> {

}